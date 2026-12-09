// klaviyo list signups (forms marked data-signup data-list="LIST_ID")
export function initSignups(root = document) {
  root.querySelectorAll('[data-signup]').forEach((f) => {
    if (f.dataset.bound) return; f.dataset.bound = '1';
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const em = f.querySelector('[name=email]'), fn = f.querySelector('[name=first_name]'), m = f.querySelector('.kl-msg') || f.appendChild(Object.assign(document.createElement('p'), { className: 'kl-msg' })), b = f.querySelector('button');
      const v = (em.value || '').trim(); m.textContent = '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { m.textContent = 'that email looks a lil off. try again?'; em.focus(); return; }
      const attrs = { email: v }; if (fn && fn.value.trim()) attrs.first_name = fn.value.trim();
      const o = b.textContent; b.disabled = true; b.textContent = 'one sec...';
      try {
        const r = await fetch('https://a.klaviyo.com/client/subscriptions/?company_id=RTQgyV', { method: 'POST', headers: { 'Content-Type': 'application/vnd.api+json', revision: '2024-10-15' },
          body: JSON.stringify({ data: { type: 'subscription', attributes: { custom_source: f.dataset.source, profile: { data: { type: 'profile', attributes: attrs } } }, relationships: { list: { data: { type: 'list', id: f.dataset.list } } } } }) });
        if (!r.ok) throw 0;
        f.dispatchEvent(new CustomEvent('signup:done', { bubbles: true }));
        f.innerHTML = `<p class="px kl-done">${f.dataset.done || "you're in! check your inbox ✿"}</p>`;
      } catch { b.disabled = false; b.textContent = o; m.textContent = 'something glitched. try again or email info@brandedbyblair.com'; }
    });
  });
}
