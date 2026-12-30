"""Build a self-contained installer from a verified release ZIP and fflate 0.8.2 npm package."""
import base64
import json
from pathlib import Path
import sys
import tarfile
import zipfile

archive, library, output = map(Path, sys.argv[1:])
source = Path(__file__).parent
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    manifest = json.loads(z.read('.codex-plugin/plugin.json'))
    assert len([n for n in z.namelist() if n.endswith('/SKILL.md')]) == 5
with tarfile.open(library) as tar:
    metadata = json.load(tar.extractfile('package/package.json'))
    assert (metadata['name'],metadata['version']) == ('fflate','0.8.2')
    lib = tar.extractfile('package/umd/index.js').read().decode()
    license_text = tar.extractfile('package/LICENSE').read().decode()
html = (source/'installer.html').read_text()
for key,value in {'VERSION':manifest['version'],'ARCHIVE':base64.b64encode(archive.read_bytes()).decode(),
                  'LIBRARY':'/* '+license_text+' */\n'+lib,'SCRIPT':(source/'installer.js').read_text()}.items():
    html = html.replace('{{'+key+'}}',value)
output.write_text(html)
