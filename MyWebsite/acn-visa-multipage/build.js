// Run:  node build.js    (creates all HTML pages inside /public)
const fs = require('fs'), path = require('path');
const {C,layout} = require('./src/components');
const pages = ['main','services','legal','system'].flatMap(n => require('./src/pages/'+n));
const out = path.join(__dirname,'public');
for (const p of pages) {
  const file = path.join(out, p.route.endsWith('.html') ? p.route : p.route+'index.html');
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file, layout(p));
}
fs.writeFileSync(path.join(out,'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p=>!p.noindex).map(p=>`  <url><loc>${C.siteUrl}${p.route}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out,'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${C.siteUrl}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into /public`);
