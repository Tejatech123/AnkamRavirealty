"""Build index.html (uses img/ folder) and a single-file prototype with images inlined."""
import base64, re, json, pathlib
root = pathlib.Path(__file__).parent
tpl = (root / "src/index.template.html").read_text()
html = tpl
(root / "index.html").write_text(html)
inline = re.sub(r"img/[\w-]+\.jpg", lambda m: "data:image/jpeg;base64," + base64.b64encode((root / m.group(0)).read_bytes()).decode(), html)
(root / "ankam-ravi-realty-prototype.html").write_text(inline)
print("index.html", len(html), "prototype", len(inline))
