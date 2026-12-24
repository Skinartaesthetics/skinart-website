document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.main-nav');
  var backdrop = document.querySelector('.nav-backdrop');
  var closeBtn = document.querySelector('.nav-close');

  function openMenu() {
    nav.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.documentElement.classList.add('menu-open');
    document.body.classList.add('menu-open');
  }
  function closeMenu() {
    nav.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.documentElement.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      if (nav.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }
  if (closeBtn && nav) {
    closeBtn.addEventListener('click', closeMenu);
  }
  if (backdrop && nav) {
    backdrop.addEventListener('click', closeMenu);
  }

  // Mobile treatments dropdown accordion
  // Wires every dropdown (Treatments, Post Care, Concerns), each toggling
  // its own menu, so tapping a label opens the list right beneath it.
  document.querySelectorAll('.nav-dropdown').forEach(function (navDropdown) {
    var navDropdownMenu = navDropdown.querySelector('.nav-dropdown-menu');
    var dropdownToggle = navDropdown.querySelector(':scope > a');
    if (!navDropdownMenu || !dropdownToggle) return;
    dropdownToggle.addEventListener('click', function (e) {
      // Only intercept on mobile (menu-toggle visible)
      var mobileToggle = document.querySelector('.menu-toggle');
      if (mobileToggle && getComputedStyle(mobileToggle).display !== 'none') {
        e.preventDefault();
        navDropdown.classList.toggle('open');
        navDropdownMenu.classList.toggle('open');
      }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('open')) {
      closeMenu();
    }
  });

  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: .15 });
      reveals.forEach(function (el) { obs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  // If the page was opened directly at a #anchor (e.g. a footer link to
  // policies.html#privacy-policy), reveal that section immediately instead
  // of waiting for the scroll-triggered observer above — otherwise a section
  // you land on directly can stay invisible (opacity: 0) forever.
  if (window.location.hash) {
    var target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.classList.add('in');
      target.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
      setTimeout(function () {
        target.scrollIntoView({ block: 'start' });
      }, 0);
    }
  }
});
