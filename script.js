(function () {
  var homeView = document.getElementById('view-home');
  var faqView = document.getElementById('view-faq');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileCloseBtn = document.getElementById('mobileCloseBtn');
  var copyRepoBtn = document.getElementById('copyRepoBtn');
  var toastEl = document.getElementById('siteToast');
  var navButtons = document.querySelectorAll('[data-nav-view]');
  var tocLinks = document.querySelectorAll('.toc-link');
  var faqSections = document.querySelectorAll('[data-faq-section]');
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = true;
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = false;
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function setActiveView(view, updateHash) {
    var target = view === 'faq' ? 'faq' : 'home';
    if (homeView) homeView.hidden = target !== 'home';
    if (faqView) faqView.hidden = target !== 'faq';
    navButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-nav-view') === target);
    });
    if (updateHash) {
      try {
        history.replaceState(null, '', target === 'faq' ? '#faq' : '#trang-chu');
      } catch (_e) {}
    }
    closeDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-nav-view') || 'home';
      setActiveView(target, true);
    });
  });

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') closeDrawer();
  });

  if (copyRepoBtn) {
    copyRepoBtn.addEventListener('click', function () {
      var text = copyRepoBtn.getAttribute('data-copy-text') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('Đã sao chép đường dẫn website!');
        }).catch(function () {
          showToast('Không thể sao chép tự động.');
        });
      } else {
        showToast(text);
      }
    });
  }

  function setActiveToc(id) {
    tocLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-toc-target') === id);
    });
  }

  tocLinks.forEach(function (link) {
    link.addEventListener('click', function (ev) {
      var targetId = link.getAttribute('data-toc-target');
      var section = targetId ? document.getElementById('faq-' + targetId) : null;
      if (section) {
        ev.preventDefault();
        setActiveToc(targetId);
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if ('IntersectionObserver' in window && faqSections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('data-faq-section');
            if (id) setActiveToc(id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    faqSections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  if (window.location.hash === '#faq' || window.location.hash.indexOf('#faq-') === 0) {
    setActiveView('faq', false);
    if (window.location.hash.indexOf('#faq-') === 0) {
      var el = document.querySelector(window.location.hash);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'auto' }); }, 80);
    }
  }
})();
