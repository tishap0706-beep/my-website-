/* =====================================================
   ACN VISA CONSULTANCY - SCRIPT
   ===================================================== */

// ---------- SETTINGS (edit these) ----------
const CONFIG = {
  // Country code + number, digits only. Example format: "61XXXXXXXXX" or "91XXXXXXXXXX"
  whatsappNumber: "61476180253",
  whatsappMessage: "Hello ACN Visa Consultancy, I would like to enquire about a visa.",
  email: "info@acnvisaconsultancy.com"
};

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => root.querySelectorAll(s);
$$(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

// ---------- Mobile menu and services dropdown ----------
const header = $(".header");
const menuBtn = $("#menuBtn");
const sub = $(".has-sub");
const subBtn = $(".sub-btn");
function setMenu(open) {
  header.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
function setSub(open) {
  sub.classList.toggle("open", open);
  subBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("open")));
subBtn.addEventListener("click", () => setSub(!sub.classList.contains("open")));
document.addEventListener("click", (e) => { if (!sub.contains(e.target)) setSub(false); });
sub.addEventListener("focusout", (e) => { if (!sub.contains(e.relatedTarget)) setSub(false); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (sub.classList.contains("open")) { setSub(false); subBtn.focus(); }
  else if (header.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});

// ---------- Header and back-to-top ----------
const toTop = $("#toTop");
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  toTop.classList.toggle("show", window.scrollY > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

// ---------- Scroll animations ----------
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  $$(".reveal").forEach((el) => observer.observe(el));
} else {
  $$(".reveal").forEach((el) => el.classList.add("visible"));
}

// ---------- FAQ accordion ----------
$$(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const willOpen = !item.classList.contains("open");
    $$(".faq-item", item.parentElement).forEach((other) => {
      other.classList.remove("open");
      $("button", other).setAttribute("aria-expanded", "false");
    });
    item.classList.toggle("open", willOpen);
    button.setAttribute("aria-expanded", willOpen);
  });
});

// ---------- WhatsApp button ----------
let toastTimer;
function toast(text) {
  const box = $("#toast");
  box.textContent = text;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 5000);
}
$$("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!/^\d{8,15}$/.test(CONFIG.whatsappNumber)) {
      return toast("WhatsApp number is not set up yet. Please use a form or email us.");
    }
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`, "_blank", "noopener");
  });
});

// ---------- Forms (contact + consultation) ----------
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const rules = {
  name: (v) => (v.length >= 2 ? "" : "Please enter your name."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Please enter a valid email address."),
  phone: (v) => (/^\+?[\d\s()-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, "")) ? "" : "Please enter a valid phone number."),
  country: (v) => (v.length >= 2 ? "" : "Please enter your country of residence."),
  service: (v) => (v ? "" : "Please select a service."),
  date: (v) => (v && v >= today() ? "" : "Please choose today or a later date."),
  time: (v) => (v ? "" : "Please choose a preferred time."),
  message: (v) => (v.length >= 10 ? "" : "Please write at least 10 characters."),
  consent: (v, field) => (field.checked ? "" : "Please tick this box so we can contact you.")
};

$$("form[data-form]").forEach((form) => {
  const field = (id) => form.elements.namedItem(id);
  const ids = Object.keys(rules).filter(field);
  const status = $(".status", form);
  const button = $("[type=submit]", form);
  const label = button.textContent;
  let sending = false;
  let lastSent = "";

  if (field("date")) field("date").min = today();
  const wanted = new URLSearchParams(location.search).get("service");
  if (wanted && [...field("service").options].some((o) => o.value === wanted)) field("service").value = wanted;

  function validate(id) {
    const el = field(id);
    const error = rules[id](el.value.trim(), el);
    el.setAttribute("aria-invalid", Boolean(error));
    $(`#${id}-error`, form).textContent = error;
    return !error;
  }
  ids.forEach((id) => field(id).addEventListener("input", () => {
    if (field(id).getAttribute("aria-invalid") === "true") validate(id);
  }));

  form.noValidate = true;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    const invalid = ids.filter((id) => !validate(id));
    if (invalid.length) {
      status.textContent = "Please correct the highlighted fields.";
      field(invalid[0]).focus();
      return;
    }
    const data = new FormData(form);
    const body = new URLSearchParams(data).toString();
    if (body === lastSent) { status.textContent = "This request has already been sent."; return; }
    sending = true;
    button.disabled = true;
    button.textContent = "Sending...";
    status.textContent = "";
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 15000);
    try {
      const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body, signal: abort.signal });
      // Local test servers cannot receive forms, so never report success there
      if (!response.ok || ["localhost", "127.0.0.1", ""].includes(location.hostname)) throw new Error("Not delivered");
      lastSent = body;
      form.reset();
      status.textContent = form.dataset.form === "consultation"
        ? "Request sent. Your consultation is NOT confirmed until our team contacts you."
        : "Thank you. Your enquiry has been sent.";
    } catch (error) {
      const lines = [...data].filter(([k]) => !["form-name", "bot-field", "consent"].includes(k)).map(([k, v]) => `${k}: ${v}`).join("\n");
      status.textContent = "Sorry, your request could not be sent online. ";
      const link = document.createElement("a");
      link.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Website " + form.dataset.form)}&body=${encodeURIComponent(lines)}`;
      link.textContent = "Send it by email instead.";
      status.append(link);
    } finally {
      clearTimeout(timer);
      sending = false;
      button.disabled = false;
      button.textContent = label;
    }
  });
});
