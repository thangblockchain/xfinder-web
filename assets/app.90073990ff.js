(function () {
"use strict";
const TAB_VIEWS = {
home: [
{
badge: "Focus timer",
title: "24:57 remaining",
detail: "7 clock themes with drag to detach floating timer window.",
meta: "Session 4 · Running"
},
{
badge: "AI quota",
title: "Antigravity · Codex · Claude",
detail: "Live loopback RPC quota rings and 5 hour burn forecast.",
meta: "3 agents active"
},
{
badge: "GitHub activity",
title: "7 by 18 contribution grid",
detail: "Live calendar sync with Keychain token isolation.",
meta: "Updated now"
}
],
devtools: [
{
badge: "Scratchpad",
title: "Line numbered editor",
detail: "Atomic local autosave with 0600 POSIX file permissions.",
meta: "Swift · Rust · Python"
},
{
badge: "Embedded zsh",
title: "Bounded 32 KB stream",
detail: "Persistent working directory with 15s watchdog and Stop control.",
meta: "zsh ready"
},
{
badge: "Formatter",
title: "JSON and UTF 8 Base64",
detail: "Two column split view for instant pretty print, minify, and decode.",
meta: "Zero network calls"
}
],
tray: [
{
badge: "Shake shelf",
title: "276 by 228 pt floating popup",
detail: "Shake any dragged file in Finder to summon a compact drop shelf.",
meta: "Auto closes when empty"
},
{
badge: "Multi file hold",
title: "Bidirectional drag and Quick Look",
detail: "Hold files across Spaces and drag them out together or one by one.",
meta: "AirDrop ready"
},
{
badge: "DeviceHub",
title: "Noise XX LAN transfer",
detail: "End to end encrypted peer drop with 6 digit SAS verification.",
meta: "SHA 256 verified"
}
],
clipboard: [
{
badge: "Instant paste",
title: "Click once to paste",
detail: "Writes straight into the active editor or chat input without extra clicks.",
meta: "Cmd + Shift + V"
},
{
badge: "Privacy filter",
title: "Password managers excluded",
detail: "Skips concealed types and Luhn card numbers automatically.",
meta: "SQLite 0600 mode"
},
{
badge: "Vision OCR",
title: "Search text inside screenshots",
detail: "Short lived child worker extracts text so idle memory stays flat.",
meta: "41.2 MB app footprint"
}
],
system: [
{
badge: "CoreAudio",
title: "Real time volume slider",
detail: "Direct HAL scalar control synced with hardware mute state.",
meta: "Zero polling"
},
{
badge: "Wallpaper gallery",
title: "One click desktop switch",
detail: "Applies across connected displays through native Workspace APIs.",
meta: "macOS 14+"
},
{
badge: "Unified settings",
title: "51 pages inside the notch",
detail: "Configure shortcuts, cards, and permissions without extra windows.",
meta: "Option + Space"
}
]
};
function renderCards(tabKey) {
const host = document.getElementById("notch-card-grid");
if (!host) return;
const items = TAB_VIEWS[tabKey] || TAB_VIEWS.home;
host.textContent = "";
items.forEach(function (item) {
const card = document.createElement("article");
card.className = "widget-card";
const badge = document.createElement("span");
badge.className = "caption-3 eyebrow";
badge.textContent = item.badge;
const title = document.createElement("h3");
title.className = "title-3";
title.textContent = item.title;
const detail = document.createElement("p");
detail.className = "body-6";
detail.style.color = "var(--fg-secondary)";
detail.textContent = item.detail;
const inner = document.createElement("div");
inner.className = "widget-inner caption-4 mono";
inner.style.color = "var(--fg-secondary)";
inner.textContent = item.meta;
card.appendChild(badge);
card.appendChild(title);
card.appendChild(detail);
card.appendChild(inner);
host.appendChild(card);
});
}
function initTabs() {
const buttons = document.querySelectorAll("[data-notch-tab]");
buttons.forEach(function (btn) {
btn.addEventListener("click", function () {
const key = btn.getAttribute("data-notch-tab") || "home";
buttons.forEach(function (other) {
other.setAttribute("aria-selected", other === btn ? "true" : "false");
});
renderCards(key);
});
});
renderCards("home");
}
function initMobileMenu() {
const toggle = document.getElementById("mobile-menu-toggle");
const panel = document.getElementById("mobile-menu-panel");
if (!toggle || !panel) return;
const links = panel.querySelectorAll("a");
function setOpen(open) {
toggle.setAttribute("aria-expanded", open ? "true" : "false");
panel.classList.toggle("is-open", open);
links.forEach(function (link, idx) {
const delay = open ? Math.min(idx * 60, 360) : 0;
link.style.transitionDelay = delay + "ms";
});
}
toggle.addEventListener("click", function () {
const isOpen = toggle.getAttribute("aria-expanded") === "true";
setOpen(!isOpen);
});
links.forEach(function (link) {
link.addEventListener("click", function () {
setOpen(false);
});
});
}
function initFAQ() {
const triggers = document.querySelectorAll(".faq-trigger");
triggers.forEach(function (btn) {
btn.addEventListener("click", function () {
const expanded = btn.getAttribute("aria-expanded") === "true";
const targetId = btn.getAttribute("aria-controls");
const panel = targetId ? document.getElementById(targetId) : null;
btn.setAttribute("aria-expanded", expanded ? "false" : "true");
if (panel) {
panel.hidden = expanded;
}
});
});
}
function initScrollReveals() {
const blocks = document.querySelectorAll(".reveal-block");
if (!("IntersectionObserver" in window)) {
blocks.forEach(function (el) {
el.classList.add("is-visible");
});
return;
}
const observer = new IntersectionObserver(
function (entries, obs) {
entries.forEach(function (entry) {
if (entry.isIntersecting) {
entry.target.classList.add("is-visible");
obs.unobserve(entry.target);
}
});
},
{ threshold: 0.14 }
);
blocks.forEach(function (el) {
observer.observe(el);
});
}
function initTaglineWordReveal() {
const container = document.getElementById("tagline-reveal");
if (!container) return;
const words = Array.prototype.slice.call(container.querySelectorAll(".reveal-word"));
if (words.length === 0) return;
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
words.forEach(function (w) {
w.classList.add("is-lit");
});
return;
}
let ticking = false;
function updateWords() {
ticking = false;
const rect = container.getBoundingClientRect();
const viewH = window.innerHeight || document.documentElement.clientHeight;
const start = viewH * 0.82;
const end = viewH * 0.28;
const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
const litCount = Math.round(progress * words.length);
for (let i = 0; i < words.length; i += 1) {
if (i < litCount) {
words[i].classList.add("is-lit");
} else {
words[i].classList.remove("is-lit");
}
}
}
function requestTick() {
if (!ticking) {
ticking = true;
window.requestAnimationFrame(updateWords);
}
}
const io = new IntersectionObserver(
function (entries) {
entries.forEach(function (entry) {
if (entry.isIntersecting) {
window.addEventListener("scroll", requestTick, { passive: true });
requestTick();
} else {
window.removeEventListener("scroll", requestTick);
}
});
},
{ rootMargin: "120px 0px" }
);
io.observe(container);
updateWords();
}
function initCopyCommand() {
const btn = document.getElementById("copy-verify-cmd");
const status = document.getElementById("copy-verify-status");
if (!btn || !status) return;
btn.addEventListener("click", function () {
const cmd = "codesign --verify --strict --verbose=1 /Applications/XFinder.app";
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(cmd).then(function () {
status.textContent = "Command copied to clipboard.";
}).catch(function () {
status.textContent = "Select the command text above to copy manually.";
});
} else {
status.textContent = "Select the command text above to copy manually.";
}
});
}
document.addEventListener("DOMContentLoaded", function () {
initTabs();
initMobileMenu();
initFAQ();
initScrollReveals();
initTaglineWordReveal();
initCopyCommand();
});
})();
