const K = require('../components');
const faqs = require('../data/faqs');
const {C,services,partial,sectionHead,button,pageHeader,serviceCard,askCard,accordion,cta,form,contactInfo,contactSection,reviewFlag,icon} = K;

const grid = list => `<div class="services">${list.map(serviceCard).join('')}${list.length===7?askCard():''}</div>`;
const mission = `<div class="pillar"><h3>Our Mission</h3><p>To make the visa journey easier to understand, with attentive guidance and honest, clear communication.</p></div><div class="pillar"><h3>Our Vision</h3><p>To be a trusted partner for people and businesses planning their next step across borders.</p></div>`;
const media = `<div class="about-media reveal"><figure class="frame frame-a"><img src="/assets/images/sydney.webp" alt="Sydney Opera House and Harbour Bridge at sunset" width="860" height="223" loading="lazy"><figcaption>Sydney</figcaption></figure><figure class="frame frame-b"><img src="/assets/images/ahmedabad.webp" alt="Historic stone gateway in Ahmedabad" width="650" height="200" loading="lazy"><figcaption>Ahmedabad</figcaption></figure></div>`;
const intro = (extra) => `<section class="section"><div class="container about">${media}<div class="reveal"><p class="eyebrow">About ${C.name}</p><h2>Your Global <span class="gold-text">Visa Partner</span></h2><p class="intro">${C.name} provides assistance with a range of visa categories, including permanent, temporary, partner, protection, business and sponsorship, and visitor visas, along with administrative appeals.</p>${extra}</div></div></section>`;
const why = partial('why.html'), steps = partial('process.html');

const home = {route:'/',title:'ACN Visa Consultancy | Your Global Visa Partner',description:'Visa guidance from ACN Visa Consultancy, Sydney and Ahmedabad: PR, temporary, partner, protection, business, visitor visas and appeals.',
body: partial('hero.html') + partial('locations.html')
 + intro(`<p class="intro">We focus on clear explanations and organised preparation, so you know what comes next.</p>${button('More About Us','/about/')}`)
 + `<section class="section section-navy"><div class="container">${sectionHead('Featured Services','Explore Our <span class="gold-text">Visa Services</span>','Find the right guidance for your international journey.')}<div class="services">${['permanent-visa','partner-visa','business-sponsorship','visitor-visa'].map(s=>serviceCard(services.find(x=>x.slug===s))).join('')}</div><p class="center">${button('View All Seven Services','/services/')}</p></div></section>`
 + why + steps + cta()
 + `<section class="section"><div class="container faq-layout"><header class="faq-head reveal"><p class="eyebrow">FAQ</p><h2>Questions, <span class="gold-text">Answered</span></h2><p>General information only.</p>${button('See All FAQs','/faq/','line')}</header>${accordion([faqs[1][1][0],faqs[2][1][0],faqs[3][1][1],faqs[4][1][0]])}</div></section>`
 + contactSection()};

const trail = (n,r) => [[n,r]];
const about = {route:'/about/',title:'About Us | ACN Visa Consultancy',description:'About ACN Visa Consultancy: our mission, vision, values and locations in Sydney, Australia and Ahmedabad, India.',trail:trail('About Us','/about/'),
body: pageHeader({eyebrow:'About Us',title:'Guidance for Your ',gold:'Next Chapter',intro:'Your global visa partner, with locations in Sydney and Ahmedabad.',trail:trail('About Us','/about/')})
 + reviewFlag('mission, vision and values are draft wording for the business to approve.')
 + intro(mission)
 + `<section class="section section-navy"><div class="container">${sectionHead('What Guides Us','Our <span class="gold-text">Values</span>')}<ul class="why-list">${[['chat','Honesty','No promises of outcomes that nobody can control.'],['user','Respect','Every person and story is treated with care.'],['compass','Clarity','Plain language and clear next steps.'],['protect','Discretion','Personal information deserves careful handling.']].map(([i,t,d])=>`<li class="reveal"><div class="icon-ring">${icon(i)}</div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>`
 + why
 + `<section class="section section-navy"><div class="container">${sectionHead('Our Locations','Sydney &amp; <span class="gold-text">Ahmedabad</span>')}<div class="two">${[['sydney','Sydney, Australia',C.addressSydney,'Sydney Opera House and Harbour Bridge'],['ahmedabad','Ahmedabad, India',C.addressAhmedabad,'Historic gateway in Ahmedabad']].map(([f,n,a,alt])=>`<article class="card place reveal"><img src="/assets/images/${f}.webp" alt="${alt}" loading="lazy" width="650" height="200"><h3>${n}</h3><p>${a}</p></article>`).join('')}</div></div></section>`
 + cta('Have a question for us?')};

const servicesPage = {route:'/services/',title:'Our Visa Services | ACN Visa Consultancy',description:'Overview of seven visa services: permanent, temporary, partner, protection, business sponsorship, visitor and administrative appeal.',trail:trail('Our Services','/services/'),
body: pageHeader({eyebrow:'Our Services',title:'Explore Our ',gold:'Visa Services',intro:'Choose a service to read about its process, documents and considerations.',trail:trail('Our Services','/services/')})
 + `<section class="section"><div class="container">${grid(services)}</div></section>` + steps + cta()};

const book = {route:'/book-consultation/',title:'Book a Consultation | ACN Visa Consultancy',description:'Request a visa consultation with ACN Visa Consultancy. Share your preferred date and time and our team will contact you to confirm.',trail:trail('Book Consultation','/book-consultation/'),
body: pageHeader({eyebrow:'Consultation Request',title:'Book Your ',gold:'Consultation',intro:'Tell us when suits you. Your booking is not confirmed until our team confirms it.',trail:trail('Book Consultation','/book-consultation/')})
 + `<section class="section section-navy"><div class="container contact-grid"><div class="reveal"><h2>How it works</h2><ol class="guide"><li>Complete the form with your preferred date and time.</li><li>Our team reviews your request.</li><li>We contact you to agree a time and explain any fees or preparation.</li><li>Your booking is confirmed only after that confirmation.</li></ol><p>For urgent deadlines, such as a visa refusal, say so in your message and also email <a class="link" href="mailto:${C.email}">${C.email}</a>. Sending a request does not pause any deadline.</p></div>${form('consultation')}</div></section>`};

const faq = {route:'/faq/',title:'Visa FAQ | ACN Visa Consultancy',description:'General answers about visa services, applications, documents, consultations, processing times, updates and contacting us.',trail:trail('FAQ','/faq/'),
body: pageHeader({eyebrow:'FAQ',title:'Frequently Asked ',gold:'Questions',intro:'General information. Your own circumstances may differ.',trail:trail('FAQ','/faq/')})
 + `<section class="section"><div class="container narrow">${faqs.map(([g,items],i)=>`<h2 class="faq-group">${g}</h2>${accordion(items,'f'+i+'-')}`).join('')}</div></section>` + cta('Still have a question?')};

const contact = {route:'/contact/',title:'Contact Us | ACN Visa Consultancy Sydney & Ahmedabad',description:'Contact ACN Visa Consultancy by email or enquiry form. Locations in Sydney, Australia and Ahmedabad, India.',trail:trail('Contact Us','/contact/'),
body: pageHeader({eyebrow:'Contact Us',title:'Let’s Start a ',gold:'Conversation',intro:'Reach us by email or the form below.',trail:trail('Contact Us','/contact/')})
 + contactSection()
 + `<section class="section"><div class="container two">${[['Sydney, Australia',C.addressSydney],['Ahmedabad, India',C.addressAhmedabad]].map(([n,a])=>`<div class="map-box reveal">${icon('pin')}<h3>${n}</h3><p>${a}</p><small>Google Map will be added once the address is verified.</small></div>`).join('')}</div></section>`};

module.exports = [home,about,servicesPage,book,faq,contact];
