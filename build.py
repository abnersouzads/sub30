"""Gera index.html (GitHub Pages) a partir de src/ (core.js entra antes do app.js). Uso: python3 build.py [--claude]
--claude: gera claude.html sem ícone/manifest, para publicar como artefato no Claude."""
import sys,pathlib
s=pathlib.Path(__file__).parent/'src'
t=(s/'template.html').read_text()
core=(s/'core.js').read_text().replace('export function createCore','function createCore')
t=t.replace('/*CSS*/',(s/'app.css').read_text()).replace('/*FIG*/',(s/'fig.js').read_text()).replace('/*APP*/',core+'\n'+(s/'app.js').read_text())
claude='--claude' in sys.argv
t=t.replace('<!--HEADX-->','' if claude else '<link rel="apple-touch-icon" href="icon.png"><link rel="icon" href="icon.png"><link rel="manifest" href="manifest.json">')
out=s.parent/('claude.html' if claude else 'index.html')
out.write_text(t);print('ok',out)
