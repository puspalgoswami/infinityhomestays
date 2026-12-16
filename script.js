"use strict";
// @ts-nocheck
// Source for script.js. Keep this file in sync when updating site interactions.
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
// Smooth tab-pill navigation and shimmer-to-image handoff.
const navTabs = $(".nav-tabs");
if (navTabs) {
    const tabs = Array.from(navTabs.querySelectorAll(".nav-tab"));
    const currentPage = location.pathname.split("/").pop() || "index.html";
    const activeTab = tabs.find((tab) => tab.getAttribute("href") === currentPage) || tabs[0];
    const moveGlider = () => {
        if (!activeTab) return;
        navTabs.style.setProperty("--glider-x", `${activeTab.offsetLeft - 4}px`);
        navTabs.style.setProperty("--glider-width", `${activeTab.offsetWidth}px`);
    };
    tabs.forEach((tab) => tab.classList.toggle("active", tab === activeTab));
    activeTab?.setAttribute("aria-current", "page");
    requestAnimationFrame(moveGlider);
    window.addEventListener("resize", moveGlider, { passive: true });
}
$$("img").forEach((img) => {
    if (img.closest(".brand, .footer-logo")) return;
    img.classList.add("image-handoff");
    const reveal = () => img.classList.add("is-ready");
    if (img.complete && img.naturalWidth > 0) reveal();
    else {
        img.addEventListener("load", reveal, { once: true });
        img.addEventListener("error", reveal, { once: true });
    }
});
const header = $("#header");
const menuToggle = $("#menuToggle");
const nav = $("#nav");
function setHeaderState() {
    header?.classList.toggle("scrolled", window.scrollY > 30);
}
if (header) {
    window.addEventListener("scroll", setHeaderState, { passive: true });
    setHeaderState();
}
function closeMenu() {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
}
menuToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape")
        closeMenu();
});
const localISO = (date) => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
};
const tomorrow = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return localISO(date);
};
const datePairs = [
    [$("#quickIn"), $("#quickOut")],
    [$("#bookingIn"), $("#bookingOut")],
];
datePairs.forEach(([checkin, checkout]) => {
    if (!checkin || !checkout)
        return;
    checkin.min = localISO(new Date());
    checkout.min = tomorrow();
    checkin.addEventListener("change", () => {
        if (!checkin.value)
            return;
        const next = new Date(`${checkin.value}T12:00:00`);
        next.setDate(next.getDate() + 1);
        const minCheckout = localISO(next);
        checkout.min = minCheckout;
        if (!checkout.value || checkout.value < minCheckout)
            checkout.value = minCheckout;
    });
});
const quickForm = $("#quickForm");
quickForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const checkin = $("#quickIn");
    const checkout = $("#quickOut");
    if (!checkin?.value || !checkout?.value || checkout.value <= checkin.value) {
        checkout?.setCustomValidity("Choose a check-out date after check-in.");
        checkout?.reportValidity();
        checkout?.setCustomValidity("");
        return;
    }
    const bookingIn = $("#bookingIn");
    const bookingOut = $("#bookingOut");
    const bookingGuests = $("#bookingGuests");
    const quickGuests = $("#quickGuests");
    if (bookingIn)
        bookingIn.value = checkin.value;
    if (bookingOut)
        bookingOut.value = checkout.value;
    if (bookingGuests && quickGuests)
        bookingGuests.value = quickGuests.value;
    $("#booking")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
});
$$(".room-select").forEach((button) => button.addEventListener("click", () => {
    const roomSelect = $("#bookingRoom");
    if (roomSelect && button.dataset.room)
        roomSelect.value = button.dataset.room;
    $("#booking")?.scrollIntoView({ behavior: "smooth" });
}));
$$(".filter").forEach((button) => button.addEventListener("click", () => {
    $$(".filter").forEach((item) => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter ?? "all";
    $$(".gallery-item").forEach((figure) => {
        figure.classList.toggle("hidden", filter !== "all" && figure.dataset.category !== filter);
    });
}));
// Carry selected rooms from the room catalogue into the enquiry form.
const params = new URLSearchParams(window.location.search);
const selectedRooms = params.get("rooms");
if (selectedRooms) {
    const message = $("#bookingMessage");
    if (message && !message.value.trim())
        message.value = `Rooms selected: ${selectedRooms}`;
    const roomSelect = $("#bookingRoom");
    const firstRoom = selectedRooms.split(",")[0]?.trim().replace(/^Room 0?(\\d+)$/i, "Room $1");
    if (roomSelect && firstRoom) {
        const matchingOption = Array.from(roomSelect.options).find((option) => option.textContent.trim().toLowerCase() === firstRoom.toLowerCase());
        if (matchingOption)
            roomSelect.value = matchingOption.value;
    }
}
const enquiryForm = $("#enquiryForm");
enquiryForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const getValue = (selector) => $(selector)?.value.trim() ?? "";
    const checkin = getValue("#bookingIn");
    const checkout = getValue("#bookingOut");
    if (!checkin || !checkout || checkout <= checkin) {
        const out = $("#bookingOut");
        out?.setCustomValidity("Choose a check-out date after check-in.");
        out?.reportValidity();
        out?.setCustomValidity("");
        return;
    }
    const status = $("#formStatus");
    const whatsappNumber = String(window.INFINITY_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
    if (!/^\d{10,15}$/.test(whatsappNumber)) {
        if (status)
            status.textContent = "The property WhatsApp number has not been configured yet. Please ask the host for the correct number before publishing this form.";
        return;
    }
    const message = [
        "Hello, I would like to enquire about staying at Infinity Homestay.",
        `Name: ${getValue("#guestName")}`,
        `Phone: ${getValue("#guestPhone")}`,
        `Check-in: ${checkin}`,
        `Check-out: ${checkout}`,
        `Guests: ${getValue("#bookingGuests")}`,
        `Room: ${getValue("#bookingRoom")}`,
        `Special requests: ${getValue("#bookingMessage") || "None"}`,
    ].join("\n");
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (status)
        status.textContent = "Your enquiry message has been prepared in WhatsApp. Sending it there does not confirm a reservation.";
});
const year = $("#year");
if (year)
    year.textContent = String(new Date().getFullYear());
