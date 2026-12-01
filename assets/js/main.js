/* ==========================================================================
   CJSU site behaviour
   ========================================================================== */

/*
 * FORM SETUP
 * The site is static, so forms need a form service to deliver submissions.
 * Create a free form at https://formspree.io (or similar), then paste its
 * endpoint below, e.g. "https://formspree.io/f/abcdwxyz".
 * Until then, forms fall back to opening the visitor's email app.
 */
const CJSU_CONFIG = {
  contactEndpoint: "",
  newsletterEndpoint: "",
  email: "CalgaryJewsStandUnited@gmail.com"
};

(function () {
  "use strict";

  /* ---------- Header: mobile menu + scroll state ---------- */
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("is-open")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Events ---------- */
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function parseDate(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function safeUrl(u) {
    try {
      const url = new URL(u, location.href);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (_) {
      return "";
    }
  }

  function eventHTML(ev, opts = {}) {
    const d = parseDate(ev.date);
    const weekday = d.toLocaleDateString("en-CA", { weekday: "long" });
    const meta = [weekday + (ev.time ? ", " + ev.time : ""), ev.location].filter(Boolean).join(" · ");
    const link = ev.link ? safeUrl(ev.link) : "";
    const cls = ["event", opts.past ? "event--past" : "", opts.featured ? "event--featured" : ""].join(" ").trim();
    return `
      <article class="${cls}">
        <div class="event-date" aria-hidden="true">
          <span class="m">${MONTHS[d.getMonth()]}</span>
          <span class="d">${d.getDate()}</span>
          <span class="y">${d.getFullYear()}</span>
        </div>
        <div>
          <h3>${esc(ev.title)}</h3>
          <p class="event-meta"><span class="sr-only">${esc(d.toDateString())} · </span>${esc(meta)}</p>
          ${ev.summary ? `<p>${esc(ev.summary)}</p>` : ""}
        </div>
        ${link && !opts.past
          ? `<a class="btn btn--primary" href="${esc(link)}" target="_blank" rel="noopener">${esc(ev.linkText || "Register")}</a>`
          : ""}
      </article>`;
  }

  const all = (window.CJSU_EVENTS || []).filter((e) => e && e.date && e.title);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = all.filter((e) => parseDate(e.date) >= today).sort((a, b) => parseDate(a.date) - parseDate(b.date));
  const past = all.filter((e) => parseDate(e.date) < today).sort((a, b) => parseDate(b.date) - parseDate(a.date));

  const emptyUpcoming = `
    <div class="empty-state">
      <p><strong>No upcoming events announced yet.</strong></p>
      <p style="margin:0">Join the mailing list or our <a href="https://www.facebook.com/groups/544717268092708" target="_blank" rel="noopener">Facebook group</a> to hear first.</p>
    </div>`;

  const nextSlot = document.querySelector("[data-next-event]");
  if (nextSlot) {
    nextSlot.innerHTML = upcoming.length ? eventHTML(upcoming[0], { featured: true }) : emptyUpcoming;
  }

  const upSlot = document.querySelector("[data-upcoming-events]");
  if (upSlot) {
    upSlot.innerHTML = upcoming.length
      ? upcoming.map((e, i) => eventHTML(e, { featured: i === 0 })).join("")
      : emptyUpcoming;
  }

  const pastSlot = document.querySelector("[data-past-events]");
  if (pastSlot) {
    const limit = Number(pastSlot.dataset.limit) || past.length;
    pastSlot.innerHTML = past.slice(0, limit).map((e) => eventHTML(e, { past: true })).join("");
  }

  /* ---------- Forms ---------- */
  function setStatus(form, msg, ok) {
    const el = form.querySelector(".form-status");
    if (!el) return;
    el.textContent = msg;
    el.className = "form-status " + (ok ? "ok" : "err");
  }

  function mailtoFallback(subject, body) {
    const href =
      "mailto:" + CJSU_CONFIG.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    window.location.href = href;
  }

  document.querySelectorAll("form[data-form]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      if (data.get("_gotcha")) return; // spam honeypot

      const kind = form.dataset.form; // "contact" | "newsletter"
      const endpoint = kind === "newsletter" ? CJSU_CONFIG.newsletterEndpoint : CJSU_CONFIG.contactEndpoint;

      if (!endpoint) {
        if (kind === "newsletter") {
          mailtoFallback("Please add me to the CJSU mailing list", "Email: " + data.get("email"));
        } else {
          const lines = [
            "Name: " + (data.get("name") || ""),
            "Email: " + (data.get("email") || ""),
            "Interest: " + (data.get("topic") || ""),
            "",
            data.get("message") || ""
          ];
          mailtoFallback("Website message: " + (data.get("topic") || "General"), lines.join("\n"));
        }
        setStatus(form, "Opening your email app…", true);
        return;
      }

      const btn = form.querySelector('[type="submit"]');
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus(
          form,
          kind === "newsletter" ? "Thanks — you're on the list!" : "Thanks — we'll be in touch soon.",
          true
        );
      } catch (_) {
        setStatus(form, "Something went wrong. Please email us at " + CJSU_CONFIG.email + ".", false);
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  });
})();
