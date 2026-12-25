/**
 * Oğuzhan Yıldırım — Interactive Portfolio Runtime
 * Pure ES module: particle field, TR|EN i18n, theme toggle, scroll-spy,
 * scroll reveals, live GitHub stars hydration, clipboard copy, Istanbul clock,
 * and interactive dot-matrix scroll-to-top strip.
 */

const I18N = {
  tr: {
    'meta.title': 'Oğuzhan Yıldırım — AI Agent Tooling & MCP Apps',
    'nav.skip': 'İçeriğe geç',
    'nav.projects': 'Projeler',
    'nav.openSource': 'Açık Kaynak',
    'nav.writing': 'Yazılar',
    'nav.about': 'Hakkımda',
    'nav.contact': 'İletişim',
    'nav.metrics': 'Rakamlar',

    'hero.note': 'açık kaynak & yeni fikirlere açığım',
    'hero.titleStart': 'Ajanların eksiklerini',
    'hero.titleAccent': 'tamamlayan',
    'hero.lead': 'Antigravity, Claude Code, Cursor ve Codex için yerel öncelikli MCP App eklentileri, güvenlik denetçileri ve geliştirici araçları geliştiriyorum.',
    'hero.ctaPrimary': 'Projeleri incele',
    'hero.ctaSecondary': 'İletişim',
    'hero.metric1': 'açık kaynak araç',
    'hero.metric2': 'test',
    'hero.metric3': 'MCP tool',
    'hero.metric4': 'ajan uyumlu',

    'projects.eyebrow': 'SEÇİLİ İŞLER · 2026',
    'projects.titleStart': 'Yedi araç, tek',
    'projects.titleAccent': 'ekosistem',
    'projects.sub': 'Etkileşimli SEP-1865 MCP App eklentileri, görsel ajan orkestrasyonu ve Nano Banana 3 tabanlı kesme kâğıt animasyon motoru — tamamı açık kaynak ve yerel öncelikli.',

    'p.zhann.cat': 'Görsel Kanvas & Orkestra',
    'p.zhann.stats': '17 tool · 217/217 test',
    'p.zhann.desc': "Grasshopper ve mimari bubble diagram yaklaşımıyla çoklu ajan akışlarını çizer; 7 hazır şablon, paylaşılabilir #flow URL'leri, .zhann.json içe/dışa aktarım, yetki baloncuklarında MCP X-Ray, ajanlarda Skill Doctor & Find My Skill ve 5 platform derleyicisi tek çatı altında birleşir.",

    'p.cinezhann.cat': 'Film & Animasyon Motoru',
    'p.cinezhann.stats': '8 film · 36 stil · 342/342 test',
    'p.cinezhann.desc': "Nano Banana 3 görsellerinden kodla yapılan kesme kâğıt animasyon film kiti. Katmanlı mekânlar, Three.js 3B kamera motoru, tarayıcıda kendi PNG katmanlarını yükleyip 3B WebM dışa aktarma, OfflineAudioContext -14 LUFS ses mastering ve 36 stil tarifi — API anahtarı şart değil.",

    'p.fms.cat': 'Keşif & Güvenlik',
    'p.fms.stats': '6 tool · 27/27 test',
    'p.fms.desc': "GitHub üzerindeki AI Agent Skill (SKILL.md) depolarını ve hub'ları arar, otomatik risk denetimi yapar, içeriği önizler ve Antigravity, Claude Code, Cursor veya Codex'e tek tıkla kurar.",
    'p.xray.cat': 'Güvenlik & Benchmark',
    'p.xray.stats': '4 tool · 27/27 test',
    'p.xray.desc': 'Tüm ajanlardaki MCP sunucularını denetler: araç başına bağlam token maliyeti, canlı stdio açılış gecikmesi, tool-poisoning enjeksiyonları, gizli Unicode kaçakçılığı ve Context Diet simülasyonu.',
    'p.blackbox.cat': 'Oturum Kaydı',
    'p.blackbox.stats': '4 tool · 29/29 test',
    'p.blackbox.desc': 'Antigravity, Claude Code ve Codex oturumlarını otomatik keşfeder, anahtar ve PII verilerini maskeler, adım adım zaman çizelgesi ve paylaşılabilir tek dosya HTML tekrarları üretir.',
    'p.doctor.cat': 'Tanı & Lint',
    'p.doctor.stats': '4 tool · 26/26 test',
    'p.doctor.desc': 'Çakışan ajan kurallarını, tetikleyici çarpışmalarını, mükerrer skill adlarını, bağlam şişkinliğini, kırık yerel dosya referanslarını ve güvenlik hijyenini tek taramada yakalar.',
    'p.switchboard.cat': 'Profil & Senkron',
    'p.switchboard.stats': '5 tool · 22/22 test',
    'p.switchboard.desc': 'MCP sunucu profillerini yapılandırmayı kaybetmeden açıp kapatır, bağlam token yükünü hesaplar, dry-run farkı gösterir, yedekli atomik geçiş ve 4 ajan arası senkronizasyon sunar.',

    'oss.eyebrow': 'AÇIK KAYNAK · GITHUB',
    'oss.titleStart': 'Tüm depolar,',
    'oss.titleAccent': 'tek bakışta',
    'oss.filterAll': 'Tümü (7)',
    'oss.filterOrchestration': 'Orkestrasyon',
    'oss.filterMedia': 'Film & Medya',
    'oss.filterDiscovery': 'Keşif',
    'oss.filterSecurity': 'Güvenlik & Denetim',
    'oss.filterSession': 'Oturum & Profil',
    'oss.zhann': 'Görsel ajan bubble diyagramı, kör jüri panelleri, plato/gerileme kapıları ve 5 platform derleyicisi.',
    'oss.cinezhann': 'Nano Banana 3 görsellerinden kodla kesme kâğıt animasyon filmler: Three.js, -14 LUFS ses, 36 stil ve 8 örnek film.',
    'oss.fms': 'GitHub SKILL.md araması, otomatik güvenlik denetimi ve 4 ajan için tek tık kurulum.',
    'oss.xray': 'MCP token vergisi ölçümü, stdio gecikme testi, tool-poisoning taraması, SARIF 2.1.0 ve CI bütçe kapısı.',
    'oss.blackbox': 'Otomatik oturum keşfi, gizli veri ve PII temizliği, adım zaman çizelgesi ve bağımsız HTML replay.',
    'oss.doctor': 'Çakışan kural dosyaları, tetikleyici çarpışmaları, kırık referanslar ve skill sağlık puanlaması.',
    'oss.switchboard': 'Tek tık MCP profilleri, dry-run fark önizleme, otomatik geri alma yedekleri ve çapraz ajan eşitleme.',

    'upstream.eyebrow': 'UPSTREAM KATKILAR · MCP EKOSİSTEMİ',
    'upstream.title': 'Ana ekosistem depolarına gönderilen düzeltmeler',
    'upstream.pr1.badge': 'MERGED · v4.30.43',
    'upstream.pr1.desc': 'OAuth onay ekranında Object.prototype scope adlarının güvenli işlenmesi; birleştirildi ve fastmcp v4.30.43 ile yayınlandı.',
    'upstream.pr2.badge': 'OPEN · 3/3 CI GREEN',
    'upstream.pr2.desc': "Proxy JWT yayınlamasında ek ve ön-ekli claim'lerin korumalı token alanlarını (aud, scope, client_id) ezmesini engelleyen güvenlik düzeltmesi.",
    'upstream.pr3.badge': 'OPEN · OFFICIAL SDK',
    'upstream.pr3.desc': "Resmi MCP Apps SDK'sında App kapandığında autoResize ResizeObserver dinleyicisinin otomatik temizlenmesini sağlayan yaşam döngüsü düzeltmesi.",

    'common.copyNpx': 'npx kopyala',
    'common.copyClone': 'git clone',
    'common.liveDemo': 'Canlı Demo',
    'common.live3d': '3B Sahne',
    'common.copy': 'Kopyala',
    'common.copied': 'Kopyalandı!',

    'writing.eyebrow': 'YAZILAR · X ARTICLES',
    'writing.titleStart': 'Üretirken',
    'writing.titleAccent': 'yazdıklarım',
    'writing.sub': 'Araçları tasarlarken karşılaştığım gerçek problemler, mimari tercihler ve açık kaynak lansman notları.',
    'writing.date': 'Aralık 2026',
    'writing.a0.read': '8 dk okuma',
    'writing.a0.desc': "45 haritalık 6.28/10'luk kör denetimden ve 67 revizyonluk MAP_06 maratonundan çıkan 9 ajan döngüsü hatası — ve bunları Permission Bubble'lar, kör jüri duvarları ve API key'siz 5 platform derleyicisiyle çözen zhann'ın mimari hikayesi.",
    'writing.a1.read': '6 dk okuma',
    'writing.a1.desc': 'Bağlam penceresini tüketen MCP sunucuları, görünmeyen tool-poisoning riskleri, denetlenemeyen oturumlar ve çakışan kural dosyaları için geliştirdiğim 4 açık kaynak aracın hikayesi.',
    'writing.a2.read': '5 dk okuma',
    'writing.a2.desc': "Dağınık GitHub depolarında SKILL.md dosyası aramak yerine doğrudan ajan içinden arama, otomatik güvenlik taraması ve tek tık kurulum sunan Find My Skill'in tasarım notları.",
    'writing.readCta': "X'te oku",

    'about.eyebrow': 'HAKKIMDA · İLKELER',
    'about.titleStart': 'Sade araçlar,',
    'about.titleAccent': 'kalıcı mühendislik',
    'about.status': 'AÇIK KAYNAK AKTİF',
    'about.bio1': 'Kodlama ajanlarıyla her gün çalışan bir geliştirici olarak, ekosistemde eksik gördüğüm görünürlük, güvenlik ve profil yönetimi boşluklarını doğrudan çözen açık kaynak araçlar üretiyorum.',
    'about.bio2': 'Her proje aynı temel disiplinle doğuyor: harici sunucuya bağımlı olmadan kullanıcının makinesinde çalışmak, tek bir TypeScript paketinden hem etkileşimli MCP App arayüzü hem de temiz bir CLI sunmak ve her iddiayı gerçek testlerle doğrulamak.',
    'about.m1k': 'Konum',
    'about.m1v': 'Türkiye · Uzaktan',
    'about.m2k': 'Odak',
    'about.m2v': 'AI Agent Tooling & MCP Apps',
    'about.m3k': 'Ekosistem',
    'about.m4k': 'Diller',
    'about.m4v': 'Türkçe · İngilizce',
    'about.p1t': 'Önce güvenlik',
    'about.p1d': 'Güvenlik sonradan eklenen bir katman değil; her skill kurulumu risk taramasından, her oturum kaydı otomatik gizli veri maskelemeden geçer.',
    'about.p2t': 'Yerel öncelikli, sıfır telemetri',
    'about.p2d': 'Tüm yapılandırmalar, analizler ve oturum günlükleri yalnızca makinenizde işlenir. Arka planda veri toplayan sunucu veya izleyici yoktur.',
    'about.p3t': 'Testli ve gerçek kurulumda doğrulanmış',
    'about.p3d': 'Her depo Vitest birim testleriyle, gerçek ajan konfigürasyonlarıyla ve tek komutluk dağıtım akışıyla doğrulanarak yayınlanır.',
    'about.s1': 'Geliştirme',
    'about.s2': 'Ajan & MCP',
    'about.s3': 'Güvenlik & Altyapı',

    'numbers.eyebrow': 'ÖLÇÜLEBİLİR ÇIKTILAR',
    'numbers.titleStart': 'Rakamlarla',
    'numbers.titleAccent': 'ekosistem',
    'numbers.c1t': 'MCP Tool & Test Dağılımı',
    'numbers.c2t': 'Çapraz Ajan Uyumluluk Matrisi',
    'numbers.native': 'Yerel',
    'numbers.toolCol': 'Araç',
    'numbers.c3t': 'Gerçek Çalışma Ölçümleri',
    'numbers.verified': 'Doğrulanmış',
    'numbers.k1': 'oturum tarama',
    'numbers.k1s': '0.14sn · Agent Blackbox',
    'numbers.k2': 'yerel skill denetimi',
    'numbers.k3': 'yeşil otomatik test',
    'numbers.k3s': '7 depo · %100 geçiş',
    'numbers.k4': 'harici telemetri',
    'numbers.k4s': '%100 yerel çalışma',
    'numbers.c4t': 'Tek Paket, Çoklu Yüzey',
    'numbers.s1': 'Tek dosyalı etkileşimli SEP-1865 MCP App arayüzü',
    'numbers.s2': 'Bağımlılıksız, paketlenmiş evrensel stdio MCP sunucusu',
    'numbers.s3': 'Kurulum gerektirmeyen doğrudan terminal komutu',
    'numbers.s4': 'Otomatik derleme, tip kontrolü ve Vitest doğrulaması',

    'contact.eyebrow': 'İLETİŞİM · İŞ BİRLİĞİ',
    'contact.titleStart': 'Birlikte bir şey',
    'contact.titleAccent': 'inşa edelim',
    'contact.titleEnd': 'mi',
    'contact.desc': 'Yeni bir ajan aracı fikri, açık kaynak iş birliği, PR ya da yalnızca MCP ekosistemi üzerine sohbet için her zaman ulaşabilirsin.',
    'contact.suiteSub': '7 Açık Kaynak Repo',
    'contact.prTitle': 'Katkı / PR',

    'footer.live': 'açık kaynak',
    'footer.bio': 'AI kodlama ajanları için yerel öncelikli MCP App eklentileri ve güvenlik araçları.',
    'footer.colSite': 'Site',
    'footer.colTools': 'Araçlar',
    'footer.colWriting': 'Yazılar',
    'footer.dotStrip': 'noktaya dokun, yukarı çıkalım',
    'footer.top': 'Yukarı',
    'clock.prefix': "İstanbul'da şu an"
  },
  en: {
    'meta.title': 'Oğuzhan Yıldırım — AI Agent Tooling & MCP Apps',
    'nav.skip': 'Skip to content',
    'nav.projects': 'Projects',
    'nav.openSource': 'Open Source',
    'nav.writing': 'Writing',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.metrics': 'Numbers',

    'hero.note': 'building open-source & open to collabs',
    'hero.titleStart': 'Building what agents',
    'hero.titleAccent': 'miss',
    'hero.lead': 'I build local-first MCP App plugins, security auditors, and developer tooling for Antigravity, Claude Code, Cursor, and Codex.',
    'hero.ctaPrimary': 'Explore projects',
    'hero.ctaSecondary': 'Get in touch',
    'hero.metric1': 'open-source tools',
    'hero.metric2': 'tests passing',
    'hero.metric3': 'MCP tools',
    'hero.metric4': 'agents supported',

    'projects.eyebrow': 'SELECTED WORK · 2026',
    'projects.titleStart': 'Seven tools, one',
    'projects.titleAccent': 'ecosystem',
    'projects.sub': 'Interactive SEP-1865 MCP App plugins, visual multi-agent orchestration, and a Nano Banana 3 cut-paper film engine — all local-first and open source.',

    'p.zhann.cat': 'Visual Canvas & Conductor',
    'p.zhann.stats': '17 tools · 217/217 tests',
    'p.zhann.desc': 'Design multi-agent workflows as visual bubble diagrams with 7 templates, shareable #flow URLs, .zhann.json import/export, blind judge panels, score gates, and zero-API-key compilation across 5 coding agents.',

    'p.cinezhann.cat': 'Film & Animation Engine',
    'p.cinezhann.stats': '8 films · 36 styles · 342/342 tests',
    'p.cinezhann.desc': 'Cut-paper animated films made with code from Nano Banana 3 pictures. Deterministic Three.js camera & pose rig, browser custom PNG layer stack + 3D orbit WebM export, -14 LUFS audio mastering, and 36 style recipes — no API key required.',

    'p.fms.cat': 'Discovery & Security',
    'p.fms.stats': '6 tools · 27/27 tests',
    'p.fms.desc': 'Search GitHub repositories and multi-skill hubs for SKILL.md files, run automated security risk audits, preview instructions, and install in one click across Antigravity, Claude Code, Cursor, and Codex.',
    'p.xray.cat': 'Security & Benchmarks',
    'p.xray.stats': '4 tools · 27/27 tests',
    'p.xray.desc': 'Inspect and benchmark every configured MCP server: per-tool token tax, live stdio startup latency, tool-poisoning prompt-injection scans, hidden Unicode detection, and Context Diet simulation.',
    'p.blackbox.cat': 'Flight Recorder',
    'p.blackbox.stats': '4 tools · 29/29 tests',
    'p.blackbox.desc': 'Auto-discover local Antigravity, Claude Code, and Codex sessions, scrub secrets and PII automatically, inspect interactive tool timelines, and export standalone shareable HTML replays.',
    'p.doctor.cat': 'Diagnostics & Lint',
    'p.doctor.stats': '4 tools · 26/26 tests',
    'p.doctor.desc': 'Catch conflicting agent rules, skill trigger collisions, duplicate names, context token bloat, broken local file references, and security hygiene issues in a single diagnostic pass.',
    'p.switchboard.cat': 'Profiles & Sync',
    'p.switchboard.stats': '5 tools · 22/22 tests',
    'p.switchboard.desc': 'Toggle MCP server profiles without losing configs, estimate context-token overhead, preview dry-run diffs, apply atomically with rollback backups, and sync across all 4 coding agents.',

    'oss.eyebrow': 'OPEN SOURCE · GITHUB',
    'oss.titleStart': 'Every repo,',
    'oss.titleAccent': 'at a glance',
    'oss.filterAll': 'All (7)',
    'oss.filterOrchestration': 'Orchestration',
    'oss.filterMedia': 'Film & Media',
    'oss.filterDiscovery': 'Discovery',
    'oss.filterSecurity': 'Security & Audit',
    'oss.filterSession': 'Session & Profile',
    'oss.zhann': 'Visual agent bubble diagrams, blind judge panels, plateau/regression score gates, and a 5-host compiler.',
    'oss.cinezhann': 'Cut-paper animated films made with code from Nano Banana 3 pictures: Three.js, -14 LUFS audio, 36 styles, and 8 example films.',
    'oss.fms': 'GitHub SKILL.md discovery, automated security risk audit, and 1-click install across 4 agents.',
    'oss.xray': 'Per-tool MCP token tax, live stdio latency benchmarks, tool-poisoning audit, and Context Diet plans.',
    'oss.blackbox': 'Local session discovery, automatic secret & PII redaction, tool timeline, and standalone HTML replay.',
    'oss.doctor': 'Conflicting rule files, skill trigger collisions, broken references, and skill health grading.',
    'oss.switchboard': 'One-click MCP profiles, dry-run diff previews, atomic rollback backups, and cross-agent sync.',

    'upstream.eyebrow': 'UPSTREAM CONTRIBUTIONS · MCP ECOSYSTEM',
    'upstream.title': 'Fixes shipped to core ecosystem repositories',
    'upstream.pr1.badge': 'MERGED · v4.30.43',
    'upstream.pr1.desc': 'Safe rendering of Object.prototype scope names on the OAuth consent screen — merged and released live in fastmcp v4.30.43.',
    'upstream.pr2.badge': 'OPEN · 3/3 CI GREEN',
    'upstream.pr2.desc': 'Security fix preventing additional and prefixed claims from overwriting protected proxy JWT claims (aud, scope, client_id).',
    'upstream.pr3.badge': 'OPEN · OFFICIAL SDK',
    'upstream.pr3.desc': 'Lifecycle fix automatically cleaning up the autoResize ResizeObserver when an official MCP Apps SDK App instance closes.',

    'common.copyNpx': 'copy npx',
    'common.copyClone': 'git clone',
    'common.liveDemo': 'Live Demo',
    'common.live3d': '3D Stage',
    'common.copy': 'Copy',
    'common.copied': 'Copied!',

    'writing.eyebrow': 'WRITING · X ARTICLES',
    'writing.titleStart': 'Notes from',
    'writing.titleAccent': 'building',
    'writing.sub': 'Real problems encountered while shipping agent tooling, architectural trade-offs, and open-source release notes.',
    'writing.date': 'December 2026',
    'writing.a0.read': '8 min read',
    'writing.a0.desc': 'Nine real agent-loop failure modes uncovered by a brutal 6.28/10 blind audit of 45 3D arenas and a 67-revision marathon — and how zhann solves them with Permission Bubbles, blind judge panels, and zero-API-key compilation across 5 coding agents.',
    'writing.a1.read': '6 min read',
    'writing.a1.desc': 'The architecture story behind 4 open-source MCP Apps built to solve MCP context bloat, tool-poisoning risks, opaque session logs, and conflicting rule files.',
    'writing.a2.read': '5 min read',
    'writing.a2.desc': 'Design notes behind Find My Skill — searching GitHub for SKILL.md repos, running automated security risk checks, and installing skills in one click inside your agent.',
    'writing.readCta': 'Read on X',

    'about.eyebrow': 'ABOUT · PRINCIPLES',
    'about.titleStart': 'Focused tools,',
    'about.titleAccent': 'durable engineering',
    'about.status': 'OPEN SOURCE ACTIVE',
    'about.bio1': 'Working daily alongside AI coding agents, I build open-source tools that directly close the visibility, security, and configuration gaps across modern agent ecosystems.',
    'about.bio2': 'Every repository follows the same discipline: run completely local with zero external dependencies, ship both an interactive MCP App UI and a clean CLI from one TypeScript package, and verify every behavior against real setups.',
    'about.m1k': 'Location',
    'about.m1v': 'Turkey · Remote',
    'about.m2k': 'Focus',
    'about.m2v': 'AI Agent Tooling & MCP Apps',
    'about.m3k': 'Ecosystem',
    'about.m4k': 'Languages',
    'about.m4v': 'Turkish · English',
    'about.p1t': 'Security first',
    'about.p1d': 'Security is never bolted on afterward — every skill install runs through risk auditing and every session replay passes automatic secret redaction.',
    'about.p2t': 'Local-first, zero telemetry',
    'about.p2d': 'All configs, benchmarks, and transcripts stay strictly on your machine. No background tracking, no hosted servers, no silent uploads.',
    'about.p3t': 'Tested & verified on real setups',
    'about.p3d': 'Every repository ships with passing Vitest suites, real cross-agent config verification, and one-command npx delivery.',
    'about.s1': 'Engineering',
    'about.s2': 'Agents & MCP',
    'about.s3': 'Security & Infra',

    'numbers.eyebrow': 'MEASURED OUTPUT',
    'numbers.titleStart': 'The ecosystem',
    'numbers.titleAccent': 'in numbers',
    'numbers.c1t': 'MCP Tools & Tests Breakdown',
    'numbers.c2t': 'Cross-Agent Compatibility Matrix',
    'numbers.native': 'Native',
    'numbers.toolCol': 'Tool',
    'numbers.c3t': 'Real Runtime Benchmarks',
    'numbers.verified': 'Verified',
    'numbers.k1': 'sessions scanned',
    'numbers.k1s': '0.14s · Agent Blackbox',
    'numbers.k2': 'local skills audited',
    'numbers.k3': 'passing automated tests',
    'numbers.k3s': '7 repos · 100% green',
    'numbers.k4': 'external telemetry',
    'numbers.k4s': '100% local execution',
    'numbers.c4t': 'One Package, Every Surface',
    'numbers.s1': 'Single-file interactive SEP-1865 MCP App UI',
    'numbers.s2': 'Zero-dependency bundled universal stdio MCP server',
    'numbers.s3': 'Zero-install terminal execution via npx',
    'numbers.s4': 'Automated build, type-check, and Vitest CI workflow',

    'contact.eyebrow': 'CONTACT · COLLABORATE',
    'contact.titleStart': 'Want to',
    'contact.titleAccent': 'build',
    'contact.titleEnd': 'something together',
    'contact.desc': 'Always open to new agent-tooling ideas, open-source collaborations, pull requests, or a quick conversation about the MCP ecosystem.',
    'contact.suiteSub': '7 Open Source Repos',
    'contact.prTitle': 'Contribute / PR',

    'footer.live': 'open source',
    'footer.bio': 'Local-first MCP App plugins and security tooling for AI coding agents.',
    'footer.colSite': 'Site',
    'footer.colTools': 'Tools',
    'footer.colWriting': 'Writing',
    'footer.dotStrip': 'tap a dot, back to the top',
    'footer.top': 'Top',
    'clock.prefix': 'Istanbul right now'
  }
};

const state = {
  lang: 'tr',
  theme: document.documentElement.getAttribute('data-theme') || 'dark',
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
};

/* ==========================================================================
   1. Bilingual TR | EN Engine
   ========================================================================== */
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.tr[key] || key;
}

function applyLanguage(lang, persist = true) {
  state.lang = lang === 'en' ? 'en' : 'tr';
  document.documentElement.setAttribute('lang', state.lang);
  document.title = t('meta.title');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated) el.textContent = translated;
  });

  document.querySelectorAll('[data-lang-set]').forEach((btn) => {
    const active = btn.getAttribute('data-lang-set') === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  updateIstanbulClock();

  if (persist) {
    try {
      localStorage.setItem('oy_lang', state.lang);
    } catch {
      /* ignore storage restrictions */
    }
  }
}

function initLanguage() {
  let initial = 'tr';
  try {
    const saved = localStorage.getItem('oy_lang');
    if (saved === 'en' || saved === 'tr') initial = saved;
  } catch {
    /* ignore */
  }
  applyLanguage(initial, false);

  document.querySelectorAll('[data-lang-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-set'));
    });
  });
}

/* ==========================================================================
   2. Dark / Light Theme Toggle
   ========================================================================== */
function applyTheme(theme, persist = true) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', state.theme === 'light' ? '#F5F0E6' : '#080A0F');
  }

  if (persist) {
    try {
      localStorage.setItem('oy_theme', state.theme);
    } catch {
      /* ignore */
    }
  }
}

function initTheme() {
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  });
}

/* ==========================================================================
   3. Sticky Header, Scroll-Spy & Mobile Drawer
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const spyDot = document.getElementById('scroll-spy-dot');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute('data-section')))
    .filter(Boolean);

  let activeSectionId = '';
  let dotPulseTimer = null;

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visible.length) return;
        const nextId = visible[0].target.id;
        if (nextId === activeSectionId) return;
        activeSectionId = nextId;

        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('data-section') === nextId);
        });

        if (spyDot) {
          spyDot.classList.add('is-pulsing');
          clearTimeout(dotPulseTimer);
          dotPulseTimer = setTimeout(() => spyDot.classList.remove('is-pulsing'), 520);
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // Mobile drawer
  const menuBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    const closeDrawer = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    };

    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      drawer.hidden = open;
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });
  }

  // Smooth scroll-to-top buttons
  document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
    });
  });
}

/* ==========================================================================
   4. Scroll Reveal Animations (.rv -> .rv.in)
   ========================================================================== */
function initScrollReveal() {
  const nodes = Array.from(document.querySelectorAll('.rv'));
  if (!nodes.length) return;

  if (state.reducedMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. Open Source Catalog Category Filters
   ========================================================================== */
function initRepoFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
  const rows = Array.from(document.querySelectorAll('.repo-row[data-category]'));
  if (!buttons.length || !rows.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      rows.forEach((row) => {
        const match = filter === 'all' || row.getAttribute('data-category') === filter;
        row.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* ==========================================================================
   6. Copy to Clipboard + Toast Feedback
   ========================================================================== */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      try {
        await copyText(value);
      } catch {
        return;
      }

      btn.classList.add('is-copied');
      const labelEl = btn.querySelector('.copy-label') || (btn.classList.contains('icon-copy-btn') ? btn.querySelector('span') : null);
      const origKey = labelEl ? labelEl.getAttribute('data-i18n') : null;
      if (labelEl) labelEl.textContent = t('common.copied');

      showToast(`${t('common.copied')}  ${value.length > 42 ? `${value.slice(0, 42)}…` : value}`);

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('is-copied');
        if (labelEl && origKey) labelEl.textContent = t(origKey);
      }, 1700);
    });
  });
}

/* ==========================================================================
   7. Live GitHub API Star Count Hydration (graceful + cached)
   ========================================================================== */
function applyStarMap(starMap) {
  document.querySelectorAll('[data-repo-stars]').forEach((badge) => {
    const repo = badge.getAttribute('data-repo-stars');
    const countEl = badge.querySelector('.star-count');
    if (!countEl || !repo || !(repo in starMap)) return;
    countEl.textContent = String(starMap[repo]);
  });
}

async function hydrateGitHubStars() {
  const CACHE_KEY = 'oy_gh_stars_v1';
  const CACHE_TTL = 10 * 60 * 1000;

  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && Date.now() - cached.ts < CACHE_TTL && cached.stars) {
        applyStarMap(cached.stars);
        return;
      }
    }
  } catch {
    /* ignore sessionStorage errors */
  }

  try {
    const response = await fetch('https://api.github.com/users/oguzhan-yildirim/repos?per_page=100', {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) return;
    const repos = await response.json();
    if (!Array.isArray(repos)) return;

    const starMap = {};
    repos.forEach((repo) => {
      if (repo && typeof repo.name === 'string' && typeof repo.stargazers_count === 'number') {
        starMap[repo.name] = repo.stargazers_count;
      }
    });

    applyStarMap(starMap);

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), stars: starMap }));
    } catch {
      /* ignore */
    }
  } catch {
    /* graceful offline / rate-limit fallback */
  }
}

/* ==========================================================================
   8. Live Istanbul / Turkey Clock
   ========================================================================== */
function updateIstanbulClock() {
  const el = document.getElementById('istanbul-clock');
  if (!el) return;
  try {
    const formatter = new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    el.textContent = `${t('clock.prefix')} ${formatter.format(new Date())}`;
  } catch {
    el.textContent = `${t('clock.prefix')} --:--`;
  }
}

function initClock() {
  updateIstanbulClock();
  setInterval(updateIstanbulClock, 15000);
}

/* ==========================================================================
   9. Interactive Hero Particle Constellation Canvas (#field)
   ========================================================================== */
function initHeroField() {
  const canvas = document.getElementById('field');
  const hero = document.getElementById('hero');
  if (!canvas || !hero) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let isVisible = true;
  let rafId = null;

  const pointer = { x: -9999, y: -9999, active: false };

  function seedParticles() {
    const count = Math.max(36, Math.min(82, Math.floor((width * height) / 14500)));
    particles = Array.from({ length: count }, () => {
      const roll = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.1 + Math.random() * 1.45,
        warm: roll < 0.22,
        sky: roll >= 0.22 && roll < 0.36
      };
    });
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
    if (state.reducedMotion) drawFrame();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const isLight = state.theme === 'light';
    const baseRgb = isLight ? '23, 22, 20' : '226, 232, 240';
    const accentRgb = isLight ? '212, 101, 59' : '232, 116, 59';
    const skyRgb = isLight ? '2, 132, 199' : '56, 189, 248';
    const maxDist = 132;
    const pointerRadius = 155;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (!state.reducedMotion) {
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < pointerRadius) {
            const push = ((pointerRadius - dist) / pointerRadius) * 0.09;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        p.vx *= 0.985;
        p.vy *= 0.985;
        // Keep soft ambient drift
        if (Math.hypot(p.vx, p.vy) < 0.12) {
          p.vx += (Math.random() - 0.5) * 0.025;
          p.vy += (Math.random() - 0.5) * 0.025;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      // Draw links to neighbors
      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < maxDist) {
          const alpha = (1 - d / maxDist) * (isLight ? 0.13 : 0.14);
          ctx.strokeStyle = p.warm || q.warm ? `rgba(${accentRgb}, ${alpha * 1.15})` : `rgba(${baseRgb}, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Pointer highlight
      let proximity = 0;
      if (pointer.active) {
        const pd = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (pd < pointerRadius) proximity = 1 - pd / pointerRadius;
      }

      const radius = p.r + proximity * 1.8;
      let fill;
      if (proximity > 0.15) {
        fill = `rgba(${accentRgb}, ${0.42 + proximity * 0.55})`;
      } else if (p.warm) {
        fill = `rgba(${accentRgb}, ${isLight ? 0.45 : 0.55})`;
      } else if (p.sky) {
        fill = `rgba(${skyRgb}, ${isLight ? 0.42 : 0.5})`;
      } else {
        fill = `rgba(${baseRgb}, ${isLight ? 0.28 : 0.34})`;
      }

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!isVisible || state.reducedMotion) return;
    drawFrame();
    rafId = requestAnimationFrame(loop);
  }

  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  });

  hero.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  if ('IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !state.reducedMotion && !rafId) {
          rafId = requestAnimationFrame(loop);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.02 }
    );
    heroObs.observe(hero);
  }

  const heroThemeObs = new MutationObserver(() => {
    if (state.reducedMotion) drawFrame();
  });
  heroThemeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('resize', resize);
  resize();
  if (!state.reducedMotion) {
    rafId = requestAnimationFrame(loop);
  }
}

/* ==========================================================================
   10. Interactive Dot-Matrix Scroll-to-Top Strip (#dot-strip)
   ========================================================================== */
function initDotMatrixStrip() {
  const strip = document.getElementById('dot-strip');
  const canvas = document.getElementById('dot-matrix');
  if (!strip || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const pointer = { x: -999, y: -999, active: false };

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const gap = 14;
    const isLight = state.theme === 'light';
    const baseRgb = isLight ? '23, 22, 20' : '148, 160, 180';
    const accentRgb = isLight ? '212, 101, 59' : '232, 116, 59';

    for (let y = gap / 2; y < height; y += gap) {
      for (let x = gap / 2; x < width; x += gap) {
        let boost = 0;
        if (pointer.active) {
          const d = Math.hypot(x - pointer.x, y - pointer.y);
          if (d < 110) boost = 1 - d / 110;
        }
        const r = 1.25 + boost * 2.1;
        ctx.fillStyle = boost > 0.08
          ? `rgba(${accentRgb}, ${0.25 + boost * 0.72})`
          : `rgba(${baseRgb}, ${isLight ? 0.16 : 0.22})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function resize() {
    const rect = strip.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  strip.addEventListener('pointermove', (event) => {
    const rect = strip.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
    draw();
  });

  strip.addEventListener('pointerleave', () => {
    pointer.active = false;
    draw();
  });

  strip.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
  });

  // Redraw when theme attribute toggles
  const themeObserver = new MutationObserver(draw);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('resize', resize);
  resize();
}

/* ==========================================================================
   Boot
   ========================================================================== */
initLanguage();
initTheme();
initNavigation();
initScrollReveal();
initRepoFilters();
initCopyButtons();
initClock();
initHeroField();
initDotMatrixStrip();
hydrateGitHubStars();
