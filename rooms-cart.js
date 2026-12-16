(() => {
  const buttons = [...document.querySelectorAll("[data-room-select]")];
  const count = document.getElementById("selectedRoomCount");
  const list = document.getElementById("selectedRoomList");
  const enquiry = document.getElementById("roomEnquiryBtn");
  const clear = document.getElementById("clearRoomSelection");
  const selected = new Set();
  function update() {
    count.textContent = selected.size;
    list.textContent = selected.size
      ? [...selected].join(" · ") + " selected. Rates are confirmed with the host."
      : "Choose rooms below to build your enquiry.";
    enquiry.disabled = !selected.size;
    clear.disabled = !selected.size;
  }
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const name = btn.dataset.roomSelect;
    if (selected.has(name)) {
      selected.delete(name);
      btn.textContent = "＋ Add to selection";
      btn.setAttribute("aria-pressed", "false");
      btn.closest(".room-card")?.classList.remove("room-selected");
    } else {
      selected.add(name);
      btn.textContent = "✓ Selected";
      btn.setAttribute("aria-pressed", "true");
      btn.closest(".room-card")?.classList.add("room-selected");
    }
    update();
  }));
  clear?.addEventListener("click", () => {
    selected.clear();
    buttons.forEach(btn => {
      btn.textContent = "＋ Add to selection";
      btn.setAttribute("aria-pressed", "false");
      btn.closest(".room-card")?.classList.remove("room-selected");
    });
    update();
  });
  enquiry.addEventListener("click", () => {
    if (!selected.size) return;
    const names = encodeURIComponent([...selected].join(", "));
    enquiry.disabled = true;
    enquiry.classList.add("room-enquiry-progress");
    enquiry.textContent = "Preparing your enquiry…";
    window.setTimeout(() => { location.href = "contact.html?rooms=" + names; }, 520);
  });
  update();
})();

// Room catalogue search, availability filters and progressive image reveal.
(() => {
  const cards = [...document.querySelectorAll('.room-page-catalog [data-room-status]')];
  const filters = [...document.querySelectorAll('[data-room-filter]')];
  const search = document.getElementById('roomSearch');
  const results = document.getElementById('roomResults');
  let activeFilter = 'all';
  const apply = () => {
    const term = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesFilter = activeFilter === 'all' || card.dataset.roomStatus === activeFilter;
      const matchesSearch = !term || card.innerText.toLowerCase().includes(term);
      card.hidden = !(matchesFilter && matchesSearch);
      if (!card.hidden) visible++;
    });
    if (results) results.textContent = `Showing ${visible} of ${cards.length} rooms`;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.roomFilter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    apply();
  }));
  search?.addEventListener('input', apply);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault(); search?.focus();
    }
    if (event.key === 'Escape' && document.activeElement === search) { search.value = ''; search.blur(); apply(); }
  });

  // Shimmer stays visible until each real image has decoded; slow connections never show a blank box.
  document.querySelectorAll('.room-photo img').forEach(img => {
    const reveal = () => { img.closest('.room-photo')?.classList.add('image-loaded'); };
    const fail = () => { const frame = img.closest('.room-photo'); frame?.classList.add('image-error'); };
    if (img.complete && img.naturalWidth) {
      if (img.decode) img.decode().catch(() => {}).finally(reveal); else reveal();
    } else {
      img.addEventListener('load', () => img.decode ? img.decode().catch(() => {}).finally(reveal) : reveal, { once: true });
      img.addEventListener('error', fail, { once: true });
    }
  });

  // Give the enquiry action a brief button-to-progress handoff before opening the enquiry form.
})();

(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.room-select-btn, .room-selection-summary .btn').forEach(button => {
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      button.style.setProperty('--mag-x', `${(x * 5).toFixed(1)}px`);
      button.style.setProperty('--mag-y', `${(y * 4).toFixed(1)}px`);
    });
    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--mag-x', '0px');
      button.style.setProperty('--mag-y', '0px');
    });
  });
})();
