{
/* ── 규칙: 여기만 고치면 통과 기준과 문항 수가 바뀝니다 ── */
const COUNT = 10;               // 단계별 문항 수
const PASS = [70, 60, 50];      // 1차, 2차, 3차 이후 통과 기준(%)
const STAGE = [
  {n:'단어', d:'낱말의 뜻과 철자를 고릅니다.', ask:'알맞은 답을 고르세요.'},
  {n:'문장 배열하기', d:'낱말을 순서대로 놓아 문장을 만듭니다.', ask:'우리말에 맞게 낱말을 순서대로 누르세요.'},
  {n:'문장 뜻 맞히기', d:'영어 문장의 뜻을 고릅니다.', ask:'문장의 뜻을 고르세요.'},
  {n:'문장 쓰기', d:'우리말을 보고 영어 문장을 직접 씁니다.', ask:'우리말에 맞는 영어 문장을 쓰세요.'}];
const KEEP = /^(ABC|Hanok|Tuho|yakgwa|Hana|Amy|Uju|Mimi|Didi)$/;  // 쓰기에서 미리 보여 주는 고유한 이름
const SHOWN = /["\d]/;
const NAME = 8;                 // 닉네임 길이(바이트): 영문·숫자 1, 한글 2
const LAST = UNITS.length * 4;

/* ── 도구 ── */
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T = s => esc(s.replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”'));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const need = att => PASS[Math.min(att, PASS.length) - 1];
const needN = att => Math.ceil(COUNT * need(att) / 100);
const bytes = t => [...t].reduce((n, c) => n + (c < '\x80' ? 1 : 2), 0);
const range = n => [...Array(n).keys()];

/* ── 저장: 이 기기의 브라우저에만 남습니다 ── */
const KEY = 'eng6-islands-v1';
let db = {people:[]};
try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.people)) db = d; } catch {}
const tab = {get:() => { try { return sessionStorage.getItem(KEY); } catch { return null; } }, set:id => { try { id ? sessionStorage.setItem(KEY, id) : sessionStorage.removeItem(KEY); } catch {} }};
const teacher = {id:'t', name:'교사용 미리 보기', pos:LAST, stars:{}, att:1};
const isT = () => location.hash === '#teacher';
let me = null, view = {s:'start'};
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
const save = () => { if (me !== teacher) store(); };
/* 이어하기 코드(5자리, 예: K4827): 닉네임과 학생 고유 번호로 정해져 진도가 나가도 바뀌지 않습니다. 이 기기에 저장된 기록을 찾는 데만 씁니다.
   같은 닉네임이라도 고유 번호가 다르면 코드가 다릅니다. 헷갈리는 I, O는 쓰지 않습니다. */
const AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const pin = p => { let h = 7; for (const c of plain(p.name)) h = (h * 131 + c.codePointAt(0)) % 1000003; const n = (h * 7919 + p.no * 104729) % 240000; return AZ[n / 10000 | 0] + String(n % 10000).padStart(4, '0'); };
const byPin = (name, t) => { const c = t.toUpperCase().replace(/[\s-]/g, ''); if (c.length !== 5) return; const k = c[0] + c.slice(1).replace(/O/g, '0').replace(/[IL]/g, '1');
  return db.people.find(p => plain(p.name) === plain(name) && pin(p) === k); };
/* 다른 기기로 옮기는 코드: 통과한 단계 수, 단계별 별(1~3개), 학생 고유 번호를 담습니다. 검사 값에 닉네임을 섞어 닉네임이 다르면 열리지 않습니다.
   헷갈리는 0, 1, I, L, O는 쓰지 않습니다. */
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', B = BigInt(ABC.length), CK = 967n, IDS = 961;
const plain = n => n.normalize('NFC').replace(/\s/g, '').toLowerCase();
const check = (v, name) => { let h = 7n; for (const c of plain(name)) h = (h * 131n + BigInt(c.codePointAt(0))) % 1000003n; return (v * 7919n + h) % CK; };
const mkCode = p => { let v = 0n; for (let g = p.pos - 1; g >= 0; g--) v = v * 3n + BigInt((p.stars[g] || 1) - 1); v = (v * BigInt(LAST + 1) + BigInt(p.pos)) * BigInt(IDS) + BigInt(p.no);
  let n = v * CK + check(v, p.name), c = ''; while (n) { c = ABC[Number(n % B)] + c; n /= B; } return c.padStart(6, ABC[0]).match(/.{1,4}/g).join('-'); };
const readCode = (name, t) => { const c = t.toUpperCase().replace(/[\s-]/g, ''); if (c.length < 6 || ![...c].every(x => ABC.includes(x))) return null;
  let n = 0n; for (const x of c) n = n * B + BigInt(ABC.indexOf(x)); let v = n / CK; if (n % CK !== check(v, name)) return null;
  const no = Number(v % BigInt(IDS)); v /= BigInt(IDS); const pos = Number(v % BigInt(LAST + 1)); v /= BigInt(LAST + 1);
  const o = {no, pos, stars:{}}; for (let g = 0; g < pos; g++) { o.stars[g] = Number(v % 3n) + 1; v /= 3n; } return v === 0n ? o : null; };
const newNo = () => { let n; do n = Math.random() * IDS | 0; while (db.people.some(p => p.no === n) && db.people.length < IDS); return n; };
if (db.people.filter(p => !Number.isInteger(p.no)).map(p => p.no = newNo()).length) store();

try { localStorage.removeItem('eng6-outbox-v1'); } catch {}   // 예전 판이 보내려고 쌓아 둔 결과를 지웁니다.

/* ── 발음 듣기 ── */
const synth = window.speechSynthesis;
const say = t => { if (!synth) return; synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .85;
  const v = synth.getVoices().find(v => /^en[-_]US/.test(v.lang)) || synth.getVoices().find(v => /^en/.test(v.lang)); if (v) u.voice = v; synth.speak(u); };
const ear = t => synth ? `<button class="say" data-say="${esc(t)}" aria-label="발음 듣기">${EAR}</button>` : '';

/* ── 채점: 낱말과 순서만 봅니다. 대소문자, 문장 부호, 여러 번 띄어 쓴 것은 넘어갑니다 ── */
const NUM = {'10':'ten','4':'four','11':'eleven'};
const ORD = {'1st':'first','2nd':'second','3rd':'third','4th':'fourth','5th':'fifth','6th':'sixth','7th':'seventh','10th':'tenth','21st':'twenty first','22nd':'twenty second','23rd':'twenty third'};
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[\u200b-\u200d\ufeff]/g, '')
  .replace(/[’‘`´′ʼ]/g, "'").replace(/\s*'\s*(t|s|m|re|ll|ve)(?![\w'])/g, "'$1")   // I ' m → I'm
  .replace(/(\d)\s+(st|nd|rd|th)\b/g, '$1$2').replace(/(^|[^a-z0-9])'+|'+(?![a-z0-9])/g, '$1 ')   // 낱말을 감싼 작은따옴표
  .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not').replace(/\blet's\b/g, 'let us')
  .replace(/'m\b/g, ' am').replace(/'ll\b/g, ' will').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'s\b/g, ' is')
  .replace(/[^\p{L}\p{N}']+/gu, ' ').trim().split(' ').filter(Boolean).flatMap(w => (NUM[w] || ORD[w] || w).split(' '));
/* 정답을 낱말별로 나눕니다. opt는 화면에 이미 나온 낱말이라 써도 되고 빼도 됩니다. 날짜는 7th 대신 7도 맞습니다. */
const word = (w, opt) => { const d = w.match(/^(\d+)(st|nd|rd|th)\W*$/); return {w, opt, alt:[norm(w), ...(d ? [norm(d[1])] : [])]}; };
const given = w => KEEP.test(w.replace(/[.,!?"]/g, '')) || SHOWN.test(w);
const sentence = en => en.split(' ').map(w => word(w, given(w)));
const hit = (a, G, j) => { const t = a.alt.find(t => t.every((x, k) => x === G[j + k])); return t ? t.length : 0; };
/* 정답과 학생 답을 맞추어 봅니다. ok는 정답 여부, miss는 학생이 놓친 낱말의 위치입니다. */
const grade = (A, text) => { const G = norm(text), memo = {};
  const go = (i, j) => { const key = i + ',' + j; if (memo[key]) return memo[key]; let r;
    if (i === A.length) r = {bad:G.length - j, miss:[]};
    else { const n = hit(A[i], G, j), skip = go(i + 1, j); r = A[i].opt ? skip : {bad:skip.bad + 1, miss:[i, ...skip.miss]};
      if (n) { const x = go(i + 1, j + n); if (x.bad <= r.bad) r = x; }
      if (j < G.length) { const x = go(i, j + 1); if (x.bad + 1 < r.bad) r = {bad:x.bad + 1, miss:x.miss}; } }
    return memo[key] = r; };
  const r = go(0, 0); return {ok:G.length > 0 && r.bad === 0, miss:r.miss}; };
const diff = (en, text) => { const m = grade(sentence(en), text).miss; return en.split(' ').map((w, i) => m.includes(i) ? `<mark>${T(w)}</mark>` : T(w)).join(' '); };
/* 맞았지만 글자, 띄어쓰기, 문장 부호가 다른지. 제시된 낱말을 뺀 것은 다른 것으로 보지 않습니다. */
const tidyUp = (en, text) => { const f = s => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').trim(), t = f(text); return t !== en && t !== en.split(' ').filter(w => !given(w)).join(' '); };

/* ── 문제 만들기 ── */
const pool = g => g % 4 ? UNITS[g >> 2].sents : UNITS[g >> 2].words;
const alike = (a, b) => { const y = norm(b); return norm(a).filter(w => y.includes(w)).length; };
const mix = n => { let r; do r = shuffle(range(n)); while (n > 1 && r.every((x, i) => x === i)); return r; };
function question(g, k, n) {
  const P = pool(g), it = P[k], others = range(P.length).filter(i => i !== k), s = g % 4;
  if (s === 0) return {k, dir:n % 2, opts:shuffle([k, ...shuffle(others).slice(0, 3)])};
  if (s === 1) return {k, order:mix(it.en.split(' ').length), picks:[]};
  if (s === 2) return {k, opts:shuffle([k, ...shuffle(shuffle(others).sort((a, b) => alike(P[b].en, it.en) - alike(P[a].en, it.en)).slice(0, 5)).slice(0, 3)])};
  return {k, text:''};
}
function newRun(g) {
  const all = range(pool(g).length), first = g === me.pos ? (me.miss || []) : [];
  const ks = shuffle([...first, ...shuffle(all.filter(k => !first.includes(k)))].slice(0, COUNT));
  return {g, i:0, res:[], done:false, att:g === me.pos ? me.att : 1, qs:ks.map((k, n) => question(g, k, n))};
}

/* ── 화면 ── */
let lastS = '';
function go(s, o = {}) { view = {s, ...o}; draw(); }
function draw() {
  const key = view.s + (view.m ?? '') + (view.u ?? '') + (me?.run?.i ?? '') + (me?.rv ? me.rv.i + me.rv.step : '');
  app.innerHTML = SCREEN[view.s]();
  if (view.s === 'map') layMap();
  if (key !== lastS) { scrollTo(0, 0); lastS = key; }
  const f = app.querySelector('[data-focus]'); if (f) f.focus({preventScroll:true});
  /* 작은 화면에서 해설과 ‘다음’ 단추가 가려지지 않게 합니다. */
  if (view.s === 'quiz' && me.run.done || view.s === 'review' && rvw()?.msg) { const e = [...app.querySelectorAll('.fb, .act')].pop(); const b = e.getBoundingClientRect().bottom - innerHeight + 14; if (b > 0) scrollBy({top:b}); }
}
const back = (act, t) => `<button class="sub" data-a="${act}">${t}</button>`;
const codeBox = move => `<div class="mine"><p>내 이어하기 코드 <b class="code">${pin(me)}</b> 이 기기에서 닉네임과 함께 입력하면 이어집니다.</p>${move ? `<details><summary>다른 기기로 옮기기</summary><p>다른 기기의 이어하기에서 닉네임과 아래의 긴 코드를 입력하세요.<br>긴 코드는 진도가 나갈 때마다 바뀌므로 옮기기 직전에 확인하세요.</p><p><b class="long">${mkCode(me)}</b></p></details>` : ''}</div>`;
const nStars = p => Object.values(p.stars).reduce((a, b) => a + b, 0);
const where = pos => pos >= LAST ? '12단원까지 모두 통과' : `${(pos >> 2) + 1}단원 ${STAGE[pos % 4].n}`;

const SCREEN = {
start: () => `<header class="hero">${HERO}<h1><span>English Island</span> <span>for 6th Grade</span></h1></header><main class="wrap">${!view.m ? `<div class="doors"><button class="go" data-a="open" data-v="new">새로 시작하기</button><button class="go alt" data-a="open" data-v="resume">이어하기</button></div>`
: view.m === 'new' ? `<section class="panel"><h2>새로 시작하기</h2>
<form data-f="new"><label for="nw" style="margin-top:14px">닉네임(닉네임은 한글 4글자, 영문이나 숫자 8글자까지 쓸 수 있습니다.)</label><input id="nw" autocomplete="off" required data-focus>${view.err ? `<p class="fb no" role="alert">${view.err}</p>` : ''}<div class="row end act"><button type="button" class="sub" data-a="start">뒤로</button><button class="go">${view.dup ? '그래도 새로 시작하기' : '출발하기'}</button></div></form></section>`
: `<section class="panel"><h2>이어하기</h2><p style="margin:4px 0 14px">닉네임과 이어하기 코드(예: K4827)가 모두 맞아야 내 기록이 열립니다.</p>
<form data-f="resume"><div class="two"><div><label for="nm">닉네임</label><input id="nm" maxlength="12" autocomplete="off" required data-focus></div><div><label for="cd">이어하기 코드</label><input id="cd" maxlength="34" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" required></div></div>${view.err ? `<p class="fb no" role="alert">${view.err}</p>` : ''}<div class="row end act"><button type="button" class="sub" data-a="start">뒤로</button><button class="go">이어하기</button></div></form></section>`}</main>`,

students: () => `<main class="wrap"><div class="row" style="margin-bottom:14px">${back('map', '지도로')}</div><section class="panel"><h1 style="font-size:30px">이 기기의 학생 기록</h1><p style="margin:6px 0 14px">코드를 잊은 학생에게 알려 주세요. 다른 기기의 기록은 보이지 않습니다.</p>
${db.people.length ? `<div class="people">${db.people.map(p => `<div class="person"><div class="pick"><b>${esc(p.name)}</b>${where(p.pos)}<br>이어하기 코드 <b class="code">${pin(p)}</b><br>다른 기기로 옮기는 코드 <span class="long">${mkCode(p)}</span></div><button class="del" data-a="del" data-v="${p.id}">${view.del === p.id ? '정말 삭제' : '삭제'}</button></div>`).join('')}</div>` : '<p>아직 기록이 없습니다.</p>'}</section></main>`,

map: () => `<header class="top"><h1>${esc(me.name)}의 탐험 지도</h1><div class="row"><span>${where(me.pos)} · 별 ${nStars(me)} / ${LAST * 3}</span>${me.pos >= LAST && me !== teacher ? back('cert', '완주 증서') : ''}${me === teacher ? back('students', '학생 기록') : ''}${back('start', '처음 화면')}</div></header>${me === teacher ? '' : codeBox(true)}
<main style="flex:1;padding-bottom:30px"><div class="map"></div></main>`,

unit: () => { const u = view.u, U = UNITS[u]; return `<main class="wrap"><div class="row" style="justify-content:space-between;margin-bottom:14px">${back('map', '지도로')}${back('study', '낱말과 문장 미리 보기')}</div><section class="panel"><div class="uhead"><div><p>${u + 1}단원</p><h1>${T(U.t)}</h1><p>${U.k}</p></div>${isle(u)}</div><ol class="steps">${STAGE.map((S, s) => { const g = u * 4 + s, on = g === me.pos, ok = g < me.pos;
  const st = me.stars[g], info = ok ? (st ? stars(st) : '통과했습니다.') : on ? (`${me.att}차 도전 · ${COUNT}문제 중 ${needN(me.att)}문제 이상 맞히면 통과`) : '앞 단계를 통과하면 열립니다.';
  const run = me.run && me.run.g === g && me.run.res.length;
  return `<li class="${on ? 'now' : ok ? '' : 'off'}"><span class="no">${s + 1}</span><div><h2>${S.n}</h2><p>${S.d}</p><p>${info}</p></div>${on && me.rv ? `<div class="pair"><button class="go" data-a="review">복습하기</button><button class="go" data-a="play" data-v="${g}">바로 재도전</button></div>` : on || ok ? `<button class="go" data-a="play" data-v="${g}">${run ? '이어하기' : on ? '도전하기' : '다시 하기'}</button>` : '<span></span>'}</li>`; }).join('')}</ol></section></main>`; },

study: () => { const U = UNITS[view.u]; return `<main class="wrap"><div class="row" style="margin-bottom:14px">${back('unit', '단원으로')}</div><section class="panel"><h1 style="font-size:30px">${view.u + 1}단원 미리 보기</h1>
<h2 style="margin-top:18px">꼭 알아 둘 점</h2><ul style="margin:8px 0 22px;padding-left:22px">${U.tips.map(t => `<li>${T(t)}</li>`).join('')}</ul>
<h2>주요 낱말</h2><ul class="list">${U.words.map(w => `<li><span><b>${T(w.en)}</b><br>${w.ko}</span>${ear(w.en)}</li>`).join('')}</ul>
<h2>주요 문장</h2><ul class="list">${U.sents.map(w => `<li><span><b>${T(w.en)}</b><br>${T(w.ko)}</span>${ear(w.en)}</li>`).join('')}</ul></section></main>`; },

quiz: () => { const r = me.run, g = r.g, s = g % 4, q = r.qs[r.i], P = pool(g), it = P[q.k], ok = r.res.filter(Boolean).length, n = needN(r.att), last = r.res[r.i];
  const x = i => 4 + 92 * i / COUNT;
  let body = '';
  if (s === 0 || s === 2) { const enAsk = s === 2 || !q.dir;
    body = `<p class="ask">${T(enAsk ? it.en : it.ko)} ${enAsk ? ear(it.en) : ''}</p><div class="opts">${q.opts.map((o, i) => `<button class="opt ${r.done ? (o === q.k ? 'good' : o === q.ans ? 'bad' : '') : ''}" data-a="choose" data-v="${o}" ${r.done ? 'disabled' : ''}><b>${i + 1}</b><span>${T(enAsk ? P[o].ko : P[o].en)}</span></button>`).join('')}</div>`; }
  if (s === 1) { const W = it.en.split(' ');
    body = `<p class="ask">${T(it.ko)}</p><div class="line" aria-label="내가 만든 문장">${q.picks.map((w, i) => `<button class="tile" data-a="unpick" data-v="${i}" ${r.done ? 'disabled' : ''}>${T(W[w])}</button>`).join('') || '아래 낱말을 차례로 누르세요. 놓은 낱말을 다시 누르면 돌아갑니다.'}</div><div class="tiles">${q.order.map(w => `<button class="tile ${q.picks.includes(w) ? 'used' : ''}" data-a="tile" data-v="${w}">${T(W[w])}</button>`).join('')}</div>${r.done ? '' : `<div class="row end act"><button class="go" data-a="check" ${q.picks.length < W.length ? 'disabled' : ''}>확인</button></div>`}`; }
  if (s === 3) body = `<p class="ask">${T(it.ko)}</p><div class="slots" aria-label="낱말 ${it.en.split(' ').length}개">${it.en.split(' ').map(w => { const b = w.replace(/[.,!?"]/g, ''); return given(w) ? `<small>${T(w)}</small>` : `<span style="width:${Math.max(1.2, b.length * .68)}em"></span>`; }).join('')}</div>${it.en.split(' ').some(given) ? '<p class="opt-note">이미 나온 낱말은 써도 되고 빼도 됩니다.</p>' : ''}
    <form data-f="write"><label for="wr">영어 문장</label><input id="wr" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(q.text)}" ${r.done ? 'disabled' : 'data-focus'}>${r.done ? '' : '<div class="row end act"><button class="go">확인</button></div>'}</form>`;
  const tidy = s === 3 && last && tidyUp(it.en, q.text);
  const fb = r.done ? `<div class="fb ${last ? '' : 'no'}" role="status"><h3>${last ? '맞았습니다.' : '아쉽습니다. 정답을 확인하세요.'}</h3><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><p class="en">${s === 3 && !last ? diff(it.en, q.text) : T(it.en)}</p><p>${T(it.ko)}</p>${s === 3 && !last ? `<p>${grade(sentence(it.en), q.text).miss.length ? '빨간 글씨는 빠뜨렸거나 다르게 쓴 낱말입니다.' : '이 문장에 없는 낱말이 들어 있습니다.'}</p>` : ''}${tidy ? '<p>대문자, 띄어쓰기, 줄임말, 문장 부호가 이 문장과 같은지 살펴보세요.</p>' : ''}</div>${ear(it.en)}</div></div><div class="row end act"><button class="go" data-a="next" data-focus>${r.i + 1 < COUNT ? '다음 문제' : '결과 보기'}</button></div>` : '';
  return `<main class="wrap ${s === 3 ? 'write' : ''}"><div class="row" style="justify-content:space-between">${back('unit', '그만하기')}<span class="hd" style="font-size:20px">${(g >> 2) + 1}단원 · ${STAGE[s].n}</span></div>
<div class="bar" aria-hidden="true">${range(COUNT).map(i => `<i class="${i < r.res.length ? (r.res[i] ? 'o' : 'x') : ''}" style="left:${x(i + 1)}%"></i>`).join('')}<div style="position:absolute;bottom:22px;left:${x(r.res.length)}%;margin-left:-31px;width:62px">${boat().replace('class="boat"', 'width="62" height="58"')}</div></div>
<div class="stat"><span>${r.i + 1} / ${COUNT}번</span><span>맞힌 문제 ${ok}개 · ${ok >= n ? '통과 기준을 넘었습니다' : `통과까지 ${n - ok}개`}</span></div>
<section class="panel"><p>${STAGE[s].ask}</p>${body}${fb}</section></main>`; },

result: () => { const o = view.o, u = o.g >> 2, s = o.g % 4, P = pool(o.g), pct = Math.round(o.ok / COUNT * 100), end = s === 3;
  const title = o.pass ? (o.old ? '다시 통과했습니다' : end ? `${u + 1}단원을 마쳤습니다` : `${STAGE[s].n} 통과`) : '조금 더 연습하면 됩니다';
  const nx = o.pass ? (o.old ? '' : o.g + 1 >= LAST ? '12개 섬을 모두 탐험했습니다.' : end ? `${u + 2}단원 섬이 열렸습니다.` : `다음 단계는 ${STAGE[s + 1].n}입니다.`) : o.old ? '이미 통과한 단계이므로 진도에는 영향이 없습니다.' : `틀린 문제를 힌트와 함께 복습하거나 바로 재도전할 수 있습니다. ${o.att + 1}차 도전에서는 ${needN(o.att + 1)}문제(${need(o.att + 1)}%) 이상 맞히면 통과합니다.`;
  const btn = o.pass ? (o.old ? `<button class="go" data-a="unit" data-focus>단원으로</button>` : o.g + 1 >= LAST ? `<button class="go" data-a="cert" data-focus>완주 증서 보기</button>` : end ? `<button class="go" data-a="map" data-focus>다음 섬으로</button>` : `<button class="go" data-a="play" data-v="${o.g + 1}" data-focus>다음 단계로</button>`) : `<button class="go" data-a="review" data-focus>복습하기</button><button class="go alt" data-a="play" data-v="${o.g}">바로 재도전</button>`;
  return `<main class="wrap"><section class="panel res"><p>${u + 1}단원 · ${STAGE[s].n} · ${o.old ? '다시 하기' : o.att + '차 도전'}</p><h1>${title}</h1>${o.pass ? stars(o.st) : ''}<p class="big">${o.ok} / ${COUNT}</p>
<div class="meter" role="img" aria-label="정답률 ${pct}%, 통과 기준 ${o.need}%"><i style="width:${pct}%"></i><u style="left:${o.need}%"></u><span style="left:${o.need}%">통과 기준 ${o.need}%</span></div>
${nx ? `<p class="next">${nx}</p>` : ''}${o.pass && me !== teacher ? codeBox() : ''}${o.miss.length ? `<h2 style="text-align:left">틀린 문제</h2><ul class="list" style="text-align:left">${o.miss.map(k => `<li><span><b>${T(P[k].en)}</b><br>${T(P[k].ko)}</span>${ear(P[k].en)}</li>`).join('')}</ul>` : ''}
<div class="row mid">${o.pass ? back('unit', '단원 보기') : ''}${btn}</div></section></main>`; },

review: () => { const v = me.rv || me.rx, g = v.g, s = g % 4, it = pool(g)[v.items[v.i]], tip = s ? UNITS[g >> 2].tips[it.tip] : '';
  const head = `<div class="row" style="justify-content:space-between;margin-bottom:14px">${back('unit', '나중에 하기')}<span class="hd" style="font-size:20px">복습 ${v.i + 1} / ${v.items.length} · ${STAGE[s].n}</span></div>`;
  const chunks = hide => `<div class="chunks">${it.ch.map(c => `<div class="${c.key ? 'k' : ''}"><b>${hide ? '···' : T(c.en)}</b>${T(c.ko)}</div>`).join('')}</div>`;
  let h = '';
  if (v.step === 'card') {
    h = s === 0 ? `<p>낱말과 예시를 소리 내어 읽으세요.</p><p class="ask"><span class="key">${T(it.en)}</span> ${ear(it.en)}</p><p style="font-size:21px">${it.ko}</p><div class="hint"><h3>이렇게 씁니다</h3><p style="font-size:20px"><b>${markIn(it.ex, it.en)}</b> ${ear(it.ex)}</p><p>${it.exko}</p></div>`
      : `<p>${['', '영어는 이 순서로 말합니다. 묶음마다 끊어 읽으세요.', '묶음마다 뜻을 붙이며 앞에서부터 읽으세요.', '노란 묶음이 이 문장의 핵심입니다. 소리 내어 읽으세요.'][s]}</p><p class="ask">${T(it.en)} ${ear(it.en)}</p><p style="font-size:20px">${T(it.ko)}</p>${chunks(false)}<div class="hint"><h3>힌트</h3><p>${T(tip)}</p></div>`;
    h += `<div class="row end act"><button class="go" data-a="try" data-focus>연습하기</button></div>`;
  } else if (v.step === 'try') {
    const K = s ? it.ch.find(c => c.key) : null;
    if (s === 0 || s === 3) { const ans = target(v), full = s ? it.en : it.ex, show = ans.slice(0, v.hint), at = full.toLowerCase().indexOf(ans.toLowerCase());
      h = `<p>빈칸에 들어갈 말을 쓰세요.</p><p class="fill">${T(full.slice(0, at))}<u>${T(ans).replace(/./g, (c, i) => i < v.hint || c === ' ' || /[’\-]/.test(c) ? c : '_').replace(/ /g, '&nbsp;&nbsp;')}</u>${T(full.slice(at + ans.length))}</p><p>${T(s ? it.ko : it.exko)}</p>
<div class="hint"><h3>힌트</h3><p>${s ? T(tip) : `뜻은 ‘${it.ko}’입니다.`}${show ? ` 앞 글자는 <b>${T(show)}</b>입니다.` : ''}</p></div>
<form data-f="fill"><label for="fi">빈칸에 들어갈 말</label><input id="fi" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-focus><div class="row end act"><button type="button" class="sub" data-a="hint">글자 힌트 더 보기</button><button class="go">확인</button></div></form>`; }
    if (s === 1) h = `<p>묶음을 순서대로 누르세요.</p><p class="ask">${T(it.ko)}</p><div class="line">${range(v.n).map(i => `<span class="tile">${T(it.ch[i].en)}</span>`).join('') || '첫 묶음부터 누르세요.'}</div><div class="tiles">${v.order.map(i => `<button class="tile ${i < v.n ? 'used' : ''}" data-a="chunk" data-v="${i}">${T(it.ch[i].en)}</button>`).join('')}</div>
<div class="hint"><h3>힌트</h3><p>${T(tip)}</p>${v.hint ? `<p>다음에 올 묶음의 뜻은 <b>${T(it.ch[v.n].ko)}</b>입니다.</p>` : ''}</div><div class="row end"><button class="sub" data-a="hint">다음 묶음 힌트 보기</button></div>`;
    if (s === 2) h = `<p>빨간 묶음의 뜻을 고르세요.</p><p class="ask">${it.ch.map(c => c.key ? `<span class="key">${T(c.en)}</span>` : T(c.en)).join(' ')}</p><div class="hint"><h3>힌트</h3><p>${T(tip)}</p>${v.hint ? `<p>나머지 묶음은 ${it.ch.filter(c => !c.key).map(c => `<b>${T(c.en)}</b>(${T(c.ko)})`).join(', ')}입니다.</p>` : ''}</div>
<div class="opts">${v.opts.map((o, i) => `<button class="opt ${v.wrong.includes(o) ? 'bad' : ''}" data-a="mean" data-v="${esc(o)}" ${v.wrong.includes(o) ? 'disabled' : ''}><b>${i + 1}</b>${T(o)}</button>`).join('')}</div><div class="row end act"><button class="sub" data-a="hint">힌트 더 보기</button></div>`;
    if (v.msg) h += `<p class="fb no" role="status">${v.msg}</p>`;
  } else h = `<div class="fb" style="margin:0"><h3>맞았습니다.</h3><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><p class="en">${T(s ? it.en : it.en + ' : ' + it.ko)}</p><p>${T(s ? it.ko : it.ex)}</p></div>${ear(s ? it.en : it.ex)}</div></div><div class="row end act"><button class="go" data-a="rnext" data-focus>${v.i + 1 < v.items.length ? '다음 복습' : me.rv ? '다시 도전하러 가기' : '복습 마치기'}</button></div>`;
  return `<main class="wrap ${v.step === 'try' && (s === 0 || s === 3) ? 'write' : ''}">${head}<section class="panel">${h}</section></main>`; },

cert: () => `<main class="wrap"><section class="panel res"><svg viewBox="0 0 100 94" width="170" aria-hidden="true">${FOX}</svg><h1>영어 섬 완주 증서</h1><p class="big" style="font-size:48px;margin:12px 0">${esc(me.name)}</p><p>6학년 영어 1단원부터 12단원까지 48단계를 모두 통과하였습니다.</p><p style="margin:12px 0 22px">모은 별 ${nStars(me)} / ${LAST * 3}</p><button class="go" data-a="map">지도로</button></section></main>`
};
const markIn = (full, w) => { const i = full.toLowerCase().indexOf(w.toLowerCase()); return T(full.slice(0, i)) + `<span class="key">${T(full.slice(i, i + w.length))}</span>` + T(full.slice(i + w.length)); };
const target = v => { const it = pool(v.g)[v.items[v.i]]; return v.g % 4 ? it.ch.find(c => c.key).en.replace(/[.,!?]+$/, '') : it.en; };
/* 복습 빈칸: 빈칸 앞뒤에 보이는 낱말까지 함께 써도 맞습니다. */
const blanks = v => { const it = pool(v.g)[v.items[v.i]], full = v.g % 4 ? it.en : it.ex, a = target(v), i = full.toLowerCase().indexOf(a.toLowerCase());
  const out = t => t.split(' ').filter(w => norm(w).length).map(w => word(w, true)); return [...out(full.slice(0, i)), ...a.split(' ').map(w => word(w, false)), ...out(full.slice(i + a.length))]; };

/* ── 지도 배치 ── */
function layMap() {
  const m = app.querySelector('.map'); if (!m) return;
  const w = m.clientWidth, c = w > 860 ? 4 : w > 560 ? 3 : 2, h = 206, rows = Math.ceil(12 / c);
  const at = i => { const r = i / c | 0, k = i % c; return [(r % 2 ? c - 1 - k : k) * w / c + w / c / 2, r * h + 12 + (k % 2) * 18]; };
  m.style.height = rows * h + 30 + 'px';
  const pts = range(12).map(at).map(([x, y]) => [x, y + 74]), cur = Math.min(11, me.pos >> 2);
  const wave = range(rows * 3).map(i => `<path d="M${(i * 137 + 40) % w} ${i * 66 + 30}q9-9 18 0t18 0" fill="none" stroke="#d9f6f3" stroke-width="4" stroke-linecap="round"/>`).join('');
  m.innerHTML = `<svg aria-hidden="true">${wave}<polyline points="${pts.join(' ')}" fill="none" stroke="#fffdf6" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 17"/></svg>` + UNITS.map((U, i) => { const [x, y] = at(i), open = i * 4 <= me.pos, n = Math.max(0, Math.min(4, me.pos - i * 4));
    return `<button class="isle ${open ? '' : 'lock'}" style="left:${x}px;top:${y}px" data-a="isle" data-v="${i}">${isle(i)}${i === cur && me !== teacher ? boat() : ''}<span class="hd">${i + 1}단원</span><span>${open ? (n === 4 ? '통과' : `${n} / 4단계`) : '잠김'}</span></button>`; }).join('');
}
let mw = 0; addEventListener('resize', () => { if (view.s === 'map' && innerWidth !== mw) { mw = innerWidth; layMap(); } });
/* 휴대폰 자판이 올라오면 문제를 화면 맨 위로 올려 입력 칸과 함께 보이게 합니다. */
let vh = 0; const lift = () => { const h = window.visualViewport?.height || innerHeight, up = h < vh - 100; vh = h; if (!up) return; const f = document.activeElement; if (innerWidth <= 600 && /^(wr|fi)$/.test(f?.id)) app.querySelector('.ask, .fill').scrollIntoView({block:'start'}); };
vh = window.visualViewport?.height || innerHeight;
(window.visualViewport || window).addEventListener('resize', () => requestAnimationFrame(lift));
let tt; const toast = t => { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); clearTimeout(tt); tt = setTimeout(() => d.remove(), 2600); };

/* ── 진행 ── */
function answer(ok) { const r = me.run; r.res[r.i] = !!ok; r.done = true; save(); draw(); }
function finish() {
  const r = me.run, ok = r.res.filter(Boolean).length, old = r.g < me.pos, nd = need(r.att), pass = ok * 100 >= nd * COUNT;
  const miss = r.qs.filter((q, i) => !r.res[i]).map(q => q.k), st = ok * 100 >= 90 * COUNT ? 3 : ok * 100 >= 70 * COUNT ? 2 : 1;
  const o = {g:r.g, ok, att:r.att, need:nd, pass, old, miss, st};
  if (pass) { me.stars[r.g] = Math.max(st, me.stars[r.g] || 0); if (!old) { me.pos++; me.att = 1; me.miss = null; me.rv = null; } }
  else if (!old) { me.att++; me.miss = miss; me.rv = item({g:r.g, items:miss, i:0}); }
  else me.rx = item({g:r.g, items:miss, i:0});
  me.run = null; save(); go('result', {u:r.g >> 2, o});
}
function item(v) { const it = pool(v.g)[v.items[v.i]]; Object.assign(v, {step:'card', hint:0, n:0, wrong:[], msg:''});
  if (v.g % 4 === 1) v.order = mix(it.ch.length);
  if (v.g % 4 === 2) { const k = it.ch.find(c => c.key).ko; v.opts = shuffle([k, ...shuffle([...new Set(pool(v.g).flatMap(s => s.ch.filter(c => c.key).map(c => c.ko)))].filter(x => x !== k)).slice(0, 3)]); }
  return v; }
const rvw = () => me.rv && view.s === 'review' ? me.rv : me.rx;
function enter(p) { me = p; tab.set(p.id); save(); if (p.run) go('quiz', {u:p.run.g >> 2}); else go('map'); }

const ACT = {
  start() { if (me === teacher) { history.replaceState(null, '', location.pathname); } me = null; tab.set(null); go('start'); }, open(v) { go('start', {m:v}); }, students() { go('students'); }, map() { go('map'); }, unit() { go('unit', {u:view.u ?? 0}); }, study() { go('study', {u:view.u}); }, cert() { go('cert'); },
  del(v) { if (me !== teacher) return; if (view.del === v) { db.people = db.people.filter(p => p.id !== v); store(); go('students'); } else go('students', {del:v}); },
  isle(v) { if (v * 4 <= me.pos) go('unit', {u:+v}); else toast(`${v}단원을 먼저 통과해야 합니다.`); },
  play(v) { v = +v; if (v > me.pos) return; if (v === me.pos) me.rv = null; me.rx = null; if (!me.run || me.run.g !== v) me.run = newRun(v); save(); go('quiz', {u:v >> 2}); },
  choose(v) { const r = me.run, q = r.qs[r.i]; if (r.done) return; q.ans = +v; answer(q.ans === q.k); },
  tile(v) { const r = me.run, q = r.qs[r.i]; if (r.done || q.picks.includes(+v)) return; q.picks.push(+v); save(); draw(); },
  unpick(v) { const r = me.run; if (r.done) return; r.qs[r.i].picks.splice(+v, 1); save(); draw(); },
  check() { const r = me.run, q = r.qs[r.i], W = pool(r.g)[q.k].en.split(' '); if (r.done || q.picks.length < W.length) return; answer(q.picks.map(i => W[i]).join(' ') === W.join(' ')); },
  next() { const r = me.run; if (!r || !r.done) return; if (r.i + 1 < COUNT) { r.i++; r.done = false; save(); draw(); } else finish(); },
  review() { go('review', {u:view.u}); },
  try() { rvw().step = 'try'; save(); draw(); },
  hint() { const v = rvw(), s = v.g % 4; v.msg = ''; v.hint = s === 0 || s === 3 ? Math.min(target(v).length, v.hint + 1) : 1; save(); draw(); },
  chunk(x) { const v = rvw(); if (+x === v.n) { v.n++; v.hint = 0; v.msg = ''; if (v.n === v.order.length) v.step = 'ok'; } else { v.hint = 1; v.msg = '순서가 다릅니다. 힌트의 뜻에 맞는 묶음을 찾으세요.'; } save(); draw(); },
  mean(x) { const v = rvw(), k = pool(v.g)[v.items[v.i]].ch.find(c => c.key).ko; if (x === k) v.step = 'ok'; else { v.wrong.push(x); v.hint = 1; v.msg = '다른 뜻입니다. 힌트를 읽고 다시 고르세요.'; } save(); draw(); },
  rnext() { const v = rvw(); if (v.i + 1 < v.items.length) { v.i++; item(v); save(); draw(); } else { const g = v.g; me.rv === v ? me.rv = null : me.rx = null; save(); go('unit', {u:g >> 2}); if (g === me.pos) toast(`복습을 마쳤습니다. 이번에는 ${needN(me.att)}문제 이상 맞히면 통과합니다.`); } }
};
const FORM = {
  new(f) { const name = f.nw.value.trim(); if (!name) return;
    if (bytes(name) > NAME) { go('start', {m:'new', err:'닉네임이 너무 깁니다. 한글 4글자, 영문이나 숫자 8글자 이하로 쓰세요.'}); app.querySelector('#nw').value = name; return; }
    if (view.dup !== plain(name) && db.people.some(p => plain(p.name) === plain(name))) { go('start', {m:'new', dup:plain(name), err:'이 기기에 같은 닉네임의 기록이 있습니다. 내 기록이라면 뒤로 가서 이어하기를 고르세요. 닉네임만 같은 다른 사람이라면 버튼을 한 번 더 누르세요.'}); app.querySelector('#nw').value = name; return; }
    const p = {id:Date.now().toString(36), no:newNo(), name, pos:0, stars:{}, att:1, miss:null, rv:null, run:null}; db.people.push(p); enter(p); },
  resume(f) { const name = f.nm.value.trim(), c = f.cd.value, own = byPin(name, c); if (own) return enter(own);
    const got = readCode(name, c);
    if (!got) { go('start', {m:'resume', err:'닉네임과 코드가 맞지 않습니다. 처음에 쓴 닉네임과 코드를 다시 확인하세요. 코드를 잊었다면 선생님께 말씀드리세요. 다른 기기에서 하던 기록은 그 기기의 “다른 기기로 옮기기”에 나오는 긴 코드로 열 수 있습니다.'}); app.querySelector('#nm').value = name; app.querySelector('#cd').value = c; return; }
    /* 이 기기에 기록이 있으면 더 앞선 진도로 엽니다. 별은 많은 쪽을 남깁니다. */
    let p = db.people.find(p => p.no === got.no && plain(p.name) === plain(name));
    if (!p) { p = {id:Date.now().toString(36), name, ...got, att:1, miss:null, rv:null, run:null}; db.people.push(p); }
    else { if (got.pos > p.pos) Object.assign(p, {pos:got.pos, att:1, miss:null, rv:null, run:null}); for (const g in got.stars) p.stars[g] = Math.max(p.stars[g] || 0, got.stars[g]); }
    enter(p); },
  write(f) { const r = me.run, q = r.qs[r.i]; if (r.done) return; const t = f.wr.value.trim(); if (!t) return toast('문장을 쓴 뒤 확인을 누르세요.'); q.text = t; answer(grade(sentence(pool(r.g)[q.k].en), t).ok); },
  fill(f) { const v = rvw(), t = f.fi.value.trim(), a = target(v); if (!t) return; if (grade(blanks(v), t).ok) v.step = 'ok'; else { v.hint = Math.min(a.length, v.hint + 2); v.msg = '철자나 순서가 다릅니다. 앞 글자 힌트를 더 보여 드립니다.'; } save(); draw(); }
};
app.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s) return say(s.dataset.say); const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a](b.dataset.v); });
app.addEventListener('submit', e => { e.preventDefault(); FORM[e.target.dataset.f](e.target); });
/* 닉네임 길이 제한: 한글을 조합하는 동안에는 건드리지 않고, 글자가 완성되면 넘친 부분을 지웁니다. */
const fit = e => { if (e.target.id !== 'nw' || e.isComposing) return; let t = e.target.value; while (bytes(t) > NAME) t = [...t].slice(0, -1).join(''); if (t !== e.target.value) { e.target.value = t; toast('닉네임은 한글 4글자, 영문이나 숫자 8글자까지 쓸 수 있습니다.'); } };
app.addEventListener('input', fit); app.addEventListener('compositionend', fit);
app.addEventListener('input', e => { if (e.target.id === 'wr' && me?.run) { me.run.qs[me.run.i].text = e.target.value; save(); } });
addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT') return; if (/^[1-4]$/.test(e.key)) { const b = app.querySelectorAll('.opt')[e.key - 1]; if (b && !b.disabled) b.click(); } });
function boot() { if (isT()) { me = teacher; go('map'); } else { me = null; const p = db.people.find(p => p.id === tab.get()); if (p) enter(p); else go('start'); } }
addEventListener('hashchange', boot);
boot();
}
