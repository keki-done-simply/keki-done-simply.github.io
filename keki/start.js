function buehne(spur, laeuft) {
  const T = [[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[90,250],[218,260],[347,259],[418,258],[418,258],[91,237],[95,224],[84,247],[100,254],[120,236],[169,234],[177,221],[164,253],[195,227],[190,246],[212,240],[226,245],[236,244],[250,251],[259,248],[274,234],[263,236],[298,253],[297,233],[285,252],[337,224],[325,246],[368,256],[367,235],[353,253],[388,233],[383,251],[398,220],[403,254],[414,235],[405,245],[151,236],[139,255],[135,247],[135,247],[91,349],[95,353],[117,354],[112,364],[130,360],[138,353],[148,353],[152,364],[152,364],[108,400],[153,400],[197,400],[243,400],[287,401],[333,401],[378,401],[422,401],[467,402],[512,402],[558,401],[603,401],[647,402],[693,402],[710,430],[710,475],[709,520],[709,564],[709,610],[709,655],[708,700],[708,745],[678,760],[633,760],[588,760],[542,760],[498,760],[452,760],[407,759],[362,759],[317,759],[272,759],[226,759],[181,759],[136,759],[101,749],[101,704],[101,658],[101,613],[100,568],[100,523],[100,477],[100,432],[100,397],[100,397],[138,430],[182,430],[227,431],[272,431],[317,431],[363,432],[407,432],[430,455],[421,494],[375,494],[330,494],[284,494],[239,493],[194,493],[149,493],[131,465],[232,446],[234,453],[253,452],[269,463],[268,452],[280,457],[283,458],[291,453],[290,457],[290,457],[224,574],[196,602],[161,585],[166,548],[205,542],[223,574],[245,597],[234,595],[232,583],[242,579],[251,587],[155,612],[144,613],[139,603],[148,595],[158,601],[189,522],[178,527],[171,518],[177,508],[188,510],[373,646],[344,672],[309,653],[318,616],[357,613],[373,646],[394,668],[383,665],[382,653],[393,648],[400,658],[305,682],[293,683],[289,672],[298,664],[308,672],[339,593],[328,596],[320,587],[328,578],[339,581],[502,551],[469,572],[438,549],[451,514],[491,515],[531,559],[523,568],[512,564],[513,552],[524,549],[530,559],[434,583],[422,582],[420,571],[430,565],[438,573],[468,493],[456,496],[451,485],[459,477],[469,482],[220,713],[187,732],[157,707],[173,673],[213,676],[250,720],[242,728],[232,723],[234,712],[245,710],[251,720],[153,744],[142,742],[140,730],[150,725],[159,733],[187,654],[176,655],[171,645],[180,637],[190,643],[649,557],[612,571],[586,542],[607,511],[646,520],[680,562],[671,568],[662,562],[664,551],[676,550],[680,561],[582,584],[571,581],[571,569],[581,565],[588,575],[616,495],[605,495],[601,484],[611,477],[620,484],[620,490],[620,490],[552,704],[490,792],[488,800],[508,785],[519,799],[532,795],[528,800],[539,793],[552,790],[565,806],[566,790],[572,800],[572,800],[621,355],[623,350],[635,351],[648,359],[656,360],[664,351],[679,352],[688,356],[690,353],[711,351],[694,401],[708,400],[708,400],[129,884],[105,891],[104,871],[104,871],[142,864],[142,864],[157,873],[160,890],[177,870],[186,891],[208,877],[200,870],[221,882],[240,886],[252,875],[260,876],[269,886],[279,889],[287,882],[297,877],[330,878],[323,890],[343,890],[349,879],[356,881],[391,870],[391,877],[409,879],[404,872],[420,883],[422,884],[439,880],[466,890],[463,878],[112,949],[123,974],[104,945],[104,945],[104,945],[142,938],[142,938],[158,952],[166,961],[176,955],[185,965],[199,964],[202,951],[219,951],[227,956],[261,964],[251,957],[268,957],[277,952],[297,964],[300,956],[340,954],[355,956],[364,954],[367,943],[385,951],[312,949],[316,952],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954],[321,954]];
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
    const tief = Math.max(0, frei + 18 - oben) * (1 - klemm((p - .3) / .08));
    setze(laptop, L, s, 0, tief + (1 - a) * 60, (1 - a) * -24);
    deckel.style.transform = 'rotateX(' + (5 - 93 * (1 - a)) + 'deg)';
    setze(handy, bei(p, W.handy), s, (1 - kommt) * B * .35, wippe(0), (1 - kommt) * -120);
    tablet.style.visibility = p > .165 && p < .6 ? 'hidden' : 'visible';
    setze(tablet, bei(p, W.tablet), s, (kommt - 1) * B * .35, wippe(2), (1 - kommt) * 120);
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
