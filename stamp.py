"""Give every script and style sheet in index.html a version number made from its content."""
import hashlib
import re
from pathlib import Path

here = Path(__file__).parent
page = here / "index.html"


def stamp(match):
    name = match[2]
    version = hashlib.sha1((here / name).read_bytes()).hexdigest()[:8]
    return f'{match[1]}"{name}?v={version}"'


html = page.read_text(encoding="utf-8")
html = re.sub(r'(src=|href=|data-sq=)"([\w-]+\.(?:js|css))(?:\?v=\w+)?"', stamp, html)
page.write_text(html, encoding="utf-8")
