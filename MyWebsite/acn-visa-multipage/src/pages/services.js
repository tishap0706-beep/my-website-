const K = require('../components');
const {C,services,esc,url,button,pageHeader,sectionHead,serviceCard,accordion,cta,reviewFlag} = K;
const list = a => `<ul class="ticks">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const timeline = s => `<ol class="vsteps">${s.map(([t,d])=>`<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`;

module.exports = services.map((s,index) => {
  const trail = [['Our Services','/services/'],[s.name,url(s)]];
  const official = [['Australian Department of Home Affairs (immigration)','https://immi.homeaffairs.gov.au/'],...(s.links||[])];
  const eligibility = `<h2>Eligibility</h2><p>We do not publish eligibility criteria here until they are verified against current official rules. Topics usually discussed for this service:</p>${list(s.eligibility)}`;
  const blocks = {
    overview:`<h2>Overview</h2>${s.overview.map(p=>`<p>${esc(p)}</p>`).join('')}`,
    eligibility,
    process:`<h2>General Process</h2>${timeline(s.steps)}`,
    docs:`<div class="panel"><h2>Possible Documents</h2><p><strong>Depends on your circumstances.</strong> This is not a complete checklist.</p>${list(s.docs)}</div>`,
    care:`<div class="panel panel-gold"><h2>Important Considerations</h2>${list(s.considerations)}</div>`
  };
  // Urgent services show the warnings first; others follow the usual reading order
  const order = ['protection-visa','administrative-appeal'].includes(s.slug) ? ['care','overview','process','eligibility','docs'] : ['overview','eligibility','process','docs','care'];
  return {route:url(s), title:`${s.title} | ${C.name}`, description:s.desc, trail,
  body: pageHeader({eyebrow:esc(s.name),title:s.h1[0],gold:s.h1[1],intro:esc(s.intro),trail,iconName:s.icon,theme:'theme-'+(index%3),
      actions:button('Book Consultation','/book-consultation/?service='+s.value)+button('Contact Us','/contact/','line')})
  + reviewFlag('this service page must be checked by the company’s authorised migration professional.')
  + `<section class="section"><div class="container detail"><article>${order.map(k=>`<div class="block reveal">${blocks[k]}</div>`).join('')}
     <p class="note">General information only, not personalised immigration advice. Requirements depend on your circumstances and the official rules current at the time. Official sources: ${official.map(([n,h])=>`<a class="link" href="${h}" target="_blank" rel="noopener">${n}</a>`).join(', ')}.</p></article>
     <aside class="side"><div class="card"><h3>All Services</h3><ul>${services.map(x=>`<li><a href="${url(x)}"${x===s?' aria-current="page"':''}>${esc(x.name)}</a></li>`).join('')}</ul></div></aside></div></section>`
  + `<section class="section section-navy"><div class="container faq-layout"><header class="faq-head"><p class="eyebrow">FAQ</p><h2>${esc(s.name)} <span class="gold-text">Questions</span></h2></header>${accordion(s.faqs.map(([q,a])=>[q,esc(a)]))}</div></section>`
  + `<section class="section"><div class="container">${sectionHead('Keep Exploring','Related <span class="gold-text">Services</span>')}<div class="services three">${s.related.map(r=>serviceCard(services.find(x=>x.slug===r))).join('')}</div></div></section>`
  + cta('Discuss your '+(s.slug==='administrative-appeal'?'decision':'plans')+' with us',s.value)};
});
