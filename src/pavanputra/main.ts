// Pavanputra launch page: sends the sign-up form without leaving the page, and floats a few slow embers over the sky.
const $ = <T extends HTMLElement>(s: string): T => document.querySelector<T>(s)!;
const form = $<HTMLFormElement>('#signup'), done = $('#done'), error = $('.error'), send = form.querySelector('button')!;
const PAGE = 'https://beingapoorv.netlify.app/pavanputra/', KEY = 'pavanputra-signed-up';

const remember = (v: string | null): void => { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch { /* private mode */ } };
const remembered = (): boolean => { try { return localStorage.getItem(KEY) !== null; } catch { return false; } };
const show = (joined: boolean): void => { form.hidden = joined; done.hidden = !joined; };
const say = (text: string): void => { error.textContent = text; error.hidden = !text; };

// Links can carry ?from=instagram or ?from=youtube, so the list shows which post brought people in
const from = new URLSearchParams(location.search).get('from');
if (from) form.querySelector<HTMLInputElement>('[name=source]')!.value = from.replace(/[^\w-]/g, '').slice(0, 30);
if (remembered()) show(true);

const post = (url: string, body: string, signal?: AbortSignal): Promise<Response> => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body, signal });

// Sign-ups go to the Google Sheet whose script address is in the form's data-sheet. If that is empty or doesn't answer, Netlify saves them instead.
const toSheet = async (body: string): Promise<boolean> => {
  const url = form.dataset.sheet;
  if (!url) return false;
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
  try { const r = await post(url, body, stop.signal); return r.ok && ((await r.json()) as { ok?: boolean }).ok === true; } catch { return false; } finally { clearTimeout(timer); }
};

form.noValidate = true;
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  say('');
  const email = form.querySelector<HTMLInputElement>('#email')!, device = form.querySelector<HTMLInputElement>('[name=device]')!;
  email.value = email.value.trim();
  if (!device.validity.valid) { say('Choose Android or iPhone first.'); device.focus(); return; }
  if (!email.value || !email.validity.valid) { say('Please check your email address.'); email.focus(); return; }
  send.disabled = true; send.textContent = 'Sending…';
  try {
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
    if (!(await toSheet(body))) {
      const r = await post('/', body);
      if (!r.ok) throw new Error(String(r.status));
    }
    remember('1'); form.reset(); show(true); done.focus();
  } catch {
    say('That didn’t go through. Check your internet and try again.');
  } finally {
    send.disabled = false; send.textContent = 'Tell me on launch day';
  }
});

$('#again').addEventListener('click', () => { remember(null); show(false); form.querySelector<HTMLInputElement>('#email')!.focus(); });
$('#share').addEventListener('click', async () => {
  const b = $('#share');
  try {
    if (navigator.share) await navigator.share({ title: 'Pavanputra: The Hanuman Game', text: 'A Hanuman game is coming soon. Get the link on launch day:', url: PAGE });
    else { await navigator.clipboard.writeText(PAGE); b.textContent = 'Link copied'; setTimeout(() => { b.textContent = 'Tell a friend'; }, 2500); }
  } catch { /* the share sheet was closed */ }
});

const trailer = $<HTMLAnchorElement>('#trailer');
if (trailer.dataset.url) { trailer.href = trailer.dataset.url; trailer.hidden = false; }

// Embers: few, slow and soft, so nothing flickers
const cv = $<HTMLCanvasElement>('.embers'), cx = cv.getContext('2d')!;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const P = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 1.8, v: 0.008 + Math.random() * 0.014, s: Math.random() * 6.3 }));
  let w = 0, h = 0, last = 0;
  const fit = (): void => { const k = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * k; cv.height = h * k; cx.setTransform(k, 0, 0, k, 0, 0); };
  const tick = (now: number): void => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; cx.clearRect(0, 0, w, h); cx.globalCompositeOperation = 'lighter';
    for (const p of P) {
      p.y -= p.v * dt; if (p.y < -0.03) { p.y = 0.95; p.x = Math.random(); }
      const x = (p.x + Math.sin(now / 5200 + p.s) * 0.012) * w, y = p.y * h, a = Math.min(1, p.y * 4, (0.95 - p.y) * 5) * 0.75, g = cx.createRadialGradient(x, y, 0, x, y, p.r * 4);
      g.addColorStop(0, `rgba(255,240,200,${a})`); g.addColorStop(0.3, `rgba(255,190,90,${a * 0.45})`); g.addColorStop(1, 'rgba(255,150,50,0)'); cx.fillStyle = g; cx.fillRect(x - p.r * 4, y - p.r * 4, p.r * 8, p.r * 8);
    }
    requestAnimationFrame(tick);
  };
  addEventListener('resize', fit); fit(); requestAnimationFrame((n) => { last = n; tick(n); });
}
