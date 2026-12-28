{
  // Download buttons go straight to the newest version. If this can't load, they still open the release page.
  const repo = { tv: 'davis-tv-android', phone: 'davis-tv-phone', win: 'davis-tv' };
  for (const [app, name] of Object.entries(repo)) {
    const links = document.querySelectorAll(`.dl[data-app=${app}]`);
    if (!links.length) continue;
    fetch(`https://raw.githubusercontent.com/davis422/${name}/main/version.json`).then(r => r.json()).then(v => {
      if (!String(v.url).startsWith(`https://github.com/davis422/${name}/releases/download/`)) return;
      for (const a of links) {
        a.href = v.url;
        a.querySelector('[data-v]').textContent = `Version ${v.version.replace(/\.0$/, '')}, ${Math.round(v.size / 1e6)} MB`;
      }
    }).catch(() => {});
  }
  // Point out the one for this device
  const ua = navigator.userAgent;
  const mine = /Android/.test(ua) ? (/TV|SHIELD|AFT|BRAVIA|Chromecast/i.test(ua) || !/Mobile/.test(ua) ? 'tv' : 'phone') : /Windows/.test(ua) ? 'win' : '';
  if (mine) for (const a of document.querySelectorAll(`.dl[data-app=${mine}]`)) a.classList.add('mine');
  // The guide's clock
  const clock = document.getElementById('clock');
  if (clock) {
    const tick = () => {
      const d = new Date(), f = x => x.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      clock.textContent = f(d);
      const start = new Date(d); start.setMinutes(d.getMinutes() < 30 ? 0 : 30, 0, 0);
      document.querySelectorAll('.head .c').forEach((c, i) => c.textContent = f(new Date(+start + i * 1800000)));
      document.querySelector('.now').style.setProperty('--t', (d - start) / 5400000);
    };
    tick(); setInterval(tick, 20000);
  }
}
