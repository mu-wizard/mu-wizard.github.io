// Chave pública (publishable) do Supabase: feita para ficar no navegador.
// Só alcança mu_cadastrar, mu_ranking, mu_info, mu_painel (com a chave do dono) e a tabela mu_status.
const SB = 'https://igadptpwsatrcanwwmok.supabase.co';
const SB_CHAVE = 'sb_publishable_2hTwbMZ8ZEy76LRELFzB3A_GBwGW5CZ';
const SB_H = { apikey: SB_CHAVE, 'Content-Type': 'application/json' };

async function sbRpc(nome, corpo = {}) {
  const r = await fetch(`${SB}/rest/v1/rpc/${nome}`, { method: 'POST', headers: SB_H, body: JSON.stringify(corpo) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function sbStatus() {
  const r = await fetch(`${SB}/rest/v1/mu_status?select=online,jogadores,atualizado,jogar_url,online97,jogadores97`, { headers: SB_H, cache: 'no-store' });
  const [s] = await r.json();
  const online = !!(s && s.online && Date.now() - new Date(s.atualizado) < 3 * 60 * 1000);
  const url = (online || (s && s.online97)) && /^https:\/\/[a-z0-9-]+\.trycloudflare\.com\/online$/.test(s.jogar_url || '') ? s.jogar_url : null;
  const recente = !!(s && Date.now() - new Date(s.atualizado) < 3 * 60 * 1000);
  return { online, jogadores: s ? s.jogadores : 0, jogarUrl: url,
           online97: recente && !!s.online97, jogadores97: s ? s.jogadores97 : 0 };
}

const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
