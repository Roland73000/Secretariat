// Met en page un fichier Markdown du dossier pacte/ en HTML imprimable.
// Usage : node pacte/mise-en-page.js source.md sortie.html
const fs = require('fs');
const [src, out] = process.argv.slice(2);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const inl = s => esc(s).replace(/« /g, '«\u00a0').replace(/ ([»:;%?])/g, '\u00a0$1').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const L = fs.readFileSync(src, 'utf8').split(/\r?\n/);
let h = '', i = 0, first = true;
while (i < L.length) {
  const l = L[i]; let m;
  if (!l.trim()) { i++; continue; }
  if ((m = l.match(/^(#+) (.*)/))) { const n = first ? 'title' : 'h' + m[1].length; h += first ? `<h1 class="title">${inl(m[2])}</h1>` : `<${n}>${inl(m[2])}</${n}>`; first = false; i++; continue; }
  if (l.startsWith('|')) { const r = []; while (i < L.length && L[i].startsWith('|')) r.push(L[i++]); const c = x => x.replace(/^\||\|\s*$/g, '').split('|').map(y => inl(y.trim())); h += '<table><thead><tr>' + c(r[0]).map(x => `<th>${x}</th>`).join('') + '</tr></thead>' + r.slice(2).map(x => '<tr>' + c(x).map(y => `<td>${y}</td>`).join('') + '</tr>').join('') + '</table>'; continue; }
  if (l.startsWith('- ')) { h += '<ul>'; while (i < L.length && (L[i].startsWith('- ') || (!L[i].trim() && (L[i + 1] || '').startsWith('- ')))) { if (L[i].trim()) h += `<li>${inl(L[i].slice(2))}</li>`; i++; } h += '</ul>'; continue; }
  h += `<p${/:$/.test(l) ? ' class="k"' : ''}>${inl(l)}</p>`; i++;
}
// Surligne les passages entre crochets, y compris ceux qui couvrent plusieurs blocs.
let depth = 0;
h = h.split(/(<[^>]+>)/).map(t => {
  if (t.startsWith('<')) return t;
  return t.split(/([\[\]])/).map(x => { if (x === '[') { depth++; return '<mark>[</mark>'; } if (x === ']') { depth--; return '<mark>]</mark>'; } return depth && x.trim() ? `<mark>${x}</mark>` : x; }).join('');
}).join('');
if (depth) throw new Error('crochets non fermés');
fs.writeFileSync(out, `<!doctype html><html lang="fr"><meta charset="utf-8"><title>Pacte d'associés Ropsiago</title><style>
@page{size:A4;margin:20mm 18mm 20mm;@bottom-center{content:"Projet confidentiel, page " counter(page) " / " counter(pages);font:8.5pt Calibri,sans-serif;color:#667}}
body{font:10.8pt/1.45 Calibri,"Segoe UI",sans-serif;color:#1b2430;hyphens:auto}
p,li{text-align:justify;orphans:3;widows:3}p{margin:0 0 7pt}ul{margin:0 0 8pt;padding-left:16pt}li{margin-bottom:3pt}
h1,h2,h3{break-after:avoid;break-inside:avoid;color:#17365d}
h1.title{text-align:center;font-size:20pt;border-bottom:2pt solid #17365d;padding-bottom:9pt;margin:0 0 12pt}
h1{font-size:14pt;background:#e9eff6;padding:6pt 9pt;margin:20pt 0 8pt}h2{font-size:12pt;margin:13pt 0 5pt}
table{width:100%;border-collapse:collapse;margin:6pt 0 11pt;break-inside:avoid}th,td{border:.6pt solid #9fb0c3;padding:5pt 6pt;text-align:left;vertical-align:top;font-size:10pt}th{background:#e9eff6}
.k{break-after:avoid}mark{background:#fff0a8}</style><body>${h}</body></html>`);
