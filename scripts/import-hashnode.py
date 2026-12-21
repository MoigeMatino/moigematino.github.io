"""Convert the owner's Hashnode RSS feed (full article HTML) into Markdown posts for the Astro site.

Used once, on 2026-12-21, to import the three Hashnode articles. Standard library only:

    curl -sL https://agathabahati.hashnode.dev/rss.xml -o rss.xml
    python3 -I scripts/import-hashnode.py rss.xml OUT_DIR OUT_DIR/images

Review the output before copying it into src/content/blog/ (the import added topic tags, a credit
under the Semaphore diagram and one bold fix by hand; see docs/build-log/12).
Handles the elements these three articles use: h2/h3, p, ul/ol (nested), li (with or without p),
pre>code (with lang-*), inline code, strong, em, a, img, blockquote, table, br.
"""

import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from html import unescape
from html.parser import HTMLParser
from pathlib import Path

VOID = {"br", "img", "hr"}

# Descriptions for the CI/CD article's images, which have no alt text on Hashnode (by position).
ALT = {
    "1": "Diagram of a CI/CD pipeline. Continuous integration builds the app, runs tests and creates an "
    "artifact. Feature branches deploy automatically to staging for checks; the master branch deploys "
    "automatically to production, followed by smoke tests.",
    "2": "The API's JSON response: a list of two items, each with a name, a description and an id.",
    "3": "Docker Hub's Create access token form, with the description my-fastapi-app and Read, Write, "
    "Delete permissions.",
    "4": "A GitHub Actions run of fastapi_workflow.yml: the build-and-test job, then the deploy job, "
    "both passed.",
}


class Node:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs or []), parent, []


class TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root")
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.cur)
        self.cur.children.append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def text_of(node):
    if isinstance(node, str):
        return node
    return "".join(text_of(c) for c in node.children)


def escape(s):
    # Markdown-significant characters in ordinary text; < would otherwise start HTML in Astro.
    s = s.replace("\\", "\\\\")
    s = re.sub(r"([*_`\[\]])", r"\\\1", s)
    return s.replace("<", "&lt;")


class Renderer:
    def __init__(self, images):
        self.images = images  # src -> local path (relative to the post)

    def inline(self, node):
        if isinstance(node, str):
            parts = re.split(r"`([^`]+)`", re.sub(r"\s+", " ", node))
            return "".join(f"`{p}`" if i % 2 else escape(p) for i, p in enumerate(parts))
        t = node.tag
        inner = "".join(self.inline(c) for c in node.children)
        if t == "strong" or t == "b":
            return f"**{inner.strip()}**" if inner.strip() else ""
        if t == "em" or t == "i":
            return f"*{inner.strip()}*" if inner.strip() else ""
        if t == "code":
            code = text_of(node)
            fence = "``" if "`" in code else "`"
            return f"{fence}{code}{fence}"
        if t == "a":
            return f"[{inner.strip()}]({node.attrs.get('href', '')})"
        if t == "br":
            return "\n"
        if t == "img":
            src = node.attrs.get("src", "")
            local = self.images.get(src, src)
            alt = node.attrs.get("alt") or ALT.get(local.rsplit("-", 1)[-1].split(".")[0], "")
            return f"![{alt}]({local})"
        return inner

    def para(self, node):
        s = "".join(self.inline(c) for c in node.children)
        lines = [ln.strip() for ln in s.split("\n")]
        return "  \n".join(ln for ln in lines if ln)

    def blocks(self, node, depth=0):
        out = []
        loose = []  # inline content directly inside a block container (e.g. li without p)

        def flush():
            if loose:
                txt = "".join(loose)
                lines = [ln.strip() for ln in txt.split("\n")]
                txt = "  \n".join(ln for ln in lines if ln)
                if txt:
                    out.append(txt)
                loose.clear()

        for c in node.children:
            if isinstance(c, str) or c.tag in ("strong", "b", "em", "i", "code", "a", "br", "img", "span"):
                loose.append(self.inline(c))
                continue
            flush()
            t = c.tag
            if t in ("h1", "h2", "h3", "h4"):
                out.append("#" * int(t[1]) + " " + self.para(c))
            elif t == "p":
                out.append(self.para(c))
            elif t in ("ul", "ol"):
                out.append(self.list(c, t == "ol"))
            elif t == "pre":
                code = c.children[0] if c.children and not isinstance(c.children[0], str) else c
                lang = ""
                for cls in code.attrs.get("class", "").split():
                    if cls.startswith("lang-"):
                        lang = cls[5:]
                body = text_of(code).rstrip("\n")
                lang = "" if lang == "plaintext" else lang
                out.append(f"```{lang}\n{body}\n```")
            elif t == "blockquote":
                inner = "\n\n".join(self.blocks(c))
                out.append("\n".join("> " + ln if ln else ">" for ln in inner.split("\n")))
            elif t == "table":
                out.append(self.table(c))
            elif t in ("div", "section"):
                out.extend(self.blocks(c, depth))
            elif t == "hr":
                out.append("---")
            else:
                out.append(self.para(c))
        flush()
        return [b for b in out if b.strip()]

    def list(self, node, ordered):
        items = [c for c in node.children if not isinstance(c, str) and c.tag == "li"]
        lines = []
        start = int(node.attrs.get("start") or 1)  # a list that continues after a paragraph
        for i, li in enumerate(items, start):
            marker = f"{i}." if ordered else "-"
            pad = " " * (len(marker) + 1)
            parts = self.blocks(li)
            body = "\n\n".join(parts) if any(p.startswith(("-", "1.", "```")) for p in parts[1:]) else "\n".join(parts)
            first, *rest = body.split("\n")
            lines.append(f"{marker} {first}")
            lines.extend((pad + ln) if ln else "" for ln in rest)
        return "\n".join(lines)

    def table(self, node):
        rows = []
        for tr in [n for n in self.walk(node) if n.tag == "tr"]:
            cells = [n for n in tr.children if not isinstance(n, str) and n.tag in ("td", "th")]
            rows.append([self.para(td).replace("|", "\\|") for td in cells])
        if not rows:
            return ""
        head, *body = rows
        out = ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
        out += ["| " + " | ".join(r) + " |" for r in body]
        return "\n".join(out)

    def walk(self, node):
        for c in node.children:
            if not isinstance(c, str):
                yield c
                yield from self.walk(c)


def main(rss, out_dir, img_dir):
    out_dir, img_dir = Path(out_dir), Path(img_dir)
    ns = {"content": "http://purl.org/rss/1.0/modules/content/"}
    eat = timezone(timedelta(hours=3))  # published from Nairobi: dates as the author saw them
    for item in ET.parse(rss).getroot().iter("item"):
        title = item.findtext("title")
        link = item.findtext("link")
        slug = link.rstrip("/").rsplit("/", 1)[1]
        html = item.find("content:encoded", ns).text
        date = datetime.strptime(item.findtext("pubDate"), "%a, %d %b %Y %H:%M:%S %Z").replace(
            tzinfo=timezone.utc
        )
        date = date.astimezone(eat).date().isoformat()

        images = {}
        for i, src in enumerate(re.findall(r'<img[^>]*src="([^"]+)"', html), 1):
            ext = src.rsplit(".", 1)[-1].lower()
            name = f"{slug[:40]}-{i}.{ext}"
            req = urllib.request.Request(src, headers={"User-Agent": "portfolio-import/1.0"})
            (img_dir / name).write_bytes(urllib.request.urlopen(req, timeout=30).read())
            images[src] = f"./images/{name}"

        tb = TreeBuilder()
        tb.feed(html)
        body = "\n\n".join(Renderer(images).blocks(tb.root))

        desc = unescape(item.findtext("description") or "").strip()
        front = [
            "---",
            f"title: {json_str(title)}",
            f"description: {json_str(desc)}",
            f"pubDate: {date}",
            f"canonicalURL: {json_str(link)}",
            "---",
        ]
        (out_dir / f"{slug}.md").write_text("\n".join(front) + "\n\n" + body + "\n")
        print(date, slug, len(body), "chars,", len(images), "images")


def json_str(s):
    import json

    return json.dumps(s, ensure_ascii=False)


if __name__ == "__main__":
    main(*sys.argv[1:])
