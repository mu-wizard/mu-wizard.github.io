// tradução: usa js/i18n.js se carregou; senão fica em português (página antiga em cache não quebra o status)
const tr = (k, p) => (typeof t === 'function' ? t(k, p) : p);
const idiomaAtual = () => (typeof idioma === 'string' ? idioma : 'pt-BR');
// Página inicial: status, números do servidor, ranking, notícias e cadastro (tudo pelo Supabase).
// Precisa de js/supabase.js carregado antes.

window.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const fmt = n => Number(n).toLocaleString('pt-BR');

  // status + botões "Jogar no navegador": levam a /jogar/, que abre o jogo dentro do site
  // (o endereço do túnel muda e fica escondido; a página /jogar/ busca o atual no Supabase)
  async function status() {
    try {
      const s = await sbStatus();
      $('n-status').textContent = s.online ? tr('x.online', 'Online') : tr('x.offline', 'Offline');
      $('n-status').className = s.online ? 'on' : 'off';
      $('n-status97').textContent = s.online97 ? tr('x.online', 'Online') : tr('x.offline', 'Offline');
      $('n-status97').className = s.online97 ? 'on' : 'off';
      $('n-online').textContent = fmt((s.online ? s.jogadores : 0) + (s.online97 ? s.jogadores97 : 0));
      for (const a of document.querySelectorAll('.jogar-web')) {
        a.href = s.jogarUrl ? 'jogar/' : '#jogar';
        a.setAttribute('aria-disabled', s.jogarUrl ? 'false' : 'true');
      }
    } catch { $('n-status').textContent = 'Offline'; $('n-status').className = 'off'; }
  }

  // Hall da Fama: rankings do jogo (nivel, resets, master, hero, pk, guild) e dos eventos
  const EVENTOS = ['mata_mata', 'pega_pega', 'quiz', 'caca_tesouro', 'pega_gm', 'corajoso', 'esconde_esconde'];
  const th = (k, p, num) => `<th${num ? ' class="num"' : ''}>${tr(k, p)}</th>`;
  const CAB = tipo => {
    if (EVENTOS.includes(tipo)) return `<tr><th>#</th>${th('r.personagem', 'Personagem')}${th('x.vitorias', 'Vitórias', 1)}</tr>`;
    if (tipo === 'guild') return `<tr><th>#</th><th>Guild</th>${th('x.membros', 'Membros', 1)}${th('x.pontos', 'Pontos', 1)}</tr>`;
    const extra = { pk: th('x.kills', 'Kills', 1), master: th('x.master', 'Master', 1) }[tipo] || '';
    return `<tr><th>#</th>${th('r.personagem', 'Personagem')}${th('x.classe', 'Classe')}<th>Guild</th>${extra}${th('x.resets', 'Resets', 1)}${th('x.nivel', 'Nível', 1)}</tr>`;
  };
  const LINHA = (tipo, r) => {
    if (EVENTOS.includes(tipo)) return `<td>${r.pos}º</td><td>${esc(r.nome)}</td><td class="num">${fmt(r.vitorias)}</td>`;
    if (tipo === 'guild') return `<td>${r.pos}º</td><td>${esc(r.nome)}</td><td class="num">${fmt(r.membros)}</td><td class="num">${fmt(r.pontos)}</td>`;
    const extra = tipo === 'pk' ? `<td class="num">${fmt(r.pk)}</td>` : tipo === 'master' ? `<td class="num">${fmt(r.mestre)}</td>` : '';
    return `<td>${r.pos}º</td><td>${esc(r.nome)}</td><td>${esc(r.classe)}</td><td>${esc(r.guild || '—')}</td>${extra}<td class="num">${fmt(r.resets)}</td><td class="num">${fmt(r.nivel)}</td>`;
  };
  let mundo = 's6', tipoAtual = 'nivel';
  async function ranking(tipo) {
    tipoAtual = tipo;
    $('rank-cab').innerHTML = CAB(tipo);
    $('rank-corpo').innerHTML = `<tr><td colspan="7" class="vazio">${tr('n.carregando', 'Carregando…')}</td></tr>`;
    try {
      const linhas = EVENTOS.includes(tipo)
        ? await sbRpc('mu_hall_evento', { p_mundo: mundo === '97d' ? '097d' : 's6', p_evento: tipo, p_limite: 10 })
        : await sbRpc(mundo === '97d' ? 'mu_ranking97' : 'mu_ranking', { p_tipo: tipo, p_limite: 10 });
      $('rank-corpo').innerHTML = linhas.length
        ? linhas.map(r => `<tr class="top${r.pos}">${LINHA(tipo, r)}</tr>`).join('')
        : `<tr><td colspan="7" class="vazio">${tr('x.vazio', 'Ninguém neste ranking ainda. Seja o primeiro!')}</td></tr>`;
      return linhas;
    } catch { $('rank-corpo').innerHTML = `<tr><td colspan="7" class="vazio">${tr('x.erro', 'Ranking indisponível agora.')}</td></tr>`; return []; }
  }
  for (const b of document.querySelectorAll('.abas.tipos button')) {
    b.addEventListener('click', () => {
      for (const o of document.querySelectorAll('.abas.tipos button')) o.setAttribute('aria-selected', String(o === b));
      ranking(b.dataset.tipo);
    });
  }
  for (const b of document.querySelectorAll('.abas.mundos button')) {
    b.addEventListener('click', () => {
      for (const o of document.querySelectorAll('.abas.mundos button')) o.setAttribute('aria-selected', String(o === b));
      mundo = b.dataset.mundo;
      ranking(tipoAtual);
    });
  }
  document.addEventListener('idioma', () => { ranking(tipoAtual); status(); });

  // Rei do MU: o atual de cada mundo e os últimos coroados
  sbRpc('mu_rei_do_mu').then(reis => {
    const quando = d => new Date(d).toLocaleDateString(idiomaAtual(), { day: '2-digit', month: 'short', year: 'numeric' });
    for (const r of reis.filter(r => r.atual)) {
      const c = document.querySelector(`.trono[data-mundo="${r.mundo}"]`);
      if (!c) continue;
      c.querySelector('strong').textContent = r.personagem;
      const s = c.querySelector('span'); s.removeAttribute('data-i18n');
      s.textContent = `${r.guild ? 'Guild ' + r.guild + ' · ' : ''}${quando(r.coroado)}`;
      c.classList.add('ocupado');
    }
    $('reis-historico').innerHTML = reis.filter(r => !r.atual).slice(0, 8)
      .map(r => `<li><svg class="i"><use href="#i-coroa"/></svg><b>${esc(r.personagem)}</b> · ${r.mundo === '097d' ? '97d' : 'Season 6'} · ${quando(r.coroado)}</li>`).join('');
  }).catch(() => {});

  // Top Donate
  sbRpc('mu_top_donate', { p_limite: 10 }).then(l => {
    $('donate-corpo').innerHTML = l.length
      ? l.map(r => `<tr class="top${r.pos}"><td>${r.pos}º</td><td>${esc(r.nome)}</td><td class="num">R$ ${Number(r.total).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td></tr>`).join('')
      : `<tr><td colspan="3" class="vazio">${tr('x.vazio', 'Ninguém neste ranking ainda. Seja o primeiro!')}</td></tr>`;
  }).catch(() => { $('donate-corpo').innerHTML = ''; });

  // Equipe (equipe.json: edite para pôr os nomes)
  fetch('equipe.json', { cache: 'no-cache' }).then(r => r.json()).then(l => {
    $('lista-equipe').innerHTML = l.map(p => `
      <article class="cartao membro"><span class="avatar">${esc(p.nome.slice(0, 1).toUpperCase())}</span>
        <div><b>${esc(p.nome)}</b><small>${esc(p.cargo)}</small>${p.contato ? `<span>${esc(p.contato)}</span>` : ''}</div></article>`).join('');
  }).catch(() => {});

  // copiar a chave Pix
  $('copiar-pix')?.addEventListener('click', async e => {
    try { await navigator.clipboard.writeText($('pix').textContent); e.target.textContent = tr('x.copiado', 'Copiado!'); } catch {}
  });

  // faixa "ao vivo": líderes reais do ranking
  Promise.all([ranking('nivel'), sbRpc('mu_ranking', { p_tipo: 'pk', p_limite: 3 }).catch(() => []), sbRpc('mu_ranking', { p_tipo: 'guild', p_limite: 3 }).catch(() => [])])
    .then(([top, pk, guild]) => {
      const ico = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
      const itens = [
        ...top.slice(0, 5).map(r => `${ico('coroa')}<b>${esc(r.nome)}</b> está em ${r.pos}º · ${fmt(r.resets)} resets · nível ${fmt(r.nivel)}`),
        ...guild.map(g => `${ico('escudo')}Guild <b>${esc(g.nome)}</b> com ${fmt(g.membros)} membros`),
        ...pk.map(p => `${ico('espada')}<b>${esc(p.nome)}</b> tem ${fmt(p.pk)} kills`),
      ];
      if (!itens.length) itens.push(`${ico('raio')}O servidor acabou de abrir: <b>crie sua conta</b> e seja o primeiro do ranking!`, `${ico('globo')}Jogue <b>direto no navegador</b>, sem baixar nada`, `${ico('usuarios')}Uma conta vale no <b>navegador, PC e Android</b>`);
      const html = itens.map(t => `<li>${t}</li>`).join('');
      $('trilho').innerHTML = html + html; // duas voltas para rolar sem emenda
    });

  // notícias (noticias.json)
  fetch('noticias.json', { cache: 'no-cache' }).then(r => r.json()).then(lista => {
    const data = d => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    $('lista-noticias').innerHTML = lista.slice(0, 4).map((n, i) => `
      <article class="cartao noticia${i === 0 ? ' principal' : ''}">
        <span class="data">${esc(n.categoria)} · ${data(n.data)}</span>
        <h3>${esc(n.titulo)}</h3>
        <p>${esc(n.texto)}</p>
      </article>`).join('');
  }).catch(() => {});

  // cadastro
  const f = $('cadastro'), msg = $('msg'), btn = $('enviar');
  const diz = (t, ok) => { msg.textContent = t; msg.className = 'msg ' + (ok ? 'ok' : 'erro'); };
  const RESP = {
    existe: 'Esse usuário já existe. Escolha outro.',
    login_invalido: 'Usuário: 3 a 10 letras ou números, sem espaço.',
    senha_invalida: 'Senha: 3 a 9 caracteres, sem acento nem espaço.',
    email_invalido: 'E-mail inválido.',
    limite: 'Muitos cadastros agora. Tente em alguns minutos.',
  };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const login = f.login.value.trim(), senha = f.senha.value, email = f.email.value.trim();
    if (!/^[A-Za-z0-9_]{3,10}$/.test(login)) return diz(RESP.login_invalido);
    if (senha.length < 3 || senha.length > 9 || /[^\x21-\x7e]/.test(senha)) return diz(RESP.senha_invalida);
    if (senha !== f.senha2.value) return diz('As senhas não são iguais.');
    btn.disabled = true; diz('Criando…', true);
    try {
      const res = await sbRpc('mu_cadastrar', { p_login: login, p_senha: senha, p_email: email || null });
      if (res === 'ok') { diz(`Conta "${login}" criada! Clique em Jogar e entre com ela.`, true); f.reset(); }
      else diz(RESP[res] || 'Serviço indisponível. Tente mais tarde.');
    } catch { diz('Sem conexão. Tente de novo.'); }
    btn.disabled = false;
  });

  status(); setInterval(status, 60000);

  // topo transparente sobre a arte; escurece ao rolar
  const topo = $('topo');
  const rolou = () => topo.classList.toggle('rolou', scrollY > 40);
  addEventListener('scroll', rolou, { passive: true }); rolou();
});

// celular: marca na barra inferior a seção que está na tela
window.addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('.app-barra a[data-sec]')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const marcar = id => links.forEach(a => a.classList.toggle('ativo', a.dataset.sec === id));
  const obs = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) marcar(e.target.id);
  }, { rootMargin: '-45% 0px -50% 0px' });
  for (const a of links) { const sec = document.getElementById(a.dataset.sec); if (sec) obs.observe(sec); }
});
