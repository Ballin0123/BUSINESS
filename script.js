/* ==========================================================================
   SALIBU2SH — script.js
   ========================================================================== */

// ---- CONFIG: update these two lines with your real numbers/usernames ----
const WHATSAPP_NUMBER = "2340000000000"; // international format, no + or spaces
const TELEGRAM_USERNAME = "SALIBU2SH";    // without the @

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initMobileNav();
  initTabs();
  initCopyButtons();
  initRequestForm();
  initSmoothScrollClose();
});

/* Footer year */
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* Mobile nav toggle */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* Close mobile nav after tapping a link */
function initSmoothScrollClose() {
  const nav = document.getElementById("primaryNav");
  const toggle = document.getElementById("navToggle");
  if (!nav || !toggle) return;

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Tabs for Writing / Music / Management */
function initTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      panels.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-panel") === target);
      });
    });
  });
}

/* Copy-to-clipboard buttons */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const source = document.getElementById(targetId);
      if (!source) return;

      const text = source.textContent.trim();

      try {
        await copyText(text);
        flashCopied(btn);
        showToast("Copied to clipboard");
      } catch (err) {
        showToast("Couldn't copy — please select and copy manually");
      }
    });
  });
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // Fallback for older/non-secure contexts
  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand("copy");
      resolve();
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(textarea);
    }
  });
}

function flashCopied(btn) {
  const original = btn.innerHTML;
  btn.classList.add("copied");
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
  setTimeout(() => {
    btn.classList.remove("copied");
    btn.innerHTML = original;
  }, 1800);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* Request form -> builds a pre-filled WhatsApp / Telegram message */
function initRequestForm() {
  const form = document.getElementById("requestForm");
  const waBtn = document.getElementById("sendWhatsApp");
  const tgBtn = document.getElementById("sendTelegram");
  if (!form || !waBtn || !tgBtn) return;

  function buildMessage() {
    const name = form.fullName.value.trim();
    const service = form.serviceNeeded.value.trim();
    const measurements = form.measurements.value.trim();
    const contact = form.contact.value.trim();

    if (!name || !service || !contact) {
      showToast("Please fill in name, service and contact");
      return null;
    }

    let msg = `Hi SALIBU2SH, I'd like to place a request.\n\n`;
    msg += `Name: ${name}\n`;
    msg += `Service needed: ${service}\n`;
    if (measurements) msg += `Measurements note: ${measurements}\n`;
    msg += `Contact: ${contact}\n\n`;
    msg += `I'll send reference pictures in this chat.`;
    return msg;
  }

  waBtn.addEventListener("click", () => {
    const msg = buildMessage();
    if (!msg) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
  });

  tgBtn.addEventListener("click", () => {
    const msg = buildMessage();
    if (!msg) return;
    const url = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
  });
}
