const K = require('../components');
const simple = (route,title,h,gold,text) => ({route,title:title+' | ACN Visa Consultancy',description:text,noindex:true,
 body:`<section class="page-hero tall"><div class="container"><h1>${h}<span class="gold-text">${gold}</span></h1><p class="lead">${text}</p><div class="actions">${K.button('Back to Home','/')}${K.button('Contact Us','/contact/','line')}</div></div></section>`});
module.exports = [
 simple('/404.html','Page Not Found','404: Page ','Not Found','The page you are looking for may have moved or does not exist.'),
 simple('/thank-you/','Request Received','Thank ','You','Your request has been sent. A consultation is not confirmed until our team contacts you to confirm it.')
];
