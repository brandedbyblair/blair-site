// the bff test: 6 questions, matches you to a service
const QS = [
  { id: 'stage', t: "where's your brand at right now?", o: [['idea', 'just an idea (for now)'], ['homemade', 'launched, but it looks homemade'], ['outgrew', 'been in business a while and outgrew the look'], ['restart', 'ready to start over completely']] },
  { id: 'kind', t: 'what kind of beauty girl are you?', o: [['lash', 'lash'], ['hair', 'hair'], ['services', 'beauty services (brows, nails, skin)'], ['products', 'i sell products'], ['designer', "i'm a designer"]] },
  { id: 'need', t: 'what do you need most?', o: [['whole', 'the whole look, head to toe'], ['logo', 'just a logo'], ['website', 'a website'], ['pieces', 'a few pieces (cards, labels, flyers)'], ['content', 'fresh content every month'], ['learn', 'i want to learn how to design']] },
  { id: 'budget', t: 'what are we working with, budget-wise?', o: [['b1', 'under $500'], ['b2', '$500 to $1,500'], ['b3', '$1,500 to $3,000'], ['b4', '$3,000+']] },
  { id: 'site', t: 'do you have a website?', o: [['notcute', "yes, but she's not cute"], ['none', 'nope'], ['fine', "yes, and she's fine"]] },
  { id: 'friend', t: 'which friend are you?', o: [['planner', 'the planner'], ['hype', 'the hype girl'], ['spontaneous', 'the spontaneous one'], ['main', 'the main character']] },
];
const C = {
  packages: ['packages', '/packages', "you need the whole look in one go, and a package is the move. logo, brand board and the pieces you'll actually use, done together."],
  clique: ['the clique', '/the-clique', "you need fresh content on repeat. that's literally what the clique is for: a set number of designs every month, no new project every time."],
  trip: ["the girls' trip", '/the-girls-trip', 'you\'re ready to start over and do it big. a full rebrand, a creative direction plan and a seat with me. pack your bags, bestie.'],
  logo: ['logo suites', '/logo-design', "you need a logo that finally feels like you, plus every file and format you'll ever need."],
  web: ['websites', '/websites', "your work is too good for a website that looks basic. let's give your brand a home that matches."],
  pieces: ['branding services', '/branding', 'you just need a few pieces done right. pick exactly what you need, nothing extra.'],
  goods: ['digital goods', '/digital-goods', "you want to learn the craft yourself, and i've got playbooks and guides made for exactly that."],
  mentor: ['mentorship', '/mentorship', "you're a designer ready to build a booked-out business. let's get you there, one step at a time."],
  calls: ['a call', '/book-a-call', "let's hop on a call and map out your next move together. no pressure, just a plan."],
};
const F = {
  planner: ['var(--mint)', "you've already got a pinterest board for this, don't you? i respect it."],
  hype: ['var(--green)', "you hype everybody up. now it's your brand's turn."],
  spontaneous: ['var(--yellow)', 'you decided to rebrand at 2am and honestly? valid.'],
  main: ['var(--pink)', 'of course your brand deserves the spotlight. it was always going to be you.'],
};
const COLORS = ['var(--pink)', 'var(--cyan)', 'var(--green)', 'var(--yellow)', 'var(--mint)', 'var(--pink-soft)'];

function match(a) {
  let r, p; const b = a.budget, hi = b === 'b3' || b === 'b4';
  if (a.kind === 'designer' || a.need === 'learn') { if (a.kind === 'designer' && hi) { r = C.mentor; p = ['the mentorship', "the designer's playbook"]; } else { r = C.goods; p = ["the designer's playbook", 'pretty girls love fonts 2.0']; } }
  else if (a.need === 'content') { r = C.clique; p = b === 'b1' ? ['the new friend'] : b === 'b2' ? ['the bestie', 'the new friend'] : b === 'b3' ? ['the ride or die', 'the bestie'] : ['the day one', 'the ride or die']; }
  else if (a.stage === 'restart' && b === 'b4') { r = C.trip; p = ["the girls' trip", 'first class']; }
  else if (a.need === 'whole') {
    if (b === 'b1') { r = C.calls; p = ['discovery call', 'consultation call']; }
    else if (b === 'b2') { r = C.packages; p = a.stage === 'outgrew' ? ['beauty bae', 'revamp bae'] : ['beauty bae']; }
    else { r = C.packages; const m = a.kind === 'hair' ? 'hair bae' : a.kind === 'lash' ? 'lash bae' : a.kind === 'products' ? 'branded bae' : 'beauty bae'; p = a.stage === 'outgrew' ? ['revamp bae', m] : [m, 'branded bae']; if (p[0] === p[1]) p = [p[0]]; }
  }
  else if (a.need === 'logo') { r = C.logo; p = hi ? ['logo suite + brand guidelines', 'logo suite'] : ['logo suite']; }
  else if (a.need === 'website') { if (b === 'b1') { r = C.calls; p = ['consultation call']; } else { r = C.web; p = a.site === 'none' ? ['shopify new build'] : ['shopify revamp', 'shopify new build']; if (a.kind === 'services') p = p.concat(['acuity revamp']).slice(0, 2); } }
  else if (a.need === 'pieces') { r = C.pieces; p = a.kind === 'lash' ? ['lash tray', 'business card'] : a.kind === 'hair' ? ['hang tag', 'product label'] : a.kind === 'products' ? ['product label', 'mailer box'] : ['business card', 'aftercare card']; }
  else { r = C.calls; p = ['discovery call']; }
  return { title: r[0], href: r[1], why: r[2], picks: p };
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function mountQuiz(el, { onDone, skipIntro } = {}) {
  const st = { step: 0, name: '', a: {} };
  const confetti = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 50; i++) {
      const c = document.createElement('span'); c.className = 'qz-cf';
      c.style.cssText = `left:${Math.random() * 100}%;background:${COLORS[i % 5]};animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .5}s`;
      el.appendChild(c); setTimeout(() => c.remove(), 5000);
    }
  };
  const render = () => {
    const s = st.step, nm = esc(st.name.trim() || 'bestie');
    let h = '';
    if (s === 0) {
      h = skipIntro ? `<div class="qz-card qz-in"><h2 class="qz-q">first things first.</h2>` : `<div class="qz-card qz-in"><span class="qz-tag">how well do we really know each other?</span>
        <h2 class="qz-h">the bff test</h2>
        <p class="qz-sub">6 questions, 1 minute tops, no wrong answers. tell me about your brand and i'll match you with where to start.</p>`;
      h += `
        <label class="qz-name"><span>what should i call you?</span><input type="text" maxlength="30" placeholder="your first name" value="${esc(st.name)}" autocomplete="given-name" /></label>
        <button class="btn btn-pink qz-go" type="button">let's go →</button></div>`;
    } else if (s <= QS.length) {
      const q = QS[s - 1];
      h = `<div class="qz-card qz-in"><div class="qz-top"><span class="qz-n">${s} / ${QS.length}</span><div class="qz-bar"><i style="width:${(s - 1) / QS.length * 100}%"></i></div>${s > 1 ? '<button class="qz-back" type="button">← back</button>' : ''}</div>
        <h2 class="qz-q">${s === 1 ? `ok ${nm}, ` : ''}${esc(q.t)}</h2>
        <div class="qz-opts">${q.o.map(([v, l], i) => `<button type="button" class="qz-opt${st.a[q.id] === v ? ' sel' : ''}" data-v="${v}" style="--c:${COLORS[i % COLORS.length]}"><span>${String.fromCharCode(97 + i)}</span>${esc(l)}</button>`).join('')}</div></div>`;
    } else {
      const m = match(st.a), f = F[st.a.friend] || F.main;
      h = `<div class="qz-card qz-res qz-in" style="--fc:${f[0]}"><span class="qz-tag">your bff match</span>
        <p class="qz-hey">${nm}, your match is</p><h2 class="qz-h">${esc(m.title)}</h2>
        <p class="qz-line">${esc(f[1])}</p><p class="qz-why">${esc(m.why)}</p>
        <div class="qz-picks"><small>start with</small>${m.picks.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
        <div class="qz-ctas"><a class="btn btn-pink" href="${m.href}">${m.href === '/book-a-call' ? 'book a call' : 'see ' + esc(m.title)} →</a><button class="btn btn-cyan qz-redo" type="button">retake it</button></div></div>`;
    }
    el.innerHTML = h;
    if (s === 0) {
      const inp = el.querySelector('input');
      const go = () => { st.name = inp.value; st.step = 1; render(); };
      el.querySelector('.qz-go').onclick = go;
      inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
    } else if (s <= QS.length) {
      el.querySelectorAll('.qz-opt').forEach((b) => b.onclick = () => { st.a[QS[s - 1].id] = b.dataset.v; b.classList.add('sel'); setTimeout(() => { st.step++; render(); }, 220); });
      const back = el.querySelector('.qz-back'); if (back) back.onclick = () => { st.step--; render(); };
    } else {
      confetti(); onDone && onDone(match(st.a));
      el.querySelector('.qz-redo').onclick = () => { st.step = 0; st.a = {}; render(); };
    }
    const first = el.querySelector('input, .qz-opt, .qz-ctas a'); if (first && el.dataset.focus) first.focus({ preventScroll: true });
  };
  render();
}
