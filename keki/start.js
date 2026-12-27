function buehne(spur, laeuft) {
  const T = [[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[111,254],[149,258],[264,257],[344,256],[344,256],[93,223],[88,246],[105,250],[116,239],[122,254],[128,245],[156,218],[145,236],[142,255],[153,235],[172,237],[158,250],[173,251],[210,235],[200,252],[216,241],[225,242],[221,265],[223,250],[237,238],[230,255],[256,244],[253,237],[255,254],[271,243],[271,244],[285,246],[294,243],[298,226],[304,250],[311,237],[318,253],[332,238],[335,253],[343,243],[338,266],[325,266],[325,266],[89,360],[102,343],[94,356],[107,354],[116,355],[121,357],[130,351],[136,362],[143,361],[151,358],[100,400],[145,400],[190,400],[235,400],[281,400],[315,401],[360,400],[405,400],[450,401],[495,401],[541,401],[585,401],[620,401],[665,401],[710,401],[710,446],[710,491],[710,535],[710,580],[709,614],[710,659],[709,703],[709,748],[675,759],[630,759],[585,760],[552,760],[506,759],[461,759],[416,760],[371,759],[326,760],[281,759],[248,760],[202,760],[157,759],[112,760],[101,725],[100,680],[100,635],[101,601],[100,556],[100,510],[100,465],[100,420],[130,430],[164,430],[210,430],[257,431],[303,431],[338,432],[384,432],[430,433],[430,470],[406,495],[360,494],[314,494],[268,494],[233,493],[187,494],[141,493],[130,461],[130,429],[227,451],[227,472],[238,466],[248,461],[257,471],[264,468],[269,471],[278,468],[288,463],[287,460],[307,464],[300,472],[310,471],[319,461],[174,541],[216,549],[216,591],[180,602],[156,567],[180,539],[250,589],[237,578],[150,594],[139,607],[147,594],[178,527],[180,507],[330,609],[370,625],[366,661],[323,669],[306,637],[330,609],[399,663],[390,648],[307,670],[290,669],[328,577],[321,591],[332,577],[479,508],[504,542],[481,571],[441,556],[443,520],[465,507],[516,567],[521,548],[437,580],[429,564],[470,484],[453,480],[462,477],[641,514],[651,554],[612,572],[586,545],[609,509],[676,549],[660,557],[673,548],[580,584],[577,564],[618,493],[612,477],[612,477],[182,668],[221,686],[210,727],[172,728],[158,689],[188,667],[250,719],[239,708],[156,727],[139,731],[150,724],[173,654],[182,637],[182,637],[540,738],[546,700],[582,718],[599,759],[488,779],[479,795],[489,802],[495,797],[505,793],[515,786],[518,801],[523,794],[531,791],[534,797],[544,795],[550,798],[560,793],[570,790],[574,800],[584,791],[589,801],[589,801],[595,341],[598,356],[606,354],[613,345],[617,359],[625,353],[632,349],[647,349],[647,358],[650,349],[658,349],[665,356],[671,355],[679,358],[691,339],[688,361],[692,399],[696,410],[706,399],[706,399],[130,873],[118,898],[103,869],[136,872],[157,874],[162,890],[171,890],[187,877],[186,889],[190,890],[177,899],[198,880],[200,880],[206,891],[217,886],[219,877],[244,878],[251,885],[253,890],[259,883],[265,877],[259,889],[275,884],[287,880],[296,887],[304,878],[313,877],[318,889],[343,880],[340,876],[355,870],[352,888],[363,884],[380,883],[370,888],[410,878],[404,891],[415,882],[427,882],[432,886],[444,877],[451,879],[453,879],[460,890],[471,885],[473,876],[493,881],[484,890],[498,884],[505,877],[507,878],[105,946],[130,960],[104,963],[115,968],[141,939],[158,949],[164,953],[175,941],[173,961],[182,964],[191,956],[202,952],[200,965],[212,965],[229,951],[227,964],[257,941],[253,965],[261,951],[265,957],[280,954],[289,960],[296,957],[299,953],[303,959],[310,966],[334,949],[339,964],[331,957],[360,968],[360,960],[371,961],[378,956],[382,952],[386,958],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965],[393,965]];
  const q = (n) => spur.querySelector('[data-' + n + ']');
  const b = q('buehne'), welt = q('welt'), laptop = q('laptop'), deckel = q('deckel'), tablet = q('tablet'), handy = q('handy');
  const stift = q('stift'), schatten = q('schatten'), film = tablet.querySelector('video');
  const texte = [0, 1, 2, 3].map((i) => spur.querySelector('[data-text="' + i + '"]'));
  const filme = [...spur.querySelectorAll('video')];
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  // Stationen: Fortschritt, x (Breite), y (Höhe), z, Drehung x/y/z, Größe
  const quer = {
    laptop: [[0, 0, .43, 0, -9, 0, 0, .74], [.2, 0, .45, 0, -3, 0, 0, .87], [.3, 0, .45, 0, -3, 0, 0, .87], [.42, -1.5, .5, -300, -6, 62, 0, .9], [1, -2, .5, -300, -6, 62, 0, .9]],
    handy: [[0, .315, .2, 520, 0, -26, 3, .5], [.16, .8, .24, 560, 0, -70, 8, .54], [.28, .8, .1, 0, 10, -100, 14, .8], [.42, .23, .06, 0, 6, -205, 8, .9], [.51, .23, .045, 0, 2, -374, 4, .98], [.62, .23, .035, 0, 0, -344, 0, .98], [.76, .1, -1.25, 0, -20, -300, -14, 1], [1, .1, -1.5, 0, -20, -300, -14, 1]],
    tablet: [[0, -.31, .21, 500, 0, 26, -3, .46], [.16, -.85, .26, 560, 0, 70, -8, .5], [.17, .24, 1.35, 0, 64, 0, -24, .9], [.62, .24, 1.35, 0, 64, 0, -24, .9], [.77, .22, .03, 0, 14, -20, 2, .95], [1, .22, .02, 0, 0, -8, 0, .95]],
  };
  const hoch = {
    laptop: [[0, 0, .36, 0, -9, 0, 0, .36], [.2, 0, .2, 0, -6, 0, 0, .36], [.3, 0, .2, 0, -6, 0, 0, .36], [.42, -1.7, .3, -300, -6, 60, 0, .34], [1, -2, .3, -300, -6, 60, 0, .34]],
    handy: [[0, .26, .26, 420, 0, -26, 4, .27], [.16, 1, .3, 200, 0, -70, 8, .34], [.28, 1.1, .2, 0, 10, -100, 12, .6], [.42, 0, .25, 0, 6, -205, 8, .66], [.51, 0, .25, 0, 2, -374, 3, .74], [.62, 0, .25, 0, 0, -346, 0, .74], [.76, -1.5, .15, 0, 0, -270, -12, .7], [1, -1.8, .15, 0, 0, -270, -12, .7]],
    tablet: [[0, -.22, .27, 400, 0, 24, -4, .24], [.16, -1.1, .3, 200, 0, 70, -8, .3], [.17, 0, 1.4, 0, 60, 0, -20, .5], [.62, 0, 1.4, 0, 60, 0, -20, .5], [.77, 0, .2, 0, 12, -18, 2, .58], [1, 0, .2, 0, 0, -8, 0, .58]],
  };
  const farben = [[0, 244, 243, 239], [.1, 244, 243, 239], [.2, 17, 17, 17], [.31, 17, 17, 17], [.38, 255, 61, 90], [.64, 255, 61, 90], [.74, 255, 200, 40], [1, 255, 200, 40]];
  const weich = (t) => t * t * (3 - 2 * t), klemm = (t) => Math.max(0, Math.min(1, t));
  const bei = (p, a) => {
    if (p <= a[0][0]) return a[0].slice(1);
    for (let i = 1; i < a.length; i++) if (p <= a[i][0]) {
      const t = weich((p - a[i - 1][0]) / (a[i][0] - a[i - 1][0]));
      return a[i].slice(1).map((v, k) => a[i - 1][k + 1] + (v - a[i - 1][k + 1]) * t);
    }
    return a[a.length - 1].slice(1);
  };
  const sicht = (p, a, e, i, o) => klemm((p - a) / i) * klemm((e - p) / o);
  let B = 0, H = 0, fest = false, p = 0, start = 0, mx = 0, my = 0, zx = 0, zy = 0, bild = 0, vorher = 0, zeit = 0, u0 = 0, u3 = 0, spielt = null, warte = 0;
  const spiele = (soll) => { if (soll === spielt) return; spielt = soll; filme.forEach((f) => { f.muted = true; if (soll && getComputedStyle(f).display !== 'none') { const v = f.play(); if (v) v.catch(() => {}); } else f.pause(); }); };
  // Unsichtbar oder in der Gesamtansicht: Filme anhalten und nur gelegentlich nachsehen, statt 60-mal pro Sekunde zu zeichnen.
  const spaeter = () => { warte = setTimeout(() => { bild = requestAnimationFrame(malen); }, 300); };
  const messen = () => {
    // Auf der Arbeitsfläche ist die ganze Seite auf einmal sichtbar: dann ohne Scroll-Strecke.
    const f = innerHeight;
    fest = f <= 1500 && !ruhig.matches;
    b.style.height = fest ? '100svh' : '860px';
    spur.style.height = fest ? '430vh' : '860px';
    B = b.clientWidth; H = b.clientHeight;
    if (B / H < 1) spur.setAttribute('data-hoch', ''); else spur.removeAttribute('data-hoch');
    u0 = texte[0].offsetHeight; u3 = texte[3].offsetTop + texte[3].offsetHeight;
  };
  const setze = (el, w, s, dx, dy, dr) => {
    el.style.transform = 'translate3d(' + (w[0] * B + dx) + 'px,' + (w[1] * H + dy) + 'px,' + w[2] + 'px) rotateX(' + w[3] + 'deg) rotateY(' + (w[4] + dr) + 'deg) rotateZ(' + w[5] + 'deg) scale3d(' + w[6] * s + ',' + w[6] * s + ',' + w[6] * s + ')';
  };
  const malen = (jetzt) => {
    bild = 0;
    const r = spur.getBoundingClientRect();
    if (fest && (r.bottom < -50 || r.top > innerHeight)) { spiele(false); vorher = 0; spaeter(); return; }
    const klein = innerHeight <= 1500; spiele(laeuft() && klein);
    const dt = Math.min(60, jetzt - (vorher || jetzt)); vorher = jetzt;
    const an = laeuft() && klein && !ruhig.matches;
    if (an) zeit += dt;
    if (!start) start = jetzt;
    const ziel = fest ? klemm(-r.top / Math.max(1, r.height - H)) : 0;
    p = ruhig.matches ? 0 : p + (ziel - p) * (1 - Math.pow(.0015, dt / 1000)); if (Math.abs(ziel - p) < .0003) p = ziel;
    zx += (mx - zx) * .06; zy += (my - zy) * .06;
    const h = B / H < 1, W = h ? hoch : quer, s = h ? Math.min(B / 390, H / 780) : Math.min(B / 1440, H / 810);
    const auf = ruhig.matches ? 1 : klemm((jetzt - start) / 1900), a = 1 - Math.pow(1 - auf, 4), rein = 1 - Math.pow(1 - klemm((jetzt - start - 500) / 1500), 3);
    const kommt = ruhig.matches ? 1 : rein, wippe = (n) => an ? Math.sin(zeit / 1700 + n) * 7 * s : 0;
    // Laptop beginnt nie über der Überschrift, auch in niedrigen Fenstern
    const L = bei(p, W.laptop), oben = H * (.5 + L[1]) - 655 * L[6] * s, frei = u0 * (1 - klemm(p / .1)) + u3 * klemm((p - .1) / .08);
    // Tablet hochkant: Geräte rücken nach oben, damit zwischen Überschrift und Laptop keine große Lücke bleibt (nur am Anfang)
    const hub = h && B > 600 ? Math.max(0, H * (.5 + W.laptop[0][2]) - 655 * W.laptop[0][7] * s - u0 - 40) / 2 * (1 - weich(klemm(p / .16))) : 0;
    const tief = Math.max(0, frei + 18 - oben + hub) * (1 - klemm((p - .3) / .08));
    setze(laptop, L, s, 0, tief - hub + (1 - a) * 60, (1 - a) * -24);
    deckel.style.transform = 'rotateX(' + (5 - 93 * (1 - a)) + 'deg)';
    setze(handy, bei(p, W.handy), s, (1 - kommt) * B * .35, wippe(0) - hub, (1 - kommt) * -120);
    tablet.style.visibility = p > .165 && p < .6 ? 'hidden' : 'visible';
    setze(tablet, bei(p, W.tablet), s, (kommt - 1) * B * .35, wippe(2) - hub, (1 - kommt) * 120);
    welt.style.transform = 'rotateX(' + -zy * 4 + 'deg) rotateY(' + zx * 6 + 'deg)';
    b.style.background = 'rgb(' + bei(p, farben).map(Math.round).join(',') + ')';
    const z0 = 1 - klemm((p - .03) / .09);
    texte[0].style.opacity = z0; texte[0].style.transform = 'translateY(' + (z0 - 1) * 90 + 'px)'; texte[0].style.visibility = z0 ? 'visible' : 'hidden';
    [[1, .36, .69], [2, .7, 2], [3, .13, .35]].forEach(([i, v, e]) => { const o = sicht(p, v, e, .07, .06); texte[i].style.opacity = o; texte[i].style.transform = 'translateY(calc(' + (h || i === 3 ? 0 : -50) + '% + ' + (1 - o) * (p < (v + e) / 2 ? 60 : -60) + 'px))'; texte[i].style.visibility = o ? 'visible' : 'hidden'; });
    const f = Math.min(T.length - 1, film.currentTime * 30), k = Math.floor(f), t0 = T[k], t1 = T[Math.min(T.length - 1, k + 1)], u = f - k;
    const ruht = film.currentTime ? klemm((k - (T.length - 42)) / 12) : 1, sx = ((t0[0] + (t1[0] - t0[0]) * u) - 410) * .639 + ruht * 40, sy = ((t0[1] + (t1[1] - t0[1]) * u) - 500) * .64 - ruht * 20;
    stift.style.transform = 'translate3d(' + sx + 'px,' + sy + 'px,' + (12 + ruht * 60) + 'px) rotateZ(34deg) rotateX(-34deg)';
    schatten.style.transform = 'translate3d(' + (sx + ruht * 30) + 'px,' + (sy + ruht * 26) + 'px,10px) rotate(66deg)';
    if (klein || jetzt - start < 2400) bild = requestAnimationFrame(malen); else spaeter();
  };
  const maus = (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth - .5; my = Math.min(1, e.clientY / Math.max(1, H)) - .5; };
  messen(); if (document.fonts) document.fonts.ready.then(messen); addEventListener('resize', messen); ruhig.addEventListener('change', messen); addEventListener('pointermove', maus, { passive: true });
  // Andere Sprache: andere Bildschirme und Texthöhen, also Filme neu starten und neu messen.
  document.addEventListener('keki-sprache', () => { spielt = null; messen(); });
  bild = requestAnimationFrame(malen);
  return () => { cancelAnimationFrame(bild); clearTimeout(warte); spiele(false); removeEventListener('resize', messen); ruhig.removeEventListener('change', messen); removeEventListener('pointermove', maus); };
}
{
const T=(de,en)=>document.documentElement.dataset.lang==='de'?de:en;
const alle=[...document.querySelectorAll('.aufgabe')];
const sprueche=[['Noch nichts erledigt. Wir sagen nichts.','Nothing done yet. We’re not saying a word.'],['Completed one task. Basically a CEO now.','Completed one task. Basically a CEO now.'],['Zwei. Jetzt wird es unheimlich.','Two. Now it’s getting scary.'],['Drei von vier. Nicht jetzt aufhören.','Three out of four. Don’t stop now.'],['Done. Simply.','Done. Simply.']];
const an=e=>e.getAttribute('aria-pressed')==='true';
const stand=()=>{const n=alle.filter(an).length,offen=alle.length-n;
document.getElementById('stand').textContent=offen?offen+T(' offen',' open'):T('Alles erledigt.','All done.');document.getElementById('spruch').textContent=T(...sprueche[n])};
for(const b of alle)b.addEventListener('click',()=>{b.setAttribute('aria-pressed',!an(b));stand()});
const knopf=document.getElementById('filmknopf');let laeuft=false;
const film=an=>{laeuft=an;knopf.setAttribute('aria-label',an?T('Film anhalten','Pause film'):T('Film abspielen','Play film'));knopf.querySelector('path').setAttribute('d',an?'M4 2h4v14H4zM10 2h4v14h-4z':'M4 2l12 7-12 7z')};
knopf.addEventListener('click',()=>film(!laeuft));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)film(true);
document.addEventListener('keki-sprache',()=>{stand();film(laeuft)});stand();
buehne(document.getElementById('start'),()=>laeuft);
const um=[...document.querySelectorAll('.umschalt')];
for(const b of um)b.addEventListener('click',()=>um.forEach(x=>{x.setAttribute('aria-pressed',x===b);document.getElementById('bild-'+x.dataset.bild).hidden=x!==b}));
}
