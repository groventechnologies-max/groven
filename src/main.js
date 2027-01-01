import './style.css';

history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

// ── Intro splash ──────────────────────────────────────────────────────────
(function initIntro() {
  document.body.style.overflow = 'hidden';
  const intro = document.getElementById('intro');
  setTimeout(() => document.querySelector('.ilb1')?.classList.add('go'), 80);
  setTimeout(() => document.querySelector('.ilb2')?.classList.add('go'), 230);
  setTimeout(() => document.querySelector('.ilb3')?.classList.add('go'), 400);
  setTimeout(() => document.querySelector('.intro-name')?.classList.add('show'), 620);
  setTimeout(() => document.querySelector('.intro-tagline')?.classList.add('show'), 830);
  setTimeout(() => {
    intro?.classList.add('exit');
    document.body.style.overflow = '';
    setTimeout(() => intro?.remove(), 780);
  }, 2100);
})();

// ── Typewriter ────────────────────────────────────────────────────────────
(function initTypewriter() {
  const phrases = ['em outro nível.', 'mais produtivo.', 'mais organizado.', 'mais lucrativo.'];
  let pi = 0, ci = 0, erasing = false;
  const el = document.getElementById('tw-text');
  if (!el) return;
  function tick() {
    const phrase = phrases[pi];
    if (!erasing) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { erasing = true; setTimeout(tick, 2400); return; }
      setTimeout(tick, 72);
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { erasing = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 320); return; }
      setTimeout(tick, 38);
    }
  }
  setTimeout(tick, 150);
})();

function scrollToSection(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }

// ── Contact form (abre o e-mail com a mensagem pronta) ────────────────────
const CONTACT_EMAIL = 'groventechnologies@gmail.com';

function sendContactForm() {
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  const status = document.getElementById('cf-status');
  const showStatus = (text, color) => {
    status.textContent = text;
    status.style.color = color;
    status.style.display = 'inline';
  };
  if (!name || !email || !subject || !message) return showStatus('⚠ Preencha todos os campos.', 'var(--yellow)');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showStatus('⚠ Digite um e-mail válido.', 'var(--yellow)');
  const body = `Olá! Meu nome é ${name}.\n\n${message}\n\nE-mail para resposta: ${email}`.replace(/\r?\n/g, '\r\n');
  const link = document.createElement('a');
  link.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.click();
  showStatus(`Conclua o envio no seu aplicativo de e-mail. Se ele não abrir, escreva para ${CONTACT_EMAIL}.`, 'var(--green)');
}

// ── Legal modals ──────────────────────────────────────────────────────────
function openLegalModal(id) { const el = document.getElementById(id); if (el) { el.style.display = 'block'; document.body.style.overflow = 'hidden'; el.scrollTop = 0; } }
function closeLegalModal(id) { const el = document.getElementById(id); if (el) { el.style.display = 'none'; document.body.style.overflow = ''; } }

// ── Chatbot ───────────────────────────────────────────────────────────────
const CB_FAQ = [
  { q: ['orçamento','orcamento','quanto custa','preço','preco','valor','custo'], a: 'O orçamento é baseado na complexidade do projeto e na infraestrutura da sua empresa. Cada proposta é personalizada, entre em contato e montamos um orçamento negociável para você.' },
  { q: ['prazo','entrega','demora','tempo','quando fica pronto'], a: 'O prazo de entrega é de 3 a 6 meses, dependendo da complexidade do projeto. E garantimos retorno em até 24h após o primeiro contato para já começarmos a conversa.' },
  { q: ['serviços','servicos','oferece','faz','produto','erp','crm','site','automação','automacao','pdv','ponto de venda'], a: 'A Groven oferece: ERP para microempresas, CRM automatizado, criação de sites e sistemas PDV pré-definidos. Tudo depende do seu pedido, trabalhamos de forma personalizada.' },
  { q: ['contratar','como começo','começo','inicio','começar'], a: 'Simples: entre em contato por e-mail com o seu pedido. Trazemos um prazo estimado e um orçamento negociável para você.' },
  { q: ['porte','tamanho','empresa','microempresa','pequena','autonomo','autônomo'], a: 'Estamos começando com foco em microempresas e pequenos servidores autônomos. Se você está começando ou quer crescer, a Groven é para você.' },
  { q: ['manutenção','manutencao','atualização','atualizacao','suporte','depois'], a: 'Sim, fazemos manutenção e atualizações após a entrega. É só manter o contato com a gente.' },
  { q: ['pagamento','pagar','pix','cartão','cartao','boleto'], a: 'Aceitamos Pix e cartões. Os detalhes são combinados no momento do fechamento do contrato.' },
  { q: ['técnico','tecnico','conhecimento','programar','saber','difícil'], a: 'Nenhum conhecimento técnico é necessário. A única coisa que você precisa ter é vontade de crescer, o resto é com a gente.' },
  { q: ['site','criar site','como funciona site','desenvolvimento'], a: 'Os sites são desenvolvidos com base em raciocínio lógico humano e refinados com auxílio de IA. O resultado é um site profissional, personalizado e pronto para converter.' },
  { q: ['olá','ola','oi','bom dia','boa tarde','boa noite'], a: 'Olá! Sou o assistente da Groven. Posso responder dúvidas sobre nossos serviços, prazos, orçamentos e muito mais. Como posso ajudar?' }
];

let cbOpen = false, cbInitialized = false, cbEscalated = false;

function toggleChat() {
  cbOpen = !cbOpen;
  const win = document.getElementById('cbWindow');
  const icon = document.getElementById('cbBtnIcon');
  win.classList.toggle('open', cbOpen);
  icon.innerHTML = cbOpen
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  document.getElementById('cbBadge').classList.remove('show');
  if (cbOpen && !cbInitialized) {
    cbInitialized = true;
    setTimeout(() => addCbMsg('bot', 'Olá! Sou o assistente da Groven. Posso ajudar com dúvidas sobre nossos serviços, prazos e orçamentos. Como posso ajudar?'), 400);
  }
  if (cbOpen) document.getElementById('cbInput').focus();
}

function addCbMsg(type, text) {
  const el = document.getElementById('cbMessages');
  const div = document.createElement('div');
  div.className = `cb-msg ${type}`;
  div.textContent = text;
  el.appendChild(div);
  el.scrollTop = el.scrollHeight;
}

function showCbTyping() {
  const el = document.getElementById('cbMessages');
  const t = document.createElement('div');
  t.className = 'cb-typing show'; t.id = 'cbTyping';
  t.innerHTML = '<span></span><span></span><span></span>';
  el.appendChild(t); el.scrollTop = el.scrollHeight;
}

function hideCbTyping() { const t = document.getElementById('cbTyping'); if (t) t.remove(); }

function askSuggestion(text) {
  document.getElementById('cbInput').value = text;
  sendChatbotMsg();
  document.getElementById('cbSuggestions').style.display = 'none';
}

function getFaqAnswer(text) {
  const lower = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  for (const faq of CB_FAQ) {
    if (faq.q.some(k => lower.includes(k.normalize('NFD').replace(/[̀-ͯ]/g, '')))) return faq.a;
  }
  return null;
}

async function sendChatbotMsg() {
  const input = document.getElementById('cbInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  document.getElementById('cbSend').disabled = true;
  document.getElementById('cbSuggestions').style.display = 'none';
  addCbMsg('user', text);
  showCbTyping();
  await new Promise(r => setTimeout(r, 700));
  hideCbTyping();
  const faqAnswer = getFaqAnswer(text);
  if (faqAnswer) {
    addCbMsg('bot', faqAnswer);
  } else {
    addCbMsg('bot', 'Essa eu não sei responder. Fale diretamente com nossa equipe:');
    escalatePrompt();
  }
  document.getElementById('cbSend').disabled = false;
}

function escalatePrompt() { if (!cbEscalated) { cbEscalated = true; document.getElementById('cbEscalate').style.display = 'block'; } }

// ── DOM event listeners ───────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger'), mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}));

const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => { if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 80); });
}, { threshold: 0.05 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
setTimeout(() => { document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible')); }, 2000);

document.querySelectorAll('.feature-card').forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});

// ── Window exports (inline onclick handlers) ──────────────────────────────
Object.assign(window, {
  scrollToSection, sendContactForm,
  openLegalModal, closeLegalModal,
  toggleChat, askSuggestion, sendChatbotMsg,
});
