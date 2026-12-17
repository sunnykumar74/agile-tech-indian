// Shared Responsive Header + Side Navigation Drawer Module

export function initSiteNavigation() {
  const header = document.getElementById('site-header');
  const inner = header?.querySelector('.header-inner');
  const inlineMenu = document.getElementById('site-menu');
  const openBtn = document.getElementById('drawer-open');
  const drawer = document.getElementById('nav-drawer');

  if (!header || !inner || !inlineMenu) return;

  // 1. Responsive inline-vs-drawer switch via ResizeObserver
  let lastCollapsedWidth = Infinity;

  const updateNavLayout = () => {
    const wasWide = header.classList.contains('is-wide');
    const currentWidth = header.clientWidth;

    if (!wasWide && currentWidth <= lastCollapsedWidth) return;

    header.classList.add('is-measuring', 'is-wide');
    const fits = inner.scrollWidth <= inner.clientWidth;
    header.classList.toggle('is-wide', fits);

    if (fits) {
      lastCollapsedWidth = Infinity;
      if (drawer?.open) drawer.close();
      openBtn?.setAttribute('aria-expanded', 'false');
    } else {
      lastCollapsedWidth = currentWidth;
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  updateNavLayout();
  const ro = new ResizeObserver(updateNavLayout);
  ro.observe(header);
  ro.observe(inlineMenu);

  // 2. Side Navigation Drawer (<dialog> + scroll-snap + IntersectionObserver)
  if (!drawer || !openBtn) return;

  const scroller = drawer.querySelector('.Drawer-scroller');
  const sheet = drawer.querySelector('.Drawer-sheet');
  const closeBtn = document.getElementById('drawer-close');
  if (!scroller || !sheet || !closeBtn) return;

  let wasEverVisible = false;
  let isClosing = false;

  const onDrawerOpened = () => {
    openBtn.setAttribute('aria-expanded', 'true');
  };

  const onDrawerClosed = () => {
    if (drawer.open) drawer.close();
    drawer.returnValue = '';
    wasEverVisible = false;
    isClosing = false;
    openBtn.setAttribute('aria-expanded', 'false');
  };

  const openDrawer = async () => {
    if (drawer.open) return;
    wasEverVisible = false;
    isClosing = false;
    drawer.showModal();

    // Ensure starting at closed stop (left: 0) before sliding in from right
    scroller.scrollTo({ left: 0, behavior: 'instant' });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
  };

  const closeDrawer = () => {
    if (!drawer.open) return;
    isClosing = true;
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  // Backdrop fade fallback when scroll-driven animation is unsupported
  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener('scroll', () => {
      const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    });
  }

  const visibleThreshold = 1 / Math.max(320, window.innerWidth);
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio >= visibleThreshold) {
        wasEverVisible = true;
      }
      if (entry.intersectionRatio >= 0.99) {
        onDrawerOpened();
      } else if (entry.intersectionRatio < visibleThreshold && (wasEverVisible || isClosing)) {
        onDrawerClosed();
      }
    },
    { root: drawer, threshold: [visibleThreshold, 0.99] }
  );
  observer.observe(sheet);

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  // Tap on dimmed spacer outside sheet dismisses with slide-out
  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target)) closeDrawer();
  });

  // Clicking a navigation link or action inside the drawer closes it cleanly
  sheet.addEventListener('click', (event) => {
    if (event.target.closest('a') || event.target.closest('[data-drawer-dismiss]')) {
      closeDrawer();
    }
  });

  // Escape key triggers smooth slide-out when cancelable
  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });
}
