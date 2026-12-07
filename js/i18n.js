// Idiomas do site. O português do Brasil é o texto que já está no HTML; os outros trocam pelo data-i18n.
// t('chave', 'texto padrão') serve também para os textos montados pelo JavaScript.
const I18N = {
  'pt-PT': {
    'h.texto': '<b>Season 6</b> com as 7 classes ou a clássica <b>97d</b>. Jogue directamente no navegador, no PC ou no telemóvel, sem descarregar nada. A mesma conta entra nos dois mundos.',
    'i.s6c': '<b>Joga em:</b> navegador (PC e telemóvel), Windows e Android', 'i.97c': '<b>Joga em:</b> navegador (PC e telemóvel) e Android',
    'j.nav': 'PC e telemóvel, sem descarregar', 'j.navTexto': 'Chrome ou Edge. No telemóvel, jogue na horizontal: o jogo mostra os controlos de toque. Toque em "Adicionar ao ecrã principal" para ter o ícone do MU Wizard. Na 1ª vez prepara tudo sozinho (cerca de 390 MB).',
    'b.baixar': 'Descarregar', 'b.baixarApk': 'Descarregar APK', 'c.usuario': 'Utilizador', 'm.painel': 'A minha conta',
    'c.formt': 'Use o mesmo utilizador e palavra-passe para entrar no jogo.', 'c.senha': 'Palavra-passe', 'c.senha2': 'Repita a palavra-passe',
    'c.v4': 'A sua palavra-passe protegida', 'c.v4t': 'Guardada com criptografia (bcrypt); ninguém vê a sua palavra-passe.',
    'j.apkTexto': '43 MB. Permita "fontes desconhecidas" ao instalar. Ao abrir, escolha o mundo. Na primeira vez descarrega ~1,9 GB: use Wi-Fi.',
  },
  'es-MX': {
    'm.info': 'Información', 'm.hall': 'Salón de la Fama', 'm.rei': 'Rey del MU', 'm.vip': 'Hazte VIP', 'm.equipe': 'Equipo', 'm.painel': 'Mi cuenta',
    'b.jogar': 'Jugar', 'b.jogarAgora': 'Jugar ahora', 'b.conhecer': 'Conocer los mundos', 'b.jogarS6': 'Jugar Season 6', 'b.jogar97': 'Jugar 97d', 'b.baixar': 'Descargar', 'b.baixarApk': 'Descargar APK',
    'h.titulo': 'Dos mundos MU, una sola cuenta',
    'h.texto': '<b>Season 6</b> con las 7 clases o la clásica <b>97d</b>. Juega directo en el navegador, en la PC o en el celular, sin descargar nada. La misma cuenta entra en los dos mundos.',
    'p.navegador': 'Navegador', 'n.97': '97d clásica', 'n.jogando': 'Jugando ahora', 'n.exp': 'Experiencia', 'n.aoVivo': 'En vivo', 'n.carregando': 'Cargando…',
    'i.sub': 'Información del servidor', 'i.titulo': 'Season 6 o 97d', 'i.texto': 'Los dos están siempre en línea. En la pantalla del juego, después de "Comenzar", eliges a cuál entrar. Cada mundo tiene sus personajes; la cuenta es la misma.',
    'i.versao': 'Versión', 'i.mestre': 'Exp. maestro', 'i.nivel': 'Nivel máximo', 'i.reset': 'nivel 400, por el sitio', 'i.reset97': 'nivel 400, en el juego y en el sitio', 'i.master': 'cada 10 resets', 'i.tag97': 'Clásica · 0.97d',
    'i.s6a': '<b>7 clases:</b> SM, BK, ELF, MG, DL, Summoner y Rage Fighter, con las 3ª evoluciones', 'i.s6b': 'Alas, sockets, Castle Siege, Kanturu, Crywolf, Blood Castle, Devil Square, Chaos Castle',
    'i.s6c': '<b>Se juega en:</b> navegador (PC y celular), Windows y Android', 'i.97a': '<b>Clases clásicas:</b> Dark Wizard, Dark Knight, Blade Knight, Fairy Elf y Magic Gladiator',
    'i.97b': '<b>Mapas:</b> Lorencia, Dungeon, Devias, Noria, Lost Tower, Atlans, Tarkan, Icarus, Devil Square y más', 'i.97c': '<b>Se juega en:</b> navegador (PC y celular) y Android',
    'c.sub': 'Gratis y al instante', 'c.titulo': 'Crea tu cuenta', 'c.v1': 'Una cuenta, tres plataformas', 'c.v1t': 'La misma cuenta en los dos mundos (Season 6 y 97d), en el navegador, la PC y Android.',
    'c.v2': 'Acceso inmediato', 'c.v2t': 'La creas y ya puedes entrar. Sin correo de confirmación y sin tarjeta.', 'c.v3': 'Panel del jugador', 'c.v3t': 'En "Mi cuenta": reset, master reset, repartir puntos, cambiar de clase, cambiar el nick y limpiar PK.',
    'c.v4': 'Tu contraseña protegida', 'c.v4t': 'Guardada con cifrado (bcrypt); nadie ve tu contraseña.', 'c.form': 'Crear cuenta', 'c.formt': 'Usa el mismo usuario y contraseña para entrar al juego.',
    'c.usuario': 'Usuario', 'c.usuarioReg': '(3 a 10 letras/números)', 'c.senha': 'Contraseña', 'c.senhaReg': '(3 a 9 caracteres)', 'c.senha2': 'Repite la contraseña', 'c.opcional': '(opcional)', 'c.criar': 'Crear cuenta gratis',
    'no.sub': 'Mantente al día', 'no.titulo': 'Últimas noticias', 'r.sub': 'Los mejores de cada mundo', 'r.97': '97d Clásico', 'r.nivel': 'Top Jugadores', 'r.hero': 'Héroe', 'r.personagem': 'Personaje',
    'e.mata_mata': 'Eliminatoria', 'e.pega_pega': 'Atrapadas', 'e.caca_tesouro': 'Búsqueda del Tesoro', 'e.pega_gm': 'Atrapa al GM', 'e.corajoso': 'El Valiente', 'e.esconde_esconde': 'Escondidas',
    'rei.sub': 'Coronado en el evento Rey del MU', 'rei.texto': 'El ganador del evento Rey del MU reina en su mundo hasta la próxima disputa.', 'rei.vago': 'Trono vacío: ¡sé el primero!',
    'd.sub': 'Quienes mantienen el servidor en línea', 'd.total': 'Total donado',
    'v.sub': 'Apoya a MU Wizard', 'v.texto': 'El VIP vale para toda la cuenta, en los dos mundos. Se activa hasta 24 horas después del pago.', 'v.dias': 'días', 'v.vantagens': 'Ventajas del VIP',
    'v.b1': 'Cambiar de clase por el sitio', 'v.b2': 'Redistribuir los puntos por el sitio', 'v.b3': 'Reset sin costo de zen', 'v.b4': 'Limpiar PK gratis (sin VIP cuesta 1.000.000 de zen)', 'v.b5': 'Tu nombre en el Top Donate',
    'v.como': 'Cómo comprar (Pix, Brasil)', 'v.p1': 'Paga por Pix con la clave de abajo.', 'v.p2': 'Envía el comprobante al mismo correo, con tu usuario y el plan.', 'v.p3': 'En hasta 24 horas el VIP aparece en "Mi cuenta".', 'v.chave': 'Clave Pix (correo)', 'v.copiar': 'Copiar',
    'eq.sub': 'Quienes cuidan el servidor', 'ch.titulo': 'Comienza tu leyenda hoy', 'ch.texto': 'Crea tu cuenta en 30 segundos y entra a MU Wizard por el navegador, sin instalar nada.', 'ch.navegador': 'Jugar en el navegador',
    'ch.m1': '100% gratis', 'ch.m2': 'Sin tarjeta', 'ch.m3': 'Acceso inmediato', 'j.sub': 'Una cuenta, todas las plataformas', 'j.titulo': 'Juega donde quieras', 'j.navTag': 'NAVEGADOR · SEASON 6 Y 97D', 'j.nav': 'PC y celular, sin descarga',
    'j.navTexto': 'Chrome o Edge. En el celular, juega en horizontal: el juego muestra los controles táctiles. Toca "Agregar a la pantalla de inicio" para tener el ícono de MU Wizard. La 1ª vez prepara todo solo (unos 390 MB).',
    'j.pc': 'Cliente para PC', 'j.pcTexto': '875 MB. Extrae el .zip y abre <code>Main.exe</code>.', 'j.apkTexto': '43 MB. Permite "orígenes desconocidos" al instalar. Al abrir, elige el mundo. La primera vez descarga ~1,9 GB: usa Wi-Fi.',
    'f.marca': 'Season 6 y 97d · navegador, PC y Android', 'a.inicio': 'Inicio', 'a.hall': 'Salón', 'a.conta': 'Cuenta',
    'x.online': 'En línea', 'x.offline': 'Fuera de línea', 'x.nivel': 'Nivel', 'x.classe': 'Clase', 'x.vitorias': 'Victorias', 'x.membros': 'Miembros', 'x.pontos': 'Puntos', 'x.vazio': 'Nadie en este ranking todavía. ¡Sé el primero!', 'x.erro': 'Ranking no disponible ahora.', 'x.copiado': '¡Copiado!',
  },
  'en-US': {
    'm.info': 'Server info', 'm.hall': 'Hall of Fame', 'm.rei': 'King of MU', 'm.vip': 'Become VIP', 'm.equipe': 'Staff', 'm.painel': 'My account',
    'b.jogar': 'Play', 'b.jogarAgora': 'Play now', 'b.conhecer': 'See the worlds', 'b.jogarS6': 'Play Season 6', 'b.jogar97': 'Play 97d', 'b.baixar': 'Download', 'b.baixarApk': 'Download APK',
    'h.titulo': 'Two MU worlds, one account',
    'h.texto': '<b>Season 6</b> with all 7 classes or the classic <b>97d</b>. Play right in your browser, on PC or on your phone, with nothing to download. The same account works in both worlds.',
    'p.navegador': 'Browser', 'n.97': 'Classic 97d', 'n.jogando': 'Playing now', 'n.exp': 'Experience', 'n.aoVivo': 'Live', 'n.carregando': 'Loading…',
    'i.sub': 'Server information', 'i.titulo': 'Season 6 or 97d', 'i.texto': 'Both are always online. On the game screen, after "Start", you choose which one to enter. Each world has its own characters; the account is the same.',
    'i.versao': 'Version', 'i.mestre': 'Master exp.', 'i.nivel': 'Max level', 'i.reset': 'level 400, on the website', 'i.reset97': 'level 400, in game and on the website', 'i.master': 'every 10 resets', 'i.tag97': 'Classic · 0.97d',
    'i.s6a': '<b>7 classes:</b> SM, BK, ELF, MG, DL, Summoner and Rage Fighter, with 3rd evolutions', 'i.s6b': 'Wings, sockets, Castle Siege, Kanturu, Crywolf, Blood Castle, Devil Square, Chaos Castle',
    'i.s6c': '<b>Play on:</b> browser (PC and phone), Windows and Android', 'i.97a': '<b>Classic classes:</b> Dark Wizard, Dark Knight, Blade Knight, Fairy Elf and Magic Gladiator',
    'i.97b': '<b>Maps:</b> Lorencia, Dungeon, Devias, Noria, Lost Tower, Atlans, Tarkan, Icarus, Devil Square and more', 'i.97c': '<b>Play on:</b> browser (PC and phone) and Android',
    'c.sub': 'Free and instant', 'c.titulo': 'Create your account', 'c.v1': 'One account, three platforms', 'c.v1t': 'The same account in both worlds (Season 6 and 97d), in the browser, on PC and on Android.',
    'c.v2': 'Instant access', 'c.v2t': 'Create it and play. No confirmation e-mail and no credit card.', 'c.v3': 'Player panel', 'c.v3t': 'In "My account": reset, master reset, add stat points, change class, rename and clear PK.',
    'c.v4': 'Your password is safe', 'c.v4t': 'Stored encrypted (bcrypt); nobody can see your password.', 'c.form': 'Create account', 'c.formt': 'Use the same username and password to log into the game.',
    'c.usuario': 'Username', 'c.usuarioReg': '(3 to 10 letters/numbers)', 'c.senha': 'Password', 'c.senhaReg': '(3 to 9 characters)', 'c.senha2': 'Repeat the password', 'c.opcional': '(optional)', 'c.criar': 'Create free account',
    'no.sub': 'Stay up to date', 'no.titulo': 'Latest news', 'r.sub': 'The best of each world', 'r.97': 'Classic 97d', 'r.nivel': 'Top Players', 'r.hero': 'Hero', 'r.personagem': 'Character',
    'e.mata_mata': 'Knockout', 'e.pega_pega': 'Tag', 'e.caca_tesouro': 'Treasure Hunt', 'e.pega_gm': 'Catch the GM', 'e.corajoso': 'The Brave', 'e.esconde_esconde': 'Hide and Seek',
    'rei.sub': 'Crowned in the King of MU event', 'rei.texto': 'The winner of the King of MU event rules their world until the next challenge.', 'rei.vago': 'The throne is empty: be the first!',
    'd.sub': 'The ones who keep the server online', 'd.total': 'Total donated',
    'v.sub': 'Support MU Wizard', 'v.texto': 'VIP covers the whole account, in both worlds. Activated within 24 hours of payment.', 'v.dias': 'days', 'v.vantagens': 'VIP benefits',
    'v.b1': 'Change class on the website', 'v.b2': 'Redistribute stat points on the website', 'v.b3': 'Resets cost no zen', 'v.b4': 'Clear PK for free (1,000,000 zen without VIP)', 'v.b5': 'Your name on the Top Donate',
    'v.como': 'How to buy (Pix, Brazil)', 'v.p1': 'Pay with Pix using the key below.', 'v.p2': 'E-mail the receipt to the same address, with your username and plan.', 'v.p3': 'Within 24 hours your VIP shows up in "My account".', 'v.chave': 'Pix key (e-mail)', 'v.copiar': 'Copy',
    'eq.sub': 'The people behind the server', 'ch.titulo': 'Start your legend today', 'ch.texto': 'Create your account in 30 seconds and play MU Wizard in your browser, with nothing to install.', 'ch.navegador': 'Play in the browser',
    'ch.m1': '100% free', 'ch.m2': 'No credit card', 'ch.m3': 'Instant access', 'j.sub': 'One account, every platform', 'j.titulo': 'Play anywhere', 'j.navTag': 'BROWSER · SEASON 6 AND 97D', 'j.nav': 'PC and phone, no download',
    'j.navTexto': 'Chrome or Edge. On the phone, play in landscape: the game shows touch controls. Tap "Add to Home screen" to get the MU Wizard icon. The first time it sets everything up by itself (about 390 MB).',
    'j.pc': 'PC client', 'j.pcTexto': '875 MB. Extract the .zip and open <code>Main.exe</code>.', 'j.apkTexto': '43 MB. Allow "unknown sources" when installing. On launch, pick the world. The first run downloads ~1.9 GB: use Wi-Fi.',
    'f.marca': 'Season 6 and 97d · browser, PC and Android', 'a.inicio': 'Home', 'a.hall': 'Hall', 'a.conta': 'Account',
    'x.online': 'Online', 'x.offline': 'Offline', 'x.nivel': 'Level', 'x.classe': 'Class', 'x.vitorias': 'Wins', 'x.membros': 'Members', 'x.pontos': 'Points', 'x.vazio': 'Nobody on this ranking yet. Be the first!', 'x.erro': 'Ranking unavailable right now.', 'x.copiado': 'Copied!',
  },
  'zh-CN': {
    'm.info': '服务器信息', 'm.hall': '名人堂', 'm.rei': '奇迹之王', 'm.vip': '成为VIP', 'm.equipe': '管理团队', 'm.painel': '我的账号',
    'b.jogar': '开始游戏', 'b.jogarAgora': '立即游戏', 'b.conhecer': '了解两个世界', 'b.jogarS6': '进入第六季', 'b.jogar97': '进入97d', 'b.baixar': '下载', 'b.baixarApk': '下载APK',
    'h.titulo': '两个奇迹世界，一个账号',
    'h.texto': '<b>第六季</b>拥有全部7个职业，或经典的<b>97d</b>。在浏览器、电脑或手机上直接游玩，无需下载。同一个账号可进入两个世界。',
    'p.navegador': '浏览器', 'n.97': '经典97d', 'n.jogando': '在线人数', 'n.exp': '经验倍率', 'n.aoVivo': '实时', 'n.carregando': '加载中…',
    'i.sub': '服务器信息', 'i.titulo': '第六季 或 97d', 'i.texto': '两个世界全天在线。在游戏画面点击"开始"后选择要进入的世界。每个世界有各自的角色，账号通用。',
    'i.versao': '版本', 'i.mestre': '大师经验', 'i.nivel': '最高等级', 'i.reset': '400级，在网站转生', 'i.reset97': '400级，游戏内和网站均可', 'i.master': '每10次转生', 'i.tag97': '经典 · 0.97d',
    'i.s6a': '<b>7个职业：</b>魔法师、剑士、弓箭手、魔剑士、圣导师、召唤术士和格斗家，含三转', 'i.s6b': '翅膀、镶嵌、攻城战、坎特鲁、狼魂要塞、血色城堡、恶魔广场、赤色要塞',
    'i.s6c': '<b>平台：</b>浏览器（电脑和手机）、Windows 和 Android', 'i.97a': '<b>经典职业：</b>魔法师、剑士、骑士、弓箭手和魔剑士',
    'i.97b': '<b>地图：</b>勇者大陆、地下城、冰风谷、仙踪林、失落之塔、亚特兰蒂斯、死亡沙漠、天空之城、恶魔广场等', 'i.97c': '<b>平台：</b>浏览器（电脑和手机）和 Android',
    'c.sub': '免费，即刻开通', 'c.titulo': '注册账号', 'c.v1': '一个账号，三个平台', 'c.v1t': '同一账号通用两个世界（第六季和97d），支持浏览器、电脑和安卓。',
    'c.v2': '即刻进入', 'c.v2t': '注册后立即可玩。无需邮件确认，无需信用卡。', 'c.v3': '玩家面板', 'c.v3t': '在"我的账号"中：转生、大师转生、加点、转职、改名和清除PK。',
    'c.v4': '密码安全', 'c.v4t': '密码经过加密（bcrypt）保存，任何人都看不到。', 'c.form': '注册账号', 'c.formt': '使用相同的用户名和密码登录游戏。',
    'c.usuario': '用户名', 'c.usuarioReg': '（3到10个字母/数字）', 'c.senha': '密码', 'c.senhaReg': '（3到9个字符）', 'c.senha2': '确认密码', 'c.opcional': '（可选）', 'c.criar': '免费注册',
    'no.sub': '最新动态', 'no.titulo': '最新消息', 'r.sub': '每个世界的强者', 'r.97': '经典97d', 'r.nivel': '玩家排行', 'r.hero': '英雄', 'r.personagem': '角色',
    'e.mata_mata': '淘汰赛', 'e.pega_pega': '捉人游戏', 'e.caca_tesouro': '寻宝', 'e.pega_gm': '抓住GM', 'e.corajoso': '勇者', 'e.esconde_esconde': '捉迷藏',
    'rei.sub': '奇迹之王活动加冕', 'rei.texto': '奇迹之王活动的胜者将统治其世界，直到下一次争夺。', 'rei.vago': '王座空缺：成为第一人！',
    'd.sub': '支持服务器运营的玩家', 'd.total': '捐赠总额',
    'v.sub': '支持 MU Wizard', 'v.texto': 'VIP 对整个账号有效，两个世界通用。付款后24小时内开通。', 'v.dias': '天', 'v.vantagens': 'VIP 特权',
    'v.b1': '在网站转职', 'v.b2': '在网站重新分配属性点', 'v.b3': '转生不花费金币', 'v.b4': '免费清除PK（非VIP需1,000,000金币）', 'v.b5': '名字登上捐赠排行',
    'v.como': '购买方式（巴西 Pix）', 'v.p1': '使用下面的 Pix 密钥付款。', 'v.p2': '将付款凭证连同用户名和套餐发送到同一邮箱。', 'v.p3': '24小时内VIP会显示在"我的账号"中。', 'v.chave': 'Pix 密钥（邮箱）', 'v.copiar': '复制',
    'eq.sub': '服务器管理团队', 'ch.titulo': '今天开启你的传奇', 'ch.texto': '30秒注册账号，在浏览器中进入 MU Wizard，无需安装。', 'ch.navegador': '在浏览器中游玩',
    'ch.m1': '100%免费', 'ch.m2': '无需信用卡', 'ch.m3': '即刻进入', 'j.sub': '一个账号，所有平台', 'j.titulo': '随处可玩', 'j.navTag': '浏览器 · 第六季和97D', 'j.nav': '电脑和手机，无需下载',
    'j.navTexto': '使用 Chrome 或 Edge。手机请横屏游玩，游戏会显示触控按键。点击"添加到主屏幕"即可获得 MU Wizard 图标。首次运行会自动准备（约390 MB）。',
    'j.pc': '电脑客户端', 'j.pcTexto': '875 MB。解压 .zip 后打开 <code>Main.exe</code>。', 'j.apkTexto': '43 MB。安装时请允许"未知来源"。打开后选择世界。首次运行需下载约1.9 GB，请使用Wi-Fi。',
    'f.marca': '第六季和97d · 浏览器、电脑和安卓', 'a.inicio': '首页', 'a.hall': '名人堂', 'a.conta': '账号',
    'x.online': '在线', 'x.offline': '离线', 'x.nivel': '等级', 'x.classe': '职业', 'x.vitorias': '胜场', 'x.membros': '成员', 'x.pontos': '积分', 'x.vazio': '排行榜暂无数据，快来争第一！', 'x.erro': '排行榜暂时无法显示。', 'x.copiado': '已复制！',
  },
};
const IDIOMAS = { 'pt-BR': 'f-br', 'pt-PT': 'f-pt', 'es-MX': 'f-mx', 'en-US': 'f-us', 'zh-CN': 'f-cn' };
let idioma = localStorage.getItem('idioma') || 'pt-BR';
if (!IDIOMAS[idioma]) idioma = 'pt-BR';
const t = (k, padrao) => (I18N[idioma] || {})[k] ?? padrao;

function aplicarIdioma() {
  document.documentElement.lang = idioma;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const html = el.hasAttribute('data-html');
    if (el.dataset.pt === undefined) el.dataset.pt = html ? el.innerHTML : el.textContent;
    const v = t(el.dataset.i18n, el.dataset.pt);
    if (html) el.innerHTML = v; else el.textContent = v;
  }
  for (const u of document.querySelectorAll('#idioma-botao .bandeira use')) u.setAttribute('href', '#' + IDIOMAS[idioma]);
}

window.addEventListener('DOMContentLoaded', () => {
  aplicarIdioma();
  const botao = document.getElementById('idioma-botao'), lista = document.getElementById('idioma-lista');
  if (!botao) return;
  const abrir = v => { lista.hidden = !v; botao.setAttribute('aria-expanded', String(v)); };
  botao.addEventListener('click', e => { e.stopPropagation(); abrir(lista.hidden); });
  document.addEventListener('click', () => abrir(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
  for (const b of lista.querySelectorAll('button[data-lang]')) {
    b.addEventListener('click', () => {
      idioma = b.dataset.lang; localStorage.setItem('idioma', idioma);
      aplicarIdioma(); abrir(false);
      document.dispatchEvent(new Event('idioma'));
    });
  }
});
