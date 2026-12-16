// IBL Core site menu: desktop drop-downs and the phone and tablet mobile menu.
// Without this script, on desktop the drop-downs still open on hover and
// keyboard focus (CSS); below 1100px Menu is a link that shows the menu
// (:target), with every area's pages listed.

(function () {
  const header = document.querySelector('.site-header');
  const menu = document.getElementById('mobile-menu');
  if (!header) return;

  // Desktop drop-downs. This script owns their state: aria-expanded on the
  // chevron says whether one is open, and the CSS shows only those. Hovering
  // over or clicking the chevron opens one (not the area's name, a plain
  // link); it stays open while the mouse is over the area, its chevron or
  // its drop-down, and leaving them, clicking elsewhere, tabbing out of it
  // or Escape closes it. A closed drop-down's links are not in the
  // Tab order, so the keyboard goes from area to area.
  header.classList.add('has-menu-script');
  const toggles = header.querySelectorAll('.site-nav__toggle');
  // An open drop-down's background is lined up with the menu bar's (the
  // site header's) and carries its colors on below it, mirrored
  // (header.css).
  const alignBackground = (toggle) => {
    const dropdown = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!dropdown) return;
    // Whole pixels, so the repeats meet without a hairline between them
    const set = (name, value) => dropdown.style.setProperty(name, `${Math.round(value)}px`);
    const box = dropdown.getBoundingClientRect();
    const bar = header.getBoundingClientRect();
    // The background starts inside the box's edge (its border)
    const left = box.left + dropdown.clientLeft;
    const top = box.top + dropdown.clientTop;
    set('--bar-width', bar.width);
    set('--bar-height', bar.height);
    set('--bar-x', left - bar.left);
    set('--bar-y', top - bar.top);
    set('--seam', bar.bottom - top);
  };
  const setOpen = (toggle, open) => {
    toggle.setAttribute('aria-expanded', String(open));
    if (open) alignBackground(toggle);
  };
  const closeDropdowns = (except) => {
    toggles.forEach((t) => { if (t !== except) setOpen(t, false); });
  };
  toggles.forEach((toggle) => {
    const item = toggle.closest('.site-nav__item');
    // Hover is a mouse's only: a tap also "enters", and would open the
    // drop-down just before the tap's click closed it. A click on the
    // chevron of a drop-down the mouse has just opened leaves it open.
    let hovered = false;
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      if (hovered && open) return;
      closeDropdowns(toggle);
      setOpen(toggle, !open);
    });
    toggle.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      closeDropdowns(toggle);
      setOpen(toggle, true);
    });
    item.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = false;
      setOpen(toggle, false);
    });
    item.addEventListener('focusout', (event) => {
      if (!item.contains(event.relatedTarget)) setOpen(toggle, false);
    });
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-nav__item')) closeDropdowns();
  });
  // Escape closes the open drop-down; if focus was in it, it goes back to
  // its chevron (WCAG 1.4.13: what hover shows can be dismissed).
  const closeOpenDropdown = () => {
    const open = header.querySelector('.site-nav__toggle[aria-expanded="true"]');
    if (!open) return;
    setOpen(open, false);
    if (open.closest('.site-nav__item').contains(document.activeElement)) open.focus();
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && (!menu || menu.hidden)) closeOpenDropdown();
  });

  // Mobile menu below 1100px.
  const openButton = header.querySelector('.site-header__menu-button');
  if (!menu || !openButton) return;
  const closeButton = menu.querySelector('.mobile-menu__close');
  const areaToggles = menu.querySelectorAll('.mobile-menu__toggle');

  // The page is written for no script: Menu and Close are links, and every
  // area is open. Make them buttons, and close all but the current area.
  menu.classList.add('has-menu-script');
  [openButton, closeButton].forEach((link) => {
    link.setAttribute('role', 'button');
    link.addEventListener('keydown', (event) => {   // Space presses a button
      if (event.key === ' ') { event.preventDefault(); link.click(); }
    });
  });
  openButton.setAttribute('aria-expanded', 'false');
  const showArea = (toggle, open) => {
    toggle.setAttribute('aria-expanded', String(open));
    document.getElementById(toggle.getAttribute('aria-controls')).hidden = !open;
  };
  areaToggles.forEach((toggle) => showArea(toggle, toggle.hasAttribute('data-current')));

  // Tab goes round what can be seen: not the links of a closed area.
  const focusable = () => [...menu.querySelectorAll('a[href], button:not([disabled])')]
    .filter((element) => !element.closest('[hidden]'));

  const openMenu = (event) => {
    event?.preventDefault();
    menu.hidden = false;
    openButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('mobile-menu-open');
    closeButton.focus();
  };

  // Focus goes back to Menu, unless Menu is not shown (the window grew
  // past 1100px): then to the page, so it is not lost on a hidden button.
  const closeMenu = (event) => {
    event?.preventDefault();
    menu.hidden = true;
    openButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('mobile-menu-open');
    if (openButton.offsetParent) openButton.focus();
    else document.getElementById('main')?.focus({ preventScroll: true });
  };

  openButton.addEventListener('click', openMenu);
  closeButton.addEventListener('click', closeMenu);

  // Area chevrons show and hide that area's pages.
  areaToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      showArea(toggle, toggle.getAttribute('aria-expanded') !== 'true');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!menu.hidden) closeMenu();
      return;
    }
    // Keep keyboard focus inside the open menu.
    if (event.key === 'Tab' && !menu.hidden) {
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // If the window grows past 1100px while the menu is open, close it.
  window.matchMedia('(min-width: 1100px)').addEventListener('change', (event) => {
    if (event.matches && !menu.hidden) closeMenu();
  });
})();
