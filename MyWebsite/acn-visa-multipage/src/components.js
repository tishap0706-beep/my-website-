// Reusable building blocks used by every page
const fs = require('fs'), path = require('path');
const C = require('./config');
const services = require('./data/services');
const partial = n => fs.readFileSync(path.join(__dirname,'partials',n),'utf8');
const esc = s => String(s).replace(/&(?!amp;|copy;)/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const icon = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const url = s => `/services/${s.slug}/`;

const button = (label, href, style='gold') => `<a class="btn btn-${style}" href="${href}">${label}${style==='gold'?' '+icon('arrow'):''}</a>`;

const brand = () => `<a class="brand" href="/" aria-label="${C.name}, home"><img src="/assets/images/logo.webp" alt="" width="62" height="50"><span class="brand-text"><strong>ACN VISA</strong><small>CONSULTANCY</small></span></a>`;

function navbar(route){
  const a = (href,label) => `<a href="${href}"${route===href?' class="active" aria-current="page"':''}>${label}</a>`;
  const inServices = route.startsWith('/services/');
  return `<header class="header${route==='/'?'':' solid'}">
  <div class="container nav-wrap">
    ${brand()}
    <nav class="nav" id="nav" aria-label="Main">
      <ul>
        <li>${a('/','Home')}</li>
        <li>${a('/about/','About Us')}</li>
        <li class="has-sub"><a href="/services/"${inServices?' class="active"':''}>Our Services</a><button class="sub-btn" type="button" aria-expanded="false" aria-controls="subnav" aria-label="Show all services"></button>
          <ul class="subnav" id="subnav">${services.map(s=>`<li>${a(url(s),esc(s.name))}</li>`).join('')}</ul></li>
        <li>${a('/faq/','FAQ')}</li>
        <li>${a('/contact/','Contact Us')}</li>
      </ul>
      <a class="btn btn-gold" href="/book-consultation/">Book Consultation</a>
    </nav>
    <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
</header>`;
}

const DISCLAIMER = 'Information on this website is general only and is not personalised legal or immigration advice. Visa approval is never guaranteed. Rules, fees and processing times are set by government authorities and may change.';

function footer(){
  const li = (h,t) => `<li><a href="${h}">${t}</a></li>`;
  return `<footer class="footer">
  <div class="container footer-grid">
    <div>${brand()}<p class="tagline">${C.tagline}</p><p>Your global visa partner.</p></div>
    <nav aria-label="Quick links"><h2>Quick Links</h2><ul>${li('/','Home')}${li('/about/','About Us')}${li('/services/','Our Services')}${li('/book-consultation/','Book Consultation')}${li('/faq/','FAQ')}${li('/contact/','Contact Us')}</ul></nav>
    <nav aria-label="Visa services"><h2>Visa Services</h2><ul>${services.map(s=>li(url(s),esc(s.name))).join('')}</ul></nav>
    <div><h2>Get in Touch</h2><ul>${li('mailto:'+C.email,C.email)}<li>Sydney, Australia</li><li>Ahmedabad, India</li></ul></div>
  </div>
  <div class="container disclaimer"><p><strong>Disclaimer:</strong> ${DISCLAIMER}</p></div>
  <div class="container footer-bottom">
    <p>&copy; <span class="year">2026</span> ${C.name}. All rights reserved.</p>
    <p><a href="/privacy-policy/">Privacy Policy</a> <a href="/terms-and-conditions/">Terms &amp; Conditions</a> <a href="/disclaimer/">Disclaimer</a> <a href="/cookie-policy/">Cookie Policy</a></p>
  </div>
</footer>`;
}

const breadcrumbs = trail => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${[['Home','/'],...trail].map(([n,h],i,all)=>i===all.length-1?`<li aria-current="page">${esc(n)}</li>`:`<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ol></nav>`;

const pageHeader = ({eyebrow,title,gold,intro,trail,iconName,actions='',theme=''}) => `<section class="page-hero ${theme}">
  <div class="container">
    ${breadcrumbs(trail)}
    ${iconName?`<div class="icon-ring">${icon(iconName)}</div>`:''}
    <p class="eyebrow">${eyebrow}</p>
    <h1>${esc(title)}<span class="gold-text">${esc(gold)}</span></h1>
    <p class="lead">${intro}</p>
    ${actions?`<div class="actions">${actions}</div>`:''}
  </div>
</section>`;

const sectionHead = (eyebrow,title,text='') => `<header class="section-head reveal"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${text?`<p>${text}</p>`:''}</header>`;

const serviceCard = s => `<article class="card reveal"><div class="icon-ring">${icon(s.icon)}</div><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><a class="btn btn-line btn-sm" href="${url(s)}">Learn More<span class="sr-only"> about ${esc(s.name)}</span></a></article>`;

const askCard = () => `<aside class="card card-cta reveal"><h3>Not sure which visa fits?</h3><p>Share your goals and ask us about your options.</p><a class="btn btn-dark" href="/contact/">Ask Us</a></aside>`;

const accordion = (items,prefix='q') => `<div class="accordion">${items.map(([q,a],i)=>`<div class="faq-item"><h3><button type="button" id="${prefix}${i}" aria-expanded="false" aria-controls="${prefix}${i}p">${esc(q)}<span class="plus" aria-hidden="true"></span></button></h3><div class="faq-panel" id="${prefix}${i}p" role="region" aria-labelledby="${prefix}${i}"><div><p>${a}</p></div></div></div>`).join('')}</div>`;

const cta = (title='Ready to talk about your plans?', value='') => `<section class="cta"><div class="container cta-box reveal"><div><h2>${title}</h2><p>Send a consultation request. A booking is confirmed only once our team confirms it with you.</p></div><div class="actions">${button('Book Consultation','/book-consultation/'+(value?'?service='+value:''))}${button('Contact Us','/contact/','line')}</div></div></section>`;

// type: 'enquiry' (contact) or 'consultation'
function form(type){
  const booking = type==='consultation';
  const wrap = (id,label,control,full,req=true) => `<div class="field${full?' full':''}"><label for="${id}">${label}${req?' <span aria-hidden="true">*</span>':''}</label>${control}<small class="error" id="${id}-error"></small></div>`;
  const input = (id,label,t,ac,extra='') => wrap(id,label,`<input id="${id}" name="${id}" type="${t}" autocomplete="${ac}" required ${extra} aria-describedby="${id}-error">`);
  const select = (id,label,opts) => wrap(id,label,`<select id="${id}" name="${id}" required aria-describedby="${id}-error"><option value="">Please select</option>${opts.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join('')}</select>`);
  const svc = [...services.map(s=>[s.value,s.name]),['unsure','Not sure yet']];
  return `<form class="form reveal" data-form="${type}" name="${type}" method="POST" action="/thank-you/" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="${type}">
  <p hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
  <p class="warn">Please do not include passport numbers, identity documents, health or other sensitive details.</p>
  <div class="form-grid">
    ${input('name',booking?'Full Name':'Name','text','name','maxlength="100"')}
    ${input('email',booking?'Email Address':'Email','email','email','maxlength="150"')}
    ${input('phone',booking?'Phone Number':'Phone','tel','tel','maxlength="25" placeholder="Include country code"')}
    ${booking?input('country','Country of Residence','text','country-name','maxlength="80"'):''}
    ${select('service',booking?'Visa Service Interested In':'Visa Service',svc)}
    ${booking?input('date','Preferred Consultation Date','date','off'):''}
    ${booking?select('time','Preferred Time',[['Morning','Morning'],['Afternoon','Afternoon'],['Evening','Evening']]):''}
    ${booking?wrap('timezone','Your city or time zone','<input id="timezone" name="timezone" type="text" maxlength="80">',false,false):''}
    ${wrap('message','Message','<textarea id="message" name="message" rows="5" required maxlength="2000" aria-describedby="message-error"></textarea>',true)}
    <div class="field full"><label class="check"><input id="consent" name="consent" type="checkbox" required aria-describedby="consent-error"> <span>I agree to be contacted about my request and have read the <a href="/privacy-policy/">Privacy Policy</a>.</span></label><small class="error" id="consent-error"></small></div>
  </div>
  <button class="btn btn-gold btn-block" type="submit">${booking?'Send Consultation Request':'Submit Enquiry'}</button>
  <p class="status" role="status" aria-live="polite"></p>
</form>`;
}

const contactInfo = () => `<div class="contact-info reveal">
  <a class="info" href="mailto:${C.email}">${icon('mail')}<span><small>Email</small>${C.email}</span></a>
  <a class="info" href="https://${C.website}">${icon('globe')}<span><small>Website</small>${C.website}</span></a>
  <div class="info info-solo">
  ${icon('pin')}
  <span>
    <small>Sydney, Australia</small>
    ${C.addressSydney}
  </span>
</div>

<div class="info info-solo">
  ${icon('pin')}
  <span>
    <small>Ahmedabad, India</small>
    ${C.addressAhmedabad}
  </span>
</div>
  
  <div class="info">${icon('temp')}<span><small>Business Hours</small>${C.businessHours}</span></div>
  <a class="btn btn-line" href="https://wa.me/61476180253" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
</div>`;

const contactSection = () => `<section class="section section-navy" id="enquiry"><div class="container">${sectionHead('Contact Us','Send an <span class="gold-text">Enquiry</span>','Tell us what you are planning and how we can reach you.')}<div class="contact-grid">${contactInfo()}${form('enquiry')}</div></div></section>`;

const reviewFlag = what => C.showReviewFlags ? `<div class="container"><p class="draft"><strong>Pending approval:</strong> ${what}</p></div>` : '';

function layout(p){
  const canonical = C.siteUrl + p.route;
  const schema = {'@context':'https://schema.org','@type':'ProfessionalService',name:C.name,slogan:C.tagline,url:C.siteUrl+'/',email:C.email,areaServed:['Sydney, Australia','Ahmedabad, India']};
  const crumbSchema = p.trail && {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Home','/'],...p.trail].map(([n,h],i)=>({'@type':'ListItem',position:i+1,name:n,item:C.siteUrl+h}))};
  return `<!DOCTYPE html>
<!-- GENERATED FILE: edit the files in /src and run "node build.js" -->
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${C.name}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${C.siteUrl}/assets/images/social-share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050505">
<link rel="icon" href="/assets/icons/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/cormorant-garamond-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css">
<link rel="stylesheet" href="/css/pages.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${crumbSchema?`<script type="application/ld+json">${JSON.stringify(crumbSchema)}</script>`:''}
</head>
<body>
${partial('sprite.svg')}
<a class="skip-link" href="#main">Skip to content</a>
${navbar(p.route)}
<main id="main">
${p.body}
</main>
${footer()}
<button class="whatsapp" type="button" data-whatsapp aria-label="Chat with us on WhatsApp">${partial('whatsapp.svg')}</button>
<button class="to-top" id="toTop" type="button" aria-label="Back to top">${icon('up')}</button>
<div class="toast" id="toast" role="status"></div>
<script src="/js/script.js"></script>
</body>
</html>
`;
}
module.exports = {C,services,partial,esc,icon,url,button,pageHeader,sectionHead,serviceCard,askCard,accordion,cta,form,contactInfo,contactSection,reviewFlag,layout,DISCLAIMER};
