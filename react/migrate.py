#!/usr/bin/env python3
"""Migration script to convert HTML files to React components."""

from bs4 import BeautifulSoup, Comment, NavigableString
import html as html_lib
import re
import shutil
from pathlib import Path

PROJECT_ROOT = Path(__file__).parent
HTML_DIR = PROJECT_ROOT.parent
SRC_DIR = PROJECT_ROOT / "src"
PAGES_DIR = SRC_DIR / "pages"
COMPONENTS_DIR = SRC_DIR / "components"
PUBLIC_DIR = PROJECT_ROOT / "public"
ASSETS_DIR = PUBLIC_DIR / "assets"

PAGES_DIR.mkdir(parents=True, exist_ok=True)
COMPONENTS_DIR.mkdir(parents=True, exist_ok=True)
ASSETS_DIR.mkdir(parents=True, exist_ok=True)

ATTR_MAP = {
    "class": "className",
    "tabindex": "tabIndex",
    "for": "htmlFor",
    "viewbox": "viewBox",
    "playsinline": "playsInline",
    "autoplay": "autoPlay",
    "colspan": "colSpan",
    "rowspan": "rowSpan",
    "readonly": "readOnly",
    "maxlength": "maxLength",
    "srcset": "srcSet",
    "crossorigin": "crossOrigin",
    "frameborder": "frameBorder",
    "allowfullscreen": "allowFullScreen",
}

BOOL_ATTRS = {"autoPlay", "loop", "muted", "playsInline", "controls", "disabled", "checked", "required", "readOnly"}
NUM_ATTRS = {"aria-valuenow", "aria-valuemin", "aria-valuemax", "tabIndex", "colSpan", "rowSpan"}


def to_pascal_case(stem: str) -> str:
    if stem == "index":
        return "Home"
    name = "".join(part.capitalize() for part in re.split(r"[^a-zA-Z0-9]+", stem) if part)
    if name and name[0].isdigit():
        name = "Page" + name
    return name


def to_camel_case(prop: str) -> str:
    parts = prop.strip().lower().split("-")
    return parts[0] + "".join(p.capitalize() for p in parts[1:])


def convert_style(style_str: str) -> str:
    if not style_str:
        return "style={{}}"
    styles = []
    for pair in style_str.split(";"):
        if ":" not in pair:
            continue
        prop, value = pair.split(":", 1)
        prop = to_camel_case(prop)
        value = value.strip().replace('"', '\\"')
        if prop and value:
            styles.append(f'{prop}: "{value}"')
    if styles:
        return "style={{ " + ", ".join(styles) + " }}"
    return "style={{}}"


def convert_html_to_jsx(raw_html: str) -> str:
    soup = BeautifulSoup(raw_html, "html.parser")

    for comment in soup.find_all(string=lambda t: isinstance(t, Comment)):
        comment.extract()

    for a in soup.find_all("a", href=True):
        href = a.get("href", "")
        if href.endswith(".html") and not href.startswith(("http://", "https://")):
            slug = "/" if href == "index.html" else "/" + href[:-5]
            a.name = "Link"
            a["to"] = slug
            del a["href"]

    for text_node in list(soup.find_all(string=True)):
        if isinstance(text_node, NavigableString) and not isinstance(text_node, Comment):
            escaped = (
                str(text_node)
                .replace("{", "&#123;")
                .replace("}", "&#125;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
            )
            text_node.replace_with(NavigableString(escaped))

        for tag in soup.find_all(True):
            new_attrs = {}
            for k, v in list(tag.attrs.items()):
                mapped_k = ATTR_MAP.get(k, k)
                if tag.name == "video" and mapped_k == "alt":
                    mapped_k = "aria-label"
                if mapped_k == "className" and isinstance(v, list):
                    v = " ".join(v)
                if mapped_k == "style" and isinstance(v, str):
                    new_attrs[mapped_k] = "__STYLE__" + v + "__ENDSTYLE__"
                elif mapped_k in BOOL_ATTRS:
                    new_attrs[mapped_k] = "__BOOL_TRUE__"
                elif mapped_k in NUM_ATTRS and str(v).strip().isdigit():
                    new_attrs[mapped_k] = f"__NUM__{str(v).strip()}__ENDNUM__"
                else:
                    new_attrs[mapped_k] = v
            tag.attrs = new_attrs

    jsx = soup.decode(formatter=None)
    jsx = re.sub(
        r'style="__STYLE__(.*?)__ENDSTYLE__"',
        lambda m: convert_style(html_lib.unescape(m.group(1))),
        jsx,
    )
    jsx = re.sub(r'="(__BOOL_TRUE__)"', "={true}", jsx)
    jsx = re.sub(r'="__NUM__(\d+)__ENDNUM__"', r"={\1}", jsx)
    return jsx


def wrap_component(name: str, jsx_body: str, use_layout: bool = False) -> str:
    imports = []
    if "<Link " in jsx_body:
        imports.append("import { Link } from 'react-router-dom';")
    if use_layout:
        imports.append("import Layout from '../components/Layout';")

    import_block = "\n".join(imports) + ("\n\n" if imports else "")
    inner = f"<Layout>\n{jsx_body.strip()}\n    </Layout>" if use_layout else f"<>\n{jsx_body.strip()}\n    </>"

    return (
        f"{import_block}"
        f"const {name} = () => {{\n"
        f"  return (\n"
        f"    {inner}\n"
        f"  );\n"
        f"}};\n\n"
        f"export default {name};\n"
    )


# Step 1: Copy assets and update index.html
print("Step 1: Copying assets...")
if (HTML_DIR / "assets").exists():
    shutil.copytree(HTML_DIR / "assets", ASSETS_DIR, dirs_exist_ok=True)
    print(f"✓ Copied assets to {ASSETS_DIR}")

original_index = HTML_DIR / "index.html"
if original_index.exists():
    index_html = original_index.read_text()
    head_tags = re.findall(r"<(?:link|meta)\b[^>]*>", index_html, re.IGNORECASE)
    new_index = (PROJECT_ROOT / "index.html").read_text()
    if "</head>" in new_index and head_tags:
        head_section = "\n  " + "\n  ".join(head_tags) + "\n"
        new_index = new_index.replace("</head>", head_section + "</head>")
        (PROJECT_ROOT / "index.html").write_text(new_index)
        print("✓ Updated index.html with CSS and meta tags")

# Step 2: Extract shared Header, Footer, and Layout
print("\nStep 2: Extracting shared components...")
index_source = original_index.read_text() if original_index.exists() else ""

header_match = re.search(r"(<header[^>]*>.*?</header>|<nav[^>]*>.*?</nav>)", index_source, re.DOTALL)
header_jsx = convert_html_to_jsx(header_match.group(1) if header_match else "<nav></nav>")
(COMPONENTS_DIR / "Header.tsx").write_text(wrap_component("Header", header_jsx, use_layout=False))
print("✓ Created Header.tsx")

footer_match = re.search(r"(<footer[^>]*>.*?</footer>)", index_source, re.DOTALL)
footer_jsx = convert_html_to_jsx(footer_match.group(1) if footer_match else "<footer></footer>")
(COMPONENTS_DIR / "Footer.tsx").write_text(wrap_component("Footer", footer_jsx, use_layout=False))
print("✓ Created Footer.tsx")

layout_tsx = """import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
);

export default Layout;
"""
(COMPONENTS_DIR / "Layout.tsx").write_text(layout_tsx)
print("✓ Created Layout.tsx")

# Step 3: Convert all HTML files (including index.html -> Home.tsx)
print("\nStep 3: Converting HTML files to React components...")
html_files = sorted(HTML_DIR.glob("*.html"))
page_components = []

for html_file in html_files:
    comp_name = to_pascal_case(html_file.stem)
    route_path = "/" if html_file.stem == "index" else f"/{html_file.stem}"
    raw_html = html_file.read_text()

    body_match = re.search(r"<body[^>]*>(.*?)</body>", raw_html, re.DOTALL | re.IGNORECASE)
    body_content = body_match.group(1) if body_match else raw_html

    body_content = re.sub(r"<script[^>]*>.*?</script>", "", body_content, flags=re.DOTALL | re.IGNORECASE)
    body_content = re.sub(r"<header[^>]*>.*?</header>", "", body_content, count=1, flags=re.DOTALL | re.IGNORECASE)
    body_content = re.sub(r"<footer[^>]*>.*?</footer>", "", body_content, count=1, flags=re.DOTALL | re.IGNORECASE)

    jsx_body = convert_html_to_jsx(body_content)
    (PAGES_DIR / f"{comp_name}.tsx").write_text(wrap_component(comp_name, jsx_body, use_layout=True))

    page_components.append({"name": comp_name, "path": route_path})
    print(f"✓ Created {comp_name}.tsx ({route_path})")

# Step 4: Generate App.tsx
print("\nStep 4: Generating App.tsx...")
import_lines = [f"import {p['name']} from './pages/{p['name']}';" for p in page_components]
route_lines = [f"        <Route path=\"{p['path']}\" element={{<{p['name']} />}} />" for p in page_components]

app_tsx = (
    "import { HashRouter, Routes, Route } from 'react-router-dom';\n"
    + "\n".join(import_lines)
    + "\n\nconst App = () => {\n"
    + "  return (\n"
    + "    <HashRouter>\n"
    + "      <Routes>\n"
    + "\n".join(route_lines)
    + "\n      </Routes>\n"
    + "    </HashRouter>\n"
    + "  );\n"
    + "};\n\n"
    + "export default App;\n"
)

(SRC_DIR / "App.tsx").write_text(app_tsx)
print("✓ Created App.tsx")
print("\n✓ Migration complete!")
