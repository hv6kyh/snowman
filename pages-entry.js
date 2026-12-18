(() => {
  const home = '/snowman/';
  if (location.pathname === home + 'index.html' || location.pathname === '/snowman') {
    location.replace(home + location.search + location.hash);
    return;
  }
  if (location.pathname !== home && location.pathname !== home + 'play.html') {
    const params = new URLSearchParams(location.search);
    if (location.pathname.startsWith(home) && ['w', 's'].some(k => /^[\w-]{1,48}$/.test(params.get(k) || ''))) {
      location.replace(home + location.search + location.hash);
      return;
    }
    const main = document.createElement('main');
    const text = document.createElement('p');
    text.textContent = '페이지를 찾지 못했어요.';
    const link = document.createElement('a');
    link.href = home;
    link.textContent = '눈사람 동네로 가기';
    main.append(text, link);
    document.body.replaceChildren(main);
    document.body.dataset.pagesReady = '';
    return;
  }
  const css = document.createElement('link');
  const assets = document.querySelector('meta[name="snowman-assets"]').dataset;
  css.rel = 'stylesheet';
  css.href = assets.css;
  document.head.append(css);
  const reveal = () => { document.body.dataset.pagesReady = ''; };
  css.addEventListener('load', reveal, { once: true });
  css.addEventListener('error', reveal, { once: true });
  setTimeout(reveal, 2000);
  const app = document.createElement('script');
  app.type = 'module';
  app.src = assets.js;
  document.head.append(app);
})();
