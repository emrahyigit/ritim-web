{
  // ---- Ayarlar / Settings: change these two values before publishing ----
  const APP_STORE_URL = "https://apps.apple.com/app/ritim"; // App Store listing URL
  const CONTACT_EMAIL = "kpssritim@gmail.com"; // support address shown on the site

  // ---- Language (TR / EN) ----
  const saved = localStorage.getItem("ritim-lang");
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const guess = (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
  const setLang = (l) => {
    document.documentElement.lang = l;
    localStorage.setItem("ritim-lang", l);
    const t = document.querySelector("meta[name=title-" + l + "]");
    if (t) document.title = t.content;
    document.querySelectorAll("[data-ph-" + l + "]").forEach((el) => (el.placeholder = el.getAttribute("data-ph-" + l)));
    document.querySelectorAll("option[data-tr]").forEach((o) => (o.textContent = o.dataset[l]));
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === l)));
  };
  setLang(fromUrl === "en" || fromUrl === "tr" ? fromUrl : saved || guess);
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.set)));

  document.querySelectorAll("[data-store]").forEach((a) => (a.href = APP_STORE_URL));
  document.querySelectorAll("[data-mail]").forEach((a) => { a.href = "mailto:" + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL; });
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // ---- Contact form: opens the visitor's mail app with the message filled in ----
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const topic = form.querySelector("#topic").selectedOptions[0].textContent.trim();
      const subject = `[ritim] ${topic}`;
      const body = `${f.get("message")}\n\n— ${f.get("name")} <${f.get("email")}>`;
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      document.getElementById("form-status").hidden = false;
    });
  }
}
