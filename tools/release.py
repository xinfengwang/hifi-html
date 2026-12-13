"""Build the two installable editions and an uncompressed working tree inside a shareable ZIP."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from hashlib import sha256

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
dist.mkdir(exist_ok=True)
skill = root / 'skills' / 'hifi-html'
core = ['SKILL.md', 'agents/openai.yaml', 'scripts/pack.mjs',
        'references/opentiny.md', 'references/patterns.md',
        'scripts/plan.mjs', 'scripts/theme.mjs', 'scripts/review.cjs',
        'assets/themes.json', 'assets/scenes.json', 'assets/roam/flow.json',
        'references/design.md', 'references/flows.md', 'references/review.md']
for example in ('studio', 'gis', 'roam', 'proof'):
    core += [f'assets/{example}/{name}' for name in ('index.html','style.css','app.js')]
extra = ['references/libraries.md','assets/console/index.html','assets/console/style.css','assets/console/app.js']
extra += ['assets/vendor/'+name for name in (
    'tiny.js','tiny.css','charts.js','map.js','map.css','icons.js','NOTICES.txt')]
full = {name:(skill/name).read_bytes() for name in core+extra}
lite = {name:full[name] for name in core}
for name in ['SKILL.md','references/opentiny.md']:
    lines=lite[name].decode().splitlines()
    lite[name]=('\n'.join(line for line in lines if 'libraries.md' not in line)+'\n').replace(
        '# HiFi HTML\n','# HiFi HTML · 轻量版\n\n此版不含离线第三方组件库。优先原生实现或复用现有项目依赖。\n').replace(
        '和声明过的库','').encode()

def package(target, files, prefix):
    with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=9) as z:
        for name,data in files.items():
            info = ZipInfo(prefix+'/'+name, (2026, 1, 1, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(target) as z:
        assert z.testzip() is None
        assert len(z.namelist()) == len(files)
        for name,data in files.items():
            assert z.read(prefix+'/'+name) == data
    print(target.name, 'zip',target.stat().st_size,'raw',sum(map(len,files.values())),sha256(target.read_bytes()).hexdigest())

package(dist/'hifi-html.zip', full, 'hifi-html')
package(dist/'hifi-html-lite.zip', lite, 'hifi-html')
kit={'skills/hifi-html/'+name:data for name,data in full.items()}
for name in ('README.md','README.en.md','examples/roam.html','examples/roam.png',
             'examples/proof.html','examples/proof.png','tools/check-design.cjs',
             'examples/walkthrough.gif','tools/check-site.cjs','tools/check-v3.cjs','SHARE.md','start.html','index.html','install.mjs','dist/hifi-html.zip',
             'dist/hifi-html-lite.zip','examples/gis.png','tools/check-gis.cjs','examples/coffee.html','examples/coffee.png','examples/studio.html',
             'examples/studio.png','examples/console.html','examples/console.png','tools/release.py',
             'tools/smoke.cjs','tools/check-libs.cjs','tools/measure.cjs','tools/vendor/build.mjs',
             'tools/vendor/package.json','tools/vendor/package-lock.json','.gitignore'):
    kit[name]=(root/name).read_bytes()
package(dist/'hifi-html-kit.zip',kit,'hifi-html-kit')
