const K = require('../components');
const {C,pageHeader,reviewFlag,DISCLAIMER} = K;
const mail = `<a href="mailto:${C.email}">${C.email}</a>`;
const contact = `<p>${C.name} (${C.legalName})<br>Email: ${mail}<br>Sydney: ${C.addressSydney}<br>Ahmedabad: ${C.addressAhmedabad}</p>`;
function legal(slug,name,description,sections){
  const route = `/${slug}/`, trail = [[name,route]];
  return {route,title:`${name} | ${C.name}`,description,trail,
  body: pageHeader({eyebrow:'Legal',title:'',gold:name,intro:'Effective date: '+C.effectiveDate,trail})
  + reviewFlag('draft legal text. The business must review and approve it, ideally with a qualified adviser, before publication.')
  + `<div class="legal container">${sections.map(([h,b])=>`<h2>${h}</h2>${b.startsWith('<')?b:`<p>${b}</p>`}`).join('')}</div>`};
}
module.exports = [
legal('privacy-policy','Privacy Policy','How ACN Visa Consultancy handles personal information sent through this website.',[
 ['Information Collected','Contact form: name, email, phone, visa service and message. Consultation form: also country of residence, preferred date and time, and your city or time zone if given. The hosting provider may record technical data such as IP address and browser type.'],
 ['How Information Is Used','To respond to enquiries, arrange consultations, protect the website from spam and meet applicable obligations.'],
 ['Data Storage','Form submissions are processed and stored by Netlify, our hosting provider, and may be emailed to our team. Storage may be outside your country. [Confirm storage locations and internal systems.]'],
 ['Data Sharing','We do not sell personal information. It may be accessed by our team in Australia and India and by service providers, or disclosed where the law requires. [Confirm any other recipients.]'],
 ['Third-Party Services','Netlify (hosting and forms). Email provider: [to be confirmed]. If you use WhatsApp or follow external links, those providers’ own policies apply.'],
 ['Data Security','We aim to take reasonable steps to protect information. No online transmission is completely secure. Do not send passport numbers, identity documents or sensitive records through our forms. [Describe verified security measures.]'],
 ['Data Retention','[Retention period to be decided by the business.]'],
 ['Your Privacy Rights','Depending on applicable law, you may ask to access, correct or delete your information, withdraw consent or complain. [Add complaint process and relevant regulator details after review.]'],
 ['Contact Details',contact]]),
legal('terms-and-conditions','Terms and Conditions','Terms for using the ACN Visa Consultancy website and sending consultation requests.',[
 ['Website Usage','Use this website lawfully. Do not attempt to disrupt it, misuse its forms or access it without authority.'],
 ['Information Accuracy','Content is general and may become out of date. Check current official sources.'],
 ['Service Descriptions','Descriptions are an overview and not an offer. Scope and fees of any engagement are set out separately in writing.'],
 ['Consultation Requests','Submitting a form is a request only. No booking or client relationship exists until confirmed by us.'],
 ['User Responsibilities','Provide accurate information, only about yourself or with permission, and omit sensitive records from public forms.'],
 ['Intellectual Property','Website content and branding belong to their respective owners and may not be reused without permission.'],
 ['Third-Party Links','We do not control external websites and are not responsible for their content.'],
 ['Limitation of Liability','To the extent permitted by law, we are not liable for loss arising from reliance on general website content. Nothing here excludes rights that cannot lawfully be excluded. [Legal review required.]'],
 ['Changes to Terms','These terms may be updated. The effective date shows the current version.'],
 ['Governing Law','[Jurisdiction to be confirmed by a legal adviser.]'],
 ['Contact Information',contact]]),
legal('disclaimer','Disclaimer','Important limits of the general visa information on the ACN Visa Consultancy website.',[
 ['General Information Only',DISCLAIMER],
 ['No Guarantee of Visa Approval','Only the relevant authority decides applications. We do not guarantee any outcome.'],
 ['Immigration Rules May Change','Laws, policies, fees and processing times can change without notice.'],
 ['Individual Circumstances Vary','What applies to one person may not apply to another.'],
 ['No Personalised Advice','General website content is not personalised legal or immigration advice.'],
 ['Authorised Professional Details',C.authorisedProfessional+'. '+C.registrations],
 ['External Website Links','External links are provided for convenience. Check their content and terms yourself. We are not a government agency.'],
 ['Contact',contact]]),
legal('cookie-policy','Cookie Policy','Cookie use on the ACN Visa Consultancy website: no analytics or marketing cookies are set by the site code.',[
 ['What Cookies Are','Cookies are small files a website can store in your browser.'],
 ['Essential Cookies','The website code does not set cookies. Our hosting provider may use strictly necessary technical measures for delivery and security. [Verify on the live site.]'],
 ['Analytics Cookies','None are used by this website code.'],
 ['Marketing Cookies','None are used by this website code.'],
 ['Third-Party Cookies','No third-party scripts, embedded maps or external fonts are loaded. WhatsApp and other external sites may set cookies after you choose to visit them.'],
 ['Cookie Preferences','There are no optional cookies to choose, so no consent banner is shown. If analytics, advertising or embeds are added, this policy must be updated and consent obtained where required before they load.'],
 ['Managing Cookies','You can view, block or delete cookies in your browser settings.'],
 ['Contact',contact]])
];
