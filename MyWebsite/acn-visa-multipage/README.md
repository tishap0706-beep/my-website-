# ACN Visa Consultancy: Multi-Page Website

Technology: HTML, CSS, vanilla JavaScript. `build.js` (plain Node, no packages) joins shared components into pages.

## Folder structure
    src/config.js        business details and placeholders
    src/components.js    navbar, footer, buttons, cards, page header, forms, breadcrumbs, CTA
    src/data/            services.js (7 service pages), faqs.js
    src/pages/           main.js, services.js, legal.js, system.js (404, thank-you)
    src/partials/        hero, locations, why, process, icons
    public/              THE FINISHED WEBSITE (css/, js/, assets/, all HTML)
    build.js             creates the HTML
    netlify.toml         Netlify settings

## Run in VS Code (aasaan tarika)
1. Zip extract karein, VS Code > File > Open Folder > `acn-visa-multipage`.
2. "Live Server" extension install karein.
3. `public/index.html` par right-click > Open with Live Server.
   (.vscode settings se `public` folder root banta hai. Agar design na dikhe to Live Server band karke dobara chalayein.)

## Text badalna
- HTML files ko seedha edit NA karein (build unhe overwrite karta hai).
- `src/` me badlav karein, phir Terminal: `node build.js` (Node.js nodejs.org se install karein).
- CSS (`public/css`) aur JS (`public/js`) seedha edit kar sakte hain, build ki zarurat nahi.
- WhatsApp number: `public/js/script.js` > `CONFIG.whatsappNumber` (sirf digits, country code ke saath).
- Address, hours, registration details: `src/config.js`.

## Netlify par deploy (existing site acnvisa.netlify.app)
- Manual: apni site > Deploys > **`public` folder** ko drag and drop karein.
- Git: poora project push karein; netlify.toml build khud chalata hai.
- Deploy se pehle purani live site ka backup/previous deploy rakhein (Netlify me purana deploy restore ho sakta hai).

## Forms
1. Netlify > Forms > form detection enable karein, phir dobara deploy.
2. Live site par `enquiry` aur `consultation` dono ka test bhejein aur Forms dashboard me check karein.
3. Email notification info@acnvisaconsultancy.com par set karein.
Local par forms deliver nahi hote; email option dikhta hai. Duplicate rokne ke liye button disable hota hai; spam ke liye honeypot hai.

## Future Supabase backend (abhi connected nahi)
- Table `enquiries`: id, created_at, name, email, phone, service, message, consent_at, status.
- Table `consultation_requests`: same + country, preferred_date, preferred_time, timezone, status (requested / confirmed / cancelled).
- Browser se sirf server function (Netlify Function) ko bhejein; service key kabhi website code me na rakhein.
- Row Level Security on rakhein, public read band; server par dobara validation aur rate limit; identity documents store na karein.

## SEO
Har page ka title, description, canonical, Open Graph; sitemap.xml aur robots.txt build se bante hain.
`siteUrl` abhi www.acnvisaconsultancy.com hai. Domain connect na ho to config me netlify URL likh kar build karein.
Google ranking ki koi guarantee nahi hoti.

## Publish se pehle checklist
- [ ] Authorised migration professional: 7 service pages aur FAQ approve karein
- [ ] Business: mission, vision, values aur 4 legal pages approve karein; [brackets] wale placeholders bharein
- [ ] Verified addresses, business hours, MARN/registration, WhatsApp number
- [ ] Approval ke baad `showReviewFlags: false` karke build karein
- [ ] Pamphlet se li gayi photos ke usage rights confirm karein ya licensed photos lagayein
