// ─────────────────────────────────────────────────────────────────
// i18n dictionary — Airdrop Empire
// EN · 中文 · 한국어 · 日本語 · Türkçe · Tiếng Việt
// ─────────────────────────────────────────────────────────────────

export type Lang = 'en' | 'zh' | 'ko' | 'ja' | 'tr' | 'vi'

export const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: 'en', label: 'English',   native: 'English'    },
  { code: 'zh', label: 'Chinese',   native: '中文'        },
  { code: 'ko', label: 'Korean',    native: '한국어'       },
  { code: 'ja', label: 'Japanese',  native: '日本語'       },
  { code: 'tr', label: 'Turkish',   native: 'Türkçe'     },
  { code: 'vi', label: 'Vietnamese',native: 'Tiếng Việt' },
]

type Dict = Record<string, Record<Lang, string>>

export const dict: Dict = {
  // ── Brand / Nav ──────────────────────────────────────────────
  'brand.tagline': {
    en: 'Be a native of the digital world',
    zh: '争做数字世界的原住民',
    ko: '디지털 세계의 원주민이 되자',
    ja: 'デジタル世界のネイティブを目指す',
    tr: 'Dijital dünyanın yerlisi olalım',
    vi: 'Trở thành cư dân bản địa của thế giới số',
  },
  'nav.discover':   { en: 'Discover',  zh: '发现',     ko: '탐색',     ja: '探索',      tr: 'Keşfet',  vi: 'Khám phá' },
  'nav.score':      { en: 'Score',     zh: '潜力分',   ko: '점수',     ja: 'スコア',    tr: 'Skor',    vi: 'Điểm số' },
  'nav.radar':      { en: 'Radar',     zh: '雷达',     ko: '레이더',   ja: 'レーダー',  tr: 'Radar',   vi: 'Radar' },
  'nav.wallet':     { en: 'Wallet',    zh: '钱包',     ko: '지갑',     ja: 'ウォレット', tr: 'Cüzdan',  vi: 'Ví' },
  'nav.vc':         { en: 'VC Hub',    zh: 'VC 中心',  ko: 'VC 허브',  ja: 'VCハブ',    tr: 'VC Merkezi', vi: 'Trung tâm VC' },
  'nav.api':        { en: 'API',       zh: 'API',      ko: 'API',      ja: 'API',        tr: 'API',     vi: 'API' },
  'nav.pricing':    { en: 'Pricing',   zh: '定价',     ko: '요금제',   ja: '料金',       tr: 'Fiyatlar', vi: 'Bảng giá' },
  'nav.signin':     { en: 'Sign in',   zh: '登录',     ko: '로그인',   ja: 'ログイン',   tr: 'Giriş',   vi: 'Đăng nhập' },
  'nav.launch':     { en: 'Launch terminal', zh: '启动终端', ko: '터미널 실행', ja: 'ターミナル起動', tr: 'Terminali aç', vi: 'Mở terminal' },

  // ── Hero ─────────────────────────────────────────────────────
  'hero.live': {
    en: 'Live · {n} active campaigns',
    zh: '实时 · {n} 个活跃空投',
    ko: '실시간 · {n}개 활성 캠페인',
    ja: 'ライブ · {n} 件のアクティブキャンペーン',
    tr: 'Canlı · {n} aktif kampanya',
    vi: 'Trực tiếp · {n} chiến dịch đang chạy',
  },
  'hero.title.l1': {
    en: 'The operating system',
    zh: 'Web3 空投的',
    ko: 'Web3 에어드롭의',
    ja: 'Web3エアドロップの',
    tr: 'Web3 airdrop için',
    vi: 'Hệ điều hành cho',
  },
  'hero.title.l2': {
    en: 'for',
    zh: '操作系统',
    ko: '운영체제',
    ja: 'オペレーティングシステム',
    tr: 'işletim sistemi',
    vi: 'airdrop',
  },
  'hero.title.accent': {
    en: 'Web3 airdrops.',
    zh: '基础设施。',
    ko: '인프라.',
    ja: 'インフラ。',
    tr: 'altyapı.',
    vi: 'Web3.',
  },
  'hero.sub': {
    en: 'Real-time discovery, institutional-grade scoring, wallet intelligence, and an API infrastructure layer trusted by funds, exchanges, and the operators behind the biggest airdrops in crypto.',
    zh: '实时发现、机构级评分、钱包情报，以及被基金、交易所与顶级运营团队信赖的 API 基础设施层。',
    ko: '실시간 발굴, 기관급 스코어링, 지갑 인텔리전스, 그리고 펀드·거래소·최상위 운영자들이 신뢰하는 API 인프라 레이어.',
    ja: 'リアルタイム発見、機関グレードのスコアリング、ウォレット・インテリジェンス、そしてファンド・取引所・トップオペレーターが信頼するAPIインフラ層。',
    tr: 'Gerçek zamanlı keşif, kurumsal seviyede puanlama, cüzdan istihbaratı ve fonların, borsaların ve en büyük airdroplerin arkasındaki operatörlerin güvendiği API altyapı katmanı.',
    vi: 'Khám phá theo thời gian thực, chấm điểm cấp tổ chức, trí tuệ ví, và lớp hạ tầng API được các quỹ, sàn giao dịch và đội ngũ vận hành hàng đầu tin dùng.',
  },
  'hero.cta.primary':   { en: 'Open the terminal', zh: '打开终端',   ko: '터미널 열기', ja: 'ターミナルを開く', tr: 'Terminali aç', vi: 'Mở terminal' },
  'hero.cta.secondary': { en: 'Get the API',       zh: '获取 API',  ko: 'API 받기',    ja: 'APIを取得',       tr: 'API al',       vi: 'Lấy API' },
  'hero.cta.tertiary':  { en: 'VC intelligence hub', zh: 'VC 情报中心', ko: 'VC 인텔리전스 허브', ja: 'VCインテリジェンスハブ', tr: 'VC istihbarat merkezi', vi: 'Trung tâm tình báo VC' },

  'kpi.funding':  { en: 'Tracked funding',   zh: '追踪融资',     ko: '추적 자금',   ja: '追跡資金',     tr: 'İzlenen finansman', vi: 'Vốn theo dõi' },
  'kpi.active':   { en: 'Active campaigns',  zh: '活跃项目',     ko: '활성 캠페인', ja: 'アクティブ',   tr: 'Aktif kampanya',    vi: 'Chiến dịch hoạt động' },
  'kpi.claim':    { en: 'Claimable now',     zh: '可领取',       ko: '청구 가능',   ja: '請求可能',     tr: 'Talep edilebilir',  vi: 'Có thể nhận' },
  'kpi.tier1':    { en: 'Tier-1 projects',   zh: '一线项目',     ko: '티어 1 프로젝트', ja: 'Tier-1プロジェクト', tr: 'Tier-1 projeler',   vi: 'Dự án Tier-1' },

  'tape.title': {
    en: 'Live tape · top potential plays',
    zh: '实时行情 · 高潜力机会',
    ko: '실시간 테이프 · 최고 잠재력 플레이',
    ja: 'ライブテープ · 最高ポテンシャル銘柄',
    tr: 'Canlı şerit · en yüksek potansiyel',
    vi: 'Bảng tin trực tiếp · cơ hội tiềm năng nhất',
  },

  // ── Leaderboard ──────────────────────────────────────────────
  'lb.eyebrow': { en: 'Potential Score Engine', zh: '潜力分引擎',     ko: '잠재력 점수 엔진', ja: 'ポテンシャルスコア・エンジン', tr: 'Potansiyel Skor Motoru', vi: 'Bộ máy Điểm Tiềm năng' },
  'lb.title':   { en: 'The benchmark for airdrop alpha', zh: '空投 Alpha 的行业基准', ko: '에어드롭 알파의 기준', ja: 'エアドロップ・アルファのベンチマーク', tr: 'Airdrop alfası için kıyaslama', vi: 'Tiêu chuẩn alpha cho airdrop' },
  'lb.sub': {
    en: 'A composite 0–100 score blending funding, social capital, task density, and lifecycle stage. Built to become the industry standard.',
    zh: '融合融资规模、社交资本、任务密度与生命周期阶段的 0–100 复合评分。打造成为行业标准。',
    ko: '자금, 소셜 자본, 작업 밀도, 라이프사이클 단계를 결합한 0–100 종합 점수. 업계 표준이 될 설계.',
    ja: '資金調達、ソーシャル資本、タスク密度、ライフサイクル段階を統合した0–100の複合スコア。業界標準を目指して構築。',
    tr: 'Finansman, sosyal sermaye, görev yoğunluğu ve yaşam döngüsünü birleştiren 0–100 bileşik skor. Endüstri standardı olmak için tasarlandı.',
    vi: 'Điểm tổng hợp 0–100 kết hợp gọi vốn, vốn xã hội, mật độ nhiệm vụ và giai đoạn vòng đời. Được xây dựng để trở thành tiêu chuẩn ngành.',
  },
  'lb.seeAll':   { en: 'See full ranking',  zh: '查看完整排名',   ko: '전체 순위 보기',   ja: '完全ランキング',   tr: 'Tam sıralamayı gör',  vi: 'Xem xếp hạng đầy đủ' },
  'col.funding': { en: 'Funding',           zh: '融资',           ko: '자금',             ja: '資金',             tr: 'Finansman',           vi: 'Vốn' },
  'col.xscore':  { en: 'X score',           zh: 'X 分数',         ko: 'X 점수',           ja: 'Xスコア',          tr: 'X skoru',             vi: 'Điểm X' },
  'col.openTasks': { en: 'Open tasks',      zh: '开放任务',       ko: '열린 작업',         ja: '公開タスク',       tr: 'Açık görevler',       vi: 'Nhiệm vụ mở' },
  'col.updated': { en: 'Updated {t}',       zh: '更新于 {t}',     ko: '{t} 업데이트',     ja: '{t} 更新',         tr: '{t} güncellendi',     vi: 'Cập nhật {t}' },
  'cta.participate': { en: 'Participate',   zh: '立即参与',       ko: '참여하기',         ja: '参加する',         tr: 'Katıl',               vi: 'Tham gia' },

  // ── Discovery ────────────────────────────────────────────────
  'dc.eyebrow': { en: 'Discovery Engine', zh: '发现引擎',         ko: '디스커버리 엔진',   ja: 'ディスカバリーエンジン', tr: 'Keşif Motoru',         vi: 'Bộ máy Khám phá' },
  'dc.title':   { en: '3 seconds to your next high-conviction play', zh: '3 秒锁定你的下一个高确信机会', ko: '3초 안에 다음 고확신 플레이로', ja: '3秒で次の高確信プレイへ', tr: 'Sonraki yüksek güvenli hamleye 3 saniye', vi: '3 giây đến cơ hội đặt cược tiếp theo' },
  'dc.sub': {
    en: 'Filter across 1,000+ tracked campaigns by lifecycle, reward type, task surface, and chain — with potential score baked in.',
    zh: '在 1,000+ 个追踪项目中，按生命周期、奖励类型、任务、链筛选——内置潜力分。',
    ko: '1,000개 이상의 캠페인을 라이프사이클, 보상 유형, 작업 표면, 체인 기준으로 필터링 — 잠재력 점수 내장.',
    ja: '1,000以上の追跡キャンペーンをライフサイクル・報酬タイプ・タスク・チェーンで絞り込み — ポテンシャルスコア内蔵。',
    tr: "1.000+ kampanyayı yaşam döngüsü, ödül türü, görev yüzeyi ve zincire göre filtreleyin — potansiyel skoru dahil.",
    vi: 'Lọc 1.000+ chiến dịch theo vòng đời, loại phần thưởng, nhiệm vụ và chain — đã tích hợp điểm tiềm năng.',
  },
  'flt.all':   { en: 'All',         zh: '全部',     ko: '전체',     ja: 'すべて',   tr: 'Hepsi',   vi: 'Tất cả' },
  'flt.live':  { en: 'Live',        zh: '进行中',   ko: '진행 중',  ja: '進行中',   tr: 'Canlı',   vi: 'Trực tiếp' },
  'flt.claim': { en: 'Claimable',   zh: '可领取',   ko: '청구 가능', ja: '請求可能', tr: 'Talep',   vi: 'Có thể nhận' },
  'flt.dist':  { en: 'Distributed', zh: '已发放',   ko: '배포됨',   ja: '配布済み', tr: 'Dağıtıldı', vi: 'Đã phát' },
  'flt.searchPh': { en: 'Search projects', zh: '搜索项目', ko: '프로젝트 검색', ja: 'プロジェクト検索', tr: 'Proje ara', vi: 'Tìm dự án' },
  'flt.anyTask': { en: 'Any task',  zh: '所有任务', ko: '모든 작업', ja: '全タスク', tr: 'Tüm görevler', vi: 'Mọi nhiệm vụ' },
  'sort.score':  { en: 'Score',     zh: '潜力分',   ko: '점수',     ja: 'スコア',   tr: 'Skor',    vi: 'Điểm' },
  'sort.funding':{ en: 'Funding',   zh: '融资',     ko: '자금',     ja: '資金',     tr: 'Finansman', vi: 'Vốn' },
  'sort.social': { en: 'Social',    zh: '社交',     ko: '소셜',     ja: 'ソーシャル', tr: 'Sosyal', vi: 'Xã hội' },
  'sort.recent': { en: 'Recent',    zh: '最新',     ko: '최신',     ja: '最新',     tr: 'Son',     vi: 'Gần nhất' },
  'flt.show':    { en: 'Show {n}',  zh: '显示 {n}', ko: '{n}개 표시', ja: '{n} 件表示', tr: '{n} göster', vi: 'Hiện {n}' },
  'dc.showing':  { en: 'Showing {n} of {total} tracked airdrops', zh: '当前显示 {n} / 共 {total} 个项目', ko: '{total}개 중 {n}개 표시', ja: '{total} 件中 {n} 件を表示', tr: '{total} airdrop\'tan {n} tanesi gösteriliyor', vi: 'Hiển thị {n} / {total} dự án' },
  'dc.rankedBy': { en: 'Ranked by Potential Score', zh: '按潜力分排序', ko: 'Potential Score 순 정렬', ja: 'ポテンシャルスコア順', tr: 'Potansiyel Skora göre', vi: 'Sắp xếp theo Potential Score' },
  'col.project': { en: 'Project',   zh: '项目',     ko: '프로젝트', ja: 'プロジェクト', tr: 'Proje', vi: 'Dự án' },
  'col.phase':   { en: 'Phase',     zh: '阶段',     ko: '단계',     ja: '段階',     tr: 'Aşama',   vi: 'Giai đoạn' },
  'col.tasks':   { en: 'Tasks',     zh: '任务',     ko: '작업',     ja: 'タスク',   tr: 'Görevler', vi: 'Nhiệm vụ' },
  'col.score':   { en: 'Score',     zh: '潜力分',   ko: '점수',     ja: 'スコア',   tr: 'Skor',    vi: 'Điểm' },
  'cta.open':    { en: 'Open',      zh: '查看',     ko: '열기',     ja: '開く',     tr: 'Aç',      vi: 'Mở' },

  // ── Phase labels ─────────────────────────────────────────────
  'phase.Live':        { en: 'Live',         zh: '进行中',     ko: '진행 중',     ja: '進行中',     tr: 'Canlı',       vi: 'Trực tiếp' },
  'phase.Claimable':   { en: 'Claimable',    zh: '可领取',     ko: '청구 가능',   ja: '請求可能',   tr: 'Talep',       vi: 'Có thể nhận' },
  'phase.Snapshot':    { en: 'Snapshot',     zh: '快照',       ko: '스냅샷',      ja: 'スナップショット', tr: 'Anlık',     vi: 'Ảnh chụp' },
  'phase.Distributed': { en: 'Distributed',  zh: '已发放',     ko: '배포됨',      ja: '配布済み',   tr: 'Dağıtıldı',   vi: 'Đã phát' },

  // ── Claim Zone + Radar ───────────────────────────────────────
  'cz.eyebrow': { en: 'Operations Center', zh: '运营中心',     ko: '운영 센터',     ja: 'オペレーションセンター', tr: 'Operasyon Merkezi', vi: 'Trung tâm Vận hành' },
  'cz.title':   { en: 'Claim window + snapshot radar', zh: '领取窗口 + 快照雷达', ko: '청구 창 + 스냅샷 레이더', ja: '請求ウィンドウ + スナップショットレーダー', tr: 'Talep penceresi + anlık radar', vi: 'Cửa sổ nhận + radar ảnh chụp' },
  'cz.sub': {
    en: 'Two of the most expensive things in airdrop farming: missing a claim deadline, or farming after the snapshot already happened. We watch both for you.',
    zh: '空投撸毛中最昂贵的两件事：错过领取截止时间，或在快照之后才参与。我们替你盯着这两件事。',
    ko: '에어드롭 파밍에서 가장 비싼 실수 두 가지 — 청구 마감을 놓치거나, 스냅샷 이후에 파밍하는 것. 우리가 둘 다 지켜봅니다.',
    ja: 'エアドロップ・ファーミングで最も高くつく2つ：請求期限を逃す、またはスナップショット後にファーミングする。両方を見守ります。',
    tr: 'Airdrop çiftçiliğinde en pahalı iki şey: talep tarihini kaçırmak ya da snapshot sonrası farm etmek. İkisini de sizin için izliyoruz.',
    vi: 'Hai sai lầm đắt giá nhất khi farm airdrop: bỏ lỡ hạn nhận, hoặc farm sau khi đã chụp ảnh. Chúng tôi theo dõi cả hai cho bạn.',
  },
  'cz.claim':       { en: 'Claim zone',         zh: '领取专区',     ko: '청구 존',     ja: '請求ゾーン',   tr: 'Talep bölgesi',   vi: 'Khu vực nhận' },
  'cz.actionReq':   { en: 'Action required',    zh: '需要操作',     ko: '조치 필요',   ja: '要対応',       tr: 'Eylem gerekli',   vi: 'Cần hành động' },
  'cz.live':        { en: '{n} live',           zh: '{n} 个进行中', ko: '{n}개 진행',  ja: '{n} 件',        tr: '{n} canlı',       vi: '{n} đang chạy' },
  'cz.empty':       { en: "No claimable airdrops detected. We'll alert you the moment one opens.", zh: '当前无可领取的空投。我们会在第一时间通知你。', ko: '청구 가능한 에어드롭이 없습니다. 열리는 즉시 알려드릴게요.', ja: '請求可能なエアドロップはありません。開いた瞬間に通知します。', tr: 'Şu an talep edilebilir airdrop yok. Açıldığı an bildiririz.', vi: 'Hiện chưa có airdrop nào nhận được. Chúng tôi sẽ báo ngay khi mở.' },
  'cz.claimCta':    { en: 'Claim',              zh: '领取',         ko: '청구',        ja: '請求',         tr: 'Talep et',        vi: 'Nhận' },
  'cz.radar':       { en: 'Snapshot radar',     zh: '快照雷达',     ko: '스냅샷 레이더', ja: 'スナップショット・レーダー', tr: 'Snapshot radar', vi: 'Radar ảnh chụp' },
  'cz.highProb':    { en: 'High probability',   zh: '高概率',       ko: '높은 확률',   ja: '高確率',       tr: 'Yüksek olasılık', vi: 'Xác suất cao' },
  'cz.watching':    { en: '{n} watching',       zh: '监控 {n} 个',  ko: '{n}개 감시',  ja: '{n} 件監視',    tr: '{n} izleniyor',   vi: 'Theo dõi {n}' },
  'cz.openTasksRaise': { en: '{open} open tasks · {raise}', zh: '{open} 个开放任务 · {raise}', ko: '{open} 작업 · {raise}', ja: '{open} タスク · {raise}', tr: '{open} açık görev · {raise}', vi: '{open} nhiệm vụ · {raise}' },
  'cz.prob':        { en: 'prob',               zh: '概率',         ko: '확률',        ja: '確率',         tr: 'olasılık',        vi: 'xác suất' },

  // KPI strip + sort tabs (claim window + snapshot radar redesign)
  'cz.kpi.value':   { en: 'Total backing',      zh: '总融资额',     ko: '총 펀딩',     ja: '総資金',       tr: 'Toplam fon',      vi: 'Tổng tài trợ' },
  'cz.kpi.tier1':   { en: 'Tier 1',             zh: 'Tier 1',       ko: 'Tier 1',      ja: 'Tier 1',       tr: 'Tier 1',          vi: 'Tier 1' },
  'cz.kpi.fresh':   { en: 'New this week',      zh: '本周新上',     ko: '이번 주 신규', ja: '今週の新着',   tr: 'Bu hafta yeni',   vi: 'Mới tuần này' },
  'cz.kpi.avgProb': { en: 'Avg prob',           zh: '平均概率',     ko: '평균 확률',   ja: '平均確率',     tr: 'Ort. olasılık',   vi: 'TB xác suất' },
  'cz.kpi.tasks':   { en: 'Open tasks',         zh: '开放任务',     ko: '오픈 작업',   ja: '公開タスク',   tr: 'Açık görev',      vi: 'Nhiệm vụ mở' },
  'cz.kpi.imminent':{ en: 'Imminent',           zh: '临近快照',     ko: '임박',        ja: '間近',         tr: 'Yakın',           vi: 'Sắp diễn ra' },
  'cz.sort.latest': { en: 'Latest',             zh: '最新',         ko: '최신',        ja: '最新',         tr: 'En yeni',         vi: 'Mới nhất' },
  'cz.sort.funded': { en: 'Best funded',        zh: '融资最多',     ko: '펀딩 순',     ja: '資金順',       tr: 'En yüksek fon',   vi: 'Tài trợ nhiều' },
  'cz.sort.score':  { en: 'Top score',          zh: '高分优先',     ko: '점수 순',     ja: 'スコア順',     tr: 'En yüksek skor',  vi: 'Điểm cao' },
  'cz.daysAgo':     { en: '{n}d ago',           zh: '{n} 天前',     ko: '{n}일 전',    ja: '{n}日前',      tr: '{n}g önce',       vi: '{n} ngày trước' },
  'cz.today':       { en: 'Today',              zh: '今天',         ko: '오늘',        ja: '今日',         tr: 'Bugün',           vi: 'Hôm nay' },
  'cz.fresh':       { en: 'Fresh',              zh: '新',           ko: '신규',        ja: '新着',         tr: 'Yeni',            vi: 'Mới' },
  'cz.imminent':    { en: 'Snapshot imminent',  zh: '快照将至',     ko: '스냅샷 임박', ja: 'スナップショット間近', tr: 'Snapshot yakın', vi: 'Sắp chụp' },
  'cz.empty.radar': { en: 'No high-probability snapshots in radar right now.', zh: '当前雷达中没有高概率快照。', ko: '레이더에 높은 확률의 스냅샷이 없습니다.', ja: '高確率のスナップショットは現在ありません。', tr: 'Radarda şu an yüksek olasılıklı snapshot yok.', vi: 'Radar chưa có ảnh chụp xác suất cao.' },
  'cz.reward.token':{ en: 'Token',              zh: '代币',         ko: '토큰',        ja: 'トークン',     tr: 'Token',           vi: 'Token' },
  'cz.reward.points':{ en: 'Points',            zh: '积分',         ko: '포인트',      ja: 'ポイント',     tr: 'Puan',            vi: 'Điểm' },
  'cz.reward.nft':  { en: 'NFT',                zh: 'NFT',          ko: 'NFT',         ja: 'NFT',          tr: 'NFT',             vi: 'NFT' },
  'cz.reward.other':{ en: 'Reward',             zh: '奖励',         ko: '보상',        ja: '報酬',         tr: 'Ödül',            vi: 'Phần thưởng' },

  // ── TGE / Claim Calendar ────────────────────────────────────
  'cal.eyebrow': { en: 'Forward Calendar',     zh: '前瞻日历',     ko: '예정 캘린더', ja: '先行カレンダー', tr: 'İleriye Dönük Takvim', vi: 'Lịch sắp tới' },
  'cal.title':   { en: 'TGE & claim calendar', zh: 'TGE 与领取日历', ko: 'TGE & 청구 캘린더', ja: 'TGE & 請求カレンダー', tr: 'TGE ve talep takvimi', vi: 'Lịch TGE & nhận' },
  'cal.sub': {
    en: 'A 45-day window of token launches, claim openings, and task deadlines — sorted so the next thing you must act on is always at the top.',
    zh: '未来 45 天的代币发布、领取窗口与任务截止时间——按时间排序，下一个必须行动的事项始终置顶。',
    ko: '향후 45일간의 토큰 출시, 청구 개시, 작업 마감을 시간순으로 정렬해 다음 행동 항목이 항상 상단에 노출됩니다.',
    ja: '今後45日間のトークン発行、請求開始、タスク締切を時系列で表示。次に必要な行動が常に最上位に。',
    tr: 'Önümüzdeki 45 gün için token lansmanları, talep açılışları ve görev sondajları — bir sonraki adım hep tepede.',
    vi: 'Cửa sổ 45 ngày các đợt mở token, mở nhận thưởng và hạn nhiệm vụ — việc cần làm tiếp theo luôn ở đầu danh sách.',
  },
  'cal.kind.task':  { en: 'Task deadline', zh: '任务截止', ko: '작업 마감', ja: 'タスク締切', tr: 'Görev son tarihi', vi: 'Hạn nhiệm vụ' },
  'cal.kind.claim': { en: 'Claim opens',   zh: '领取开放', ko: '청구 개시', ja: '請求開始',   tr: 'Talep açılıyor',   vi: 'Mở nhận' },
  'cal.kind.tge':   { en: 'TGE',           zh: 'TGE',      ko: 'TGE',       ja: 'TGE',        tr: 'TGE',              vi: 'TGE' },
  'cal.in':         { en: 'in {n}d',       zh: '{n} 天后', ko: '{n}일 후',  ja: '{n}日後',    tr: '{n}g sonra',       vi: 'còn {n} ngày' },
  'cal.tomorrow':   { en: 'tomorrow',      zh: '明天',     ko: '내일',      ja: '明日',       tr: 'yarın',            vi: 'ngày mai' },
  'cal.today':      { en: 'today',         zh: '今天',     ko: '오늘',      ja: '今日',       tr: 'bugün',            vi: 'hôm nay' },
  'cal.kpi.events': { en: 'Tracked events',zh: '追踪事件', ko: '추적 이벤트', ja: '追跡イベント', tr: 'Takip edilen olay', vi: 'Sự kiện theo dõi' },
  'cal.openTask':   { en: 'Open task',     zh: '打开任务', ko: '작업 열기', ja: 'タスクを開く', tr: 'Görevi aç',        vi: 'Mở nhiệm vụ' },
  'cal.empty':      { en: 'Calendar is clear for the next 45 days.', zh: '未来 45 天日历空闲。', ko: '향후 45일간 일정이 비어있습니다.', ja: '今後45日間の予定はありません。', tr: 'Önümüzdeki 45 gün takvim boş.', vi: 'Lịch trống trong 45 ngày tới.' },

  // ── Launch Terminal (⌘K command palette) ─────────────────────
  'term.title':     { en: 'Launch Terminal', zh: '启动终端',     ko: '런치 터미널', ja: 'ランチターミナル', tr: 'Lansman Terminali', vi: 'Terminal Khởi chạy' },
  'term.hint':      { en: '⌘K · Search projects, jump anywhere', zh: '⌘K · 搜索项目，秒达任意页面', ko: '⌘K · 프로젝트 검색, 어디든 이동', ja: '⌘K · プロジェクト検索、どこへでも', tr: '⌘K · Proje ara, her yere atla', vi: '⌘K · Tìm dự án, đi đến bất kỳ đâu' },
  'term.placeholder':{ en: 'Type to search projects, sections, commands…', zh: '输入以搜索项目、栏目、命令…', ko: '프로젝트, 섹션, 명령 검색…', ja: 'プロジェクト・セクション・コマンドを検索…', tr: 'Proje, bölüm, komut arayın…', vi: 'Tìm dự án, mục, lệnh…' },
  'term.cat.projects':{ en: 'Projects',    zh: '项目',     ko: '프로젝트',   ja: 'プロジェクト', tr: 'Projeler',         vi: 'Dự án' },
  'term.cat.nav':   { en: 'Navigate',      zh: '导航',     ko: '이동',       ja: '移動',         tr: 'Git',              vi: 'Điều hướng' },
  'term.cat.cmd':   { en: 'Commands',      zh: '命令',     ko: '명령',       ja: 'コマンド',     tr: 'Komut',            vi: 'Lệnh' },
  'term.empty':     { en: 'No matches. Try a project name, ticker, or command.', zh: '无匹配。试试项目名、代币代码或命令。', ko: '결과 없음. 프로젝트명, 티커 또는 명령을 시도하세요.', ja: '一致なし。プロジェクト名、ティッカー、コマンドを試してください。', tr: 'Eşleşme yok. Proje adı, ticker veya komut deneyin.', vi: 'Không khớp. Thử tên dự án, mã hoặc lệnh.' },
  'term.cmd.refresh':{ en: 'Refresh data',  zh: '刷新数据', ko: '데이터 새로고침', ja: 'データを更新', tr: 'Verileri yenile',  vi: 'Làm mới dữ liệu' },
  'term.cmd.lang':   { en: 'Switch language', zh: '切换语言', ko: '언어 변경', ja: '言語切替',     tr: 'Dil değiştir',     vi: 'Đổi ngôn ngữ' },
  'term.kbd.open':  { en: 'open',          zh: '打开',     ko: '열기',       ja: '開く',         tr: 'aç',               vi: 'mở' },
  'term.kbd.close': { en: 'close',         zh: '关闭',     ko: '닫기',       ja: '閉じる',       tr: 'kapat',            vi: 'đóng' },

  // ── Score Engine explainer ──────────────────────────────────
  'sc.eyebrow':     { en: 'Potential Score Engine', zh: '潜力分引擎',     ko: '잠재력 점수 엔진', ja: 'ポテンシャル・スコア・エンジン', tr: 'Potansiyel Skor Motoru', vi: 'Bộ máy Điểm Tiềm năng' },
  'sc.title':       { en: 'One number tells you if it\'s worth your time.', zh: '一个数字告诉你值不值得花时间。', ko: '한 숫자로 시간을 투자할 가치가 있는지 판단합니다.', ja: '1つの数字で、時間をかける価値があるか分かります。', tr: 'Tek bir sayı, zaman harcamaya değer mi söylüyor.', vi: 'Một con số cho biết có đáng đầu tư thời gian không.' },
  'sc.sub': {
    en: 'A composite 0–100 score blending funding pedigree, social momentum, audience size, task density and lifecycle stage. Refreshes every cycle — fully transparent, fully auditable.',
    zh: '0–100 的综合评分，融合融资背景、社交势能、受众规模、任务密度与生命周期阶段。每个周期刷新——完全透明，可审计。',
    ko: '자금 이력, 소셜 모멘텀, 오디언스 크기, 작업 밀도, 라이프사이클 단계를 결합한 0–100 종합 점수. 매 주기 갱신 — 완전 투명, 검증 가능.',
    ja: '資金背景・ソーシャル勢い・オーディエンス規模・タスク密度・ライフサイクル段階を融合した0–100の総合スコア。毎サイクル更新で完全透明・監査可能。',
    tr: 'Fonlama geçmişi, sosyal momentum, kitle, görev yoğunluğu ve yaşam döngüsü aşamasını harmanlayan 0–100 bileşik skor. Her döngüde yenilenir — tamamen şeffaf, denetlenebilir.',
    vi: 'Điểm tổng hợp 0–100 kết hợp lịch sử gọi vốn, đà mạng xã hội, quy mô khán giả, mật độ nhiệm vụ và giai đoạn vòng đời. Cập nhật mỗi chu kỳ — hoàn toàn minh bạch, kiểm tra được.',
  },
  'sc.formula':     { en: 'Formula',       zh: '公式',     ko: '공식',       ja: '公式',         tr: 'Formül',           vi: 'Công thức' },
  'sc.live':        { en: 'Live example',  zh: '实时示例', ko: '실시간 예시', ja: 'ライブ例',     tr: 'Canlı örnek',      vi: 'Ví dụ trực tiếp' },
  'sc.contrib':     { en: 'Contribution',  zh: '贡献度',   ko: '기여도',     ja: '寄与度',       tr: 'Katkı',            vi: 'Đóng góp' },
  'sc.weight':      { en: 'Weight',        zh: '权重',     ko: '가중치',     ja: '重み',         tr: 'Ağırlık',          vi: 'Trọng số' },
  'sc.comp.funding':{ en: 'Funding pedigree', zh: '融资背景', ko: '펀딩 이력', ja: '資金背景', tr: 'Fonlama geçmişi', vi: 'Lịch sử gọi vốn' },
  'sc.comp.social': { en: 'Social momentum',  zh: '社交势能', ko: '소셜 모멘텀', ja: 'ソーシャル勢い', tr: 'Sosyal momentum', vi: 'Đà mạng xã hội' },
  'sc.comp.audience':{ en: 'Audience size',   zh: '受众规模', ko: '오디언스 크기', ja: 'オーディエンス規模', tr: 'Kitle büyüklüğü', vi: 'Quy mô khán giả' },
  'sc.comp.tasks':  { en: 'Task density',     zh: '任务密度', ko: '작업 밀도', ja: 'タスク密度', tr: 'Görev yoğunluğu', vi: 'Mật độ nhiệm vụ' },
  'sc.comp.stage':  { en: 'Lifecycle stage',  zh: '生命周期', ko: '라이프사이클', ja: 'ライフサイクル', tr: 'Yaşam döngüsü', vi: 'Vòng đời' },

  // ── Intelligence Center umbrella ────────────────────────────
  'ic.eyebrow':     { en: 'Intelligence Center', zh: '情报中心',   ko: '인텔리전스 센터', ja: 'インテリジェンス・センター', tr: 'İstihbarat Merkezi', vi: 'Trung tâm Tình báo' },
  'ic.title':       { en: 'Your morning brief — markets, mindshare, money flow.', zh: '你的晨间简报——市场、心智份额、资金流动。', ko: '아침 브리핑 — 시장, 마인드쉐어, 자금 흐름.', ja: 'あなたの朝のブリーフ — 市場、マインドシェア、資金の動き。', tr: 'Sabah brifinginiz — piyasalar, mindshare, para akışı.', vi: 'Tóm tắt buổi sáng — thị trường, mindshare, dòng tiền.' },

  // ── Wallet Intelligence ──────────────────────────────────────
  'wi.eyebrow': { en: 'Wallet Intelligence Engine', zh: '钱包智能引擎', ko: '지갑 인텔리전스 엔진', ja: 'ウォレット・インテリジェンス・エンジン', tr: 'Cüzdan İstihbarat Motoru', vi: 'Bộ máy Trí tuệ Ví' },
  'wi.title':   { en: 'Different wallet. Different alpha.', zh: '不同钱包，不同 Alpha。', ko: '지갑마다 다른 알파.', ja: '異なるウォレット、異なるアルファ。', tr: 'Farklı cüzdan. Farklı alfa.', vi: 'Ví khác nhau. Alpha khác nhau.' },
  'wi.sub': {
    en: "Connect once and we model every farm you've ever touched — then surface only the opportunities you actually qualify for.",
    zh: '一次连接，我们就会建模你接触过的每个项目——只展示你真正符合资格的机会。',
    ko: '한 번 연결하면 당신이 만진 모든 파밍을 모델링하고, 실제로 자격이 되는 기회만 보여줍니다.',
    ja: '一度接続すれば、あなたが触れた全プロジェクトをモデル化し、実際に資格のあるチャンスだけを表示。',
    tr: 'Bir kez bağlayın, dokunduğunuz her farmı modelleyelim ve gerçekten hak kazandığınız fırsatları gösterelim.',
    vi: 'Kết nối một lần, chúng tôi mô hình hóa mọi farm bạn từng chạm — chỉ hiển thị cơ hội bạn thực sự đủ điều kiện.',
  },
  'wi.whaleTier': { en: 'Whale tier · 4.2 yrs on-chain', zh: '巨鲸级 · 链上 4.2 年', ko: '웨일 등급 · 온체인 4.2년', ja: 'ホエール · オンチェーン4.2年', tr: 'Balina · 4.2 yıl on-chain', vi: 'Cấp cá voi · 4.2 năm on-chain' },
  'wi.farmScore': { en: 'Farm score',     zh: '撸毛分',       ko: '파밍 점수',   ja: 'ファームスコア', tr: 'Farm skoru',    vi: 'Điểm farm' },
  'wi.sybil':     { en: 'Sybil risk',     zh: '女巫风险',     ko: '시빌 위험',   ja: 'シビルリスク', tr: 'Sybil riski',     vi: 'Rủi ro Sybil' },
  'wi.low':       { en: 'Low',            zh: '低',           ko: '낮음',         ja: '低',           tr: 'Düşük',           vi: 'Thấp' },
  'wi.lifetime':  { en: 'Lifetime claims', zh: '历史领取',    ko: '누적 청구',   ja: '累計請求',     tr: 'Toplam talep',    vi: 'Tổng đã nhận' },
  'wi.lastDays':  { en: '+3 in last 30 days', zh: '过去 30 天 +3', ko: '최근 30일 +3', ja: '過去30日+3', tr: 'Son 30 gün +3', vi: '+3 trong 30 ngày' },
  'wi.aiAlpha':   { en: 'AI alpha for this wallet', zh: '此钱包的 AI Alpha', ko: '이 지갑을 위한 AI 알파', ja: 'このウォレットのAIアルファ', tr: 'Bu cüzdan için AI alfa', vi: 'Alpha AI cho ví này' },
  'wi.alpha1':    { en: '3 testnets matching your bridging history are open right now', zh: '3 个匹配你跨链历史的测试网正在进行', ko: '브리징 이력에 맞는 테스트넷 3개가 진행 중', ja: 'ブリッジ履歴に一致するテストネット3つが進行中', tr: 'Köprü geçmişinize uyan 3 testnet şu an aktif', vi: '3 testnet phù hợp lịch sử bridge đang mở' },
  'wi.alpha2':    { en: '92% qualified for Phantom — last task closes in 6 days', zh: '92% 概率符合 Phantom 资格 — 最后任务 6 天后截止', ko: 'Phantom 자격 92% — 마지막 작업 6일 후 마감', ja: 'Phantom資格92% — 最終タスクは6日後終了', tr: "Phantom için %92 uygun — son görev 6 gün sonra", vi: '92% đủ điều kiện Phantom — nhiệm vụ cuối còn 6 ngày' },
  'wi.alpha3':    { en: 'Avoid 4 campaigns flagged as low-EV for whales', zh: '避开 4 个对巨鲸低 EV 的项目', ko: '웨일에게 저EV로 표시된 4개 캠페인 회피', ja: 'ホエール向け低EV4キャンペーンを回避', tr: 'Balinalar için düşük EV olan 4 kampanyadan kaçının', vi: 'Tránh 4 chiến dịch EV thấp cho cá voi' },
  'wi.connect':   { en: 'Connect wallet to score', zh: '连接钱包以评分', ko: '지갑 연결 후 점수 확인', ja: 'ウォレット接続でスコア', tr: 'Skor için cüzdan bağla', vi: 'Kết nối ví để chấm điểm' },

  'wi.feat.farm':   { en: 'Farming score',  zh: '撸毛评分',   ko: '파밍 점수',   ja: 'ファームスコア', tr: 'Farm skoru',    vi: 'Điểm farm' },
  'wi.feat.farmDesc':{ en: 'Per-wallet quality grade, 0–100', zh: '每个钱包的质量评分，0–100', ko: '지갑별 품질 등급 0–100', ja: 'ウォレット別品質評価0–100', tr: 'Cüzdan başına kalite notu 0–100', vi: 'Đánh giá ví theo thang 0–100' },
  'wi.feat.elig':    { en: 'Eligibility probability', zh: '资格概率', ko: '자격 확률', ja: '資格確率', tr: 'Uygunluk olasılığı', vi: 'Xác suất đủ điều kiện' },
  'wi.feat.eligDesc':{ en: 'AI-modelled chance of qualifying', zh: 'AI 建模的合格概率', ko: 'AI가 모델링한 자격 가능성', ja: 'AIで予測される適格確率', tr: 'AI ile modellenmiş uygunluk', vi: 'Khả năng đủ điều kiện theo AI' },
  'wi.feat.sybil':   { en: 'Sybil risk detector', zh: '女巫风险探测', ko: '시빌 리스크 탐지', ja: 'シビル検出', tr: 'Sybil tespiti', vi: 'Phát hiện Sybil' },
  'wi.feat.sybilDesc':{ en: 'Pattern-match wallets before snapshot', zh: '快照前模式匹配钱包', ko: '스냅샷 전 패턴 매칭', ja: 'スナップショット前のパターン照合', tr: "Snapshot öncesi desen eşleşmesi", vi: 'Đối chiếu mẫu ví trước snapshot' },
  'wi.feat.hist':    { en: 'Historical claims', zh: '历史领取', ko: '청구 이력', ja: '請求履歴', tr: 'Geçmiş talepler', vi: 'Lịch sử nhận' },
  'wi.feat.histDesc':{ en: 'Every airdrop ever received, valued', zh: '所有领取过的空投估值', ko: '받은 모든 에어드롭 가치 평가', ja: '受け取った全エアドロップを評価', tr: 'Aldığınız tüm airdroplerin değeri', vi: 'Định giá mọi airdrop đã nhận' },
  'wi.feat.port':    { en: 'Portfolio value', zh: '资产组合价值', ko: '포트폴리오 가치', ja: 'ポートフォリオ価値', tr: 'Portföy değeri', vi: 'Giá trị danh mục' },
  'wi.feat.portDesc':{ en: 'Live PnL across chains and tokens', zh: '跨链跨代币实时盈亏', ko: '체인·토큰 전반 실시간 PnL', ja: 'チェーン横断のリアルタイムPnL', tr: 'Zincirler ve tokenler arası canlı PnL', vi: 'PnL thời gian thực trên các chain và token' },
  'wi.feat.ai':      { en: 'AI recommendations', zh: 'AI 推荐', ko: 'AI 추천', ja: 'AI推薦', tr: 'AI önerileri', vi: 'Đề xuất AI' },
  'wi.feat.aiDesc':  { en: 'Personalized opportunity feed', zh: '个性化机会推送', ko: '개인화된 기회 피드', ja: 'パーソナライズされた機会フィード', tr: 'Kişiselleştirilmiş fırsat akışı', vi: 'Bảng tin cơ hội cá nhân hóa' },

  // ── Mindshare ────────────────────────────────────────────────
  'ms.eyebrow': { en: 'Social Intelligence', zh: '社交情报',       ko: '소셜 인텔리전스',   ja: 'ソーシャル・インテリジェンス', tr: 'Sosyal İstihbarat', vi: 'Tình báo Xã hội' },
  'ms.title':   { en: 'Where the conversation is shifting', zh: '舆论风向何处转移', ko: '대화가 어디로 이동하는가', ja: '会話の風向きはどこへ', tr: 'Konuşma nereye kayıyor', vi: 'Cuộc thảo luận đang chuyển hướng đâu' },
  'ms.sub': {
    en: 'Live mindshare ranking from 2M+ tracked accounts. The narratives that move funding move tokens.',
    zh: '基于 200 万+ 追踪账号的实时心智份额排名。能撬动资金的叙事会撬动代币。',
    ko: '200만 이상 추적 계정의 실시간 마인드셰어 랭킹. 자금을 움직이는 내러티브가 토큰을 움직인다.',
    ja: '200万以上の追跡アカウントによるリアルタイム・マインドシェア・ランキング。資金を動かす物語がトークンを動かす。',
    tr: '2M+ takipli hesaptan canlı mindshare sıralaması. Sermayeyi hareket ettiren anlatılar tokenleri de hareket ettirir.',
    vi: 'Bảng xếp hạng mindshare trực tiếp từ 2M+ tài khoản. Câu chuyện dẫn vốn cũng dẫn token.',
  },

  // ── VC Hub ───────────────────────────────────────────────────
  'vc.eyebrow': { en: 'VC Intelligence Hub', zh: 'VC 情报中心',    ko: 'VC 인텔리전스 허브', ja: 'VCインテリジェンスハブ', tr: 'VC İstihbarat Merkezi', vi: 'Trung tâm Tình báo VC' },
  'vc.title':   { en: 'The platform funds open every morning', zh: '基金每天开盘必看的平台', ko: '펀드가 매일 아침 여는 플랫폼', ja: 'ファンドが毎朝開くプラットフォーム', tr: 'Fonların her sabah açtığı platform', vi: 'Nền tảng các quỹ mở mỗi sáng' },
  'vc.sub': {
    en: 'Funding intelligence, founder backgrounds, ecosystem maps, and TGE forecasts — built for analysts, family offices, and research desks.',
    zh: '融资情报、创始人背景、生态图谱、TGE 预测——为分析师、家族办公室和研究团队打造。',
    ko: '자금 인텔리전스, 창업자 배경, 생태계 지도, TGE 예측 — 애널리스트·패밀리 오피스·리서치 데스크용.',
    ja: '資金調達情報、創業者背景、エコシステムマップ、TGE予測 — アナリスト・ファミリーオフィス・研究機関向け。',
    tr: 'Finansman istihbaratı, kurucu geçmişi, ekosistem haritaları ve TGE tahminleri — analistler, family office ve araştırma masaları için.',
    vi: 'Tình báo gọi vốn, lý lịch nhà sáng lập, bản đồ hệ sinh thái và dự báo TGE — dành cho nhà phân tích, văn phòng gia đình và bộ phận nghiên cứu.',
  },
  'vc.topFunds': { en: 'Top deploying funds', zh: '最活跃投资基金', ko: '가장 활발한 펀드', ja: '最も投資活発なファンド', tr: 'En aktif fonlar', vi: 'Các quỹ rót vốn hàng đầu' },
  'vc.rankedBy': { en: 'Ranked by portfolio', zh: '按投资组合排序', ko: '포트폴리오 기준', ja: 'ポートフォリオで順位付け', tr: "Portföye göre sıralı", vi: 'Sắp xếp theo danh mục' },
  'vc.tier':    { en: '{n} portfolio · Tier {t}', zh: '{n} 个项目 · Tier {t}', ko: '{n} 포트폴리오 · Tier {t}', ja: '{n} 投資先 · Tier {t}', tr: '{n} portföy · Tier {t}', vi: '{n} dự án · Tier {t}' },

  'vc.feat.early':   { en: 'Early signal radar', zh: '早期信号雷达', ko: '얼리 시그널 레이더', ja: '早期シグナルレーダー', tr: 'Erken sinyal radarı', vi: 'Radar tín hiệu sớm' },
  'vc.feat.earlyDesc':{ en: 'Surface seed-stage projects 4–8 weeks before they go viral.', zh: '在项目走红前 4–8 周捕捉种子阶段。', ko: '바이럴되기 4–8주 전에 시드 단계 발견.', ja: 'バイラル化4–8週前にシード段階を発見。', tr: 'Viral olmadan 4–8 hafta önce tohum aşamasını bul.', vi: 'Phát hiện dự án seed 4–8 tuần trước khi viral.' },
  'vc.feat.tge':     { en: 'TGE forecast', zh: 'TGE 预测', ko: 'TGE 예측', ja: 'TGE予測', tr: 'TGE tahmini', vi: 'Dự báo TGE' },
  'vc.feat.tgeDesc': { en: 'Probabilistic launch dates from on-chain + social activity.', zh: '基于链上 + 社交活动的概率性上线时间。', ko: '온체인 + 소셜 활동 기반 확률적 출시일.', ja: 'オンチェーン+ソーシャルから確率的なローンチ日。', tr: 'On-chain + sosyal aktiviteden olasılıksal lansman tarihleri.', vi: 'Ngày ra mắt theo xác suất từ on-chain và hoạt động xã hội.' },
  'vc.feat.eco':     { en: 'Ecosystem mapping', zh: '生态图谱', ko: '생태계 매핑', ja: 'エコシステムマッピング', tr: 'Ekosistem haritalama', vi: 'Bản đồ hệ sinh thái' },
  'vc.feat.ecoDesc': { en: "See who funds whom — and which graphs are getting denser.", zh: '看清谁在投谁——以及哪些关系图正在变密。', ko: '누가 누구에게 투자하는지, 어떤 그래프가 밀집해지는지 확인.', ja: '誰が誰に投資し、どのグラフが密になっているか。', tr: 'Kim kimi fonluyor, hangi grafikler yoğunlaşıyor görün.', vi: 'Xem ai rót vốn cho ai — và đồ thị nào đang dày lên.' },
  'vc.feat.fnd':     { en: 'Founder backgrounds', zh: '创始人背景', ko: '창업자 배경', ja: '創業者背景', tr: 'Kurucu geçmişi', vi: 'Lý lịch nhà sáng lập' },
  'vc.feat.fndDesc': { en: 'Verified track records, previous exits, repo activity.', zh: '经过验证的履历、过往退出、代码活动。', ko: '검증된 이력, 과거 엑싯, 리포 활동.', ja: '実績、過去のエグジット、リポジトリ活動。', tr: 'Doğrulanmış geçmiş, önceki çıkışlar, repo aktivitesi.', vi: 'Hồ sơ đã xác minh, exit trước, hoạt động repo.' },
  'vc.feat.whale':   { en: 'Whale activity feed', zh: '巨鲸活动信息流', ko: '웨일 활동 피드', ja: 'ホエール活動フィード', tr: 'Balina aktivite akışı', vi: 'Bảng tin cá voi' },
  'vc.feat.whaleDesc':{ en: 'Live tape of smart-money wallets accumulating.', zh: '聪明钱钱包建仓的实时行情。', ko: '스마트 머니 지갑의 실시간 매집 테이프.', ja: 'スマートマネー・ウォレットの集積をリアルタイム配信。', tr: 'Akıllı paranın canlı birikim şeridi.', vi: 'Bảng tin trực tiếp ví smart-money tích lũy.' },
  'vc.feat.res':     { en: 'Sponsored research', zh: '定制研究',   ko: '맞춤 리서치', ja: 'スポンサー研究', tr: 'Sponsorlu araştırma', vi: 'Nghiên cứu tài trợ' },
  'vc.feat.resDesc': { en: 'On-demand deep dives written by our analyst team.', zh: '由我们的分析师团队按需撰写的深度报告。', ko: '애널리스트 팀이 요청에 따라 작성하는 심층 분석.', ja: 'アナリストチームによるオンデマンド深掘り。', tr: 'Analist ekibimiz tarafından talebe göre yazılan derinlemesine analizler.', vi: 'Phân tích chuyên sâu theo yêu cầu từ đội ngũ analyst.' },

  // ── News ─────────────────────────────────────────────────────
  'nw.eyebrow': { en: 'Media Matrix', zh: '媒体矩阵', ko: '미디어 매트릭스', ja: 'メディアマトリクス', tr: 'Medya Matrisi', vi: 'Ma trận Truyền thông' },
  'nw.title':   { en: 'Newswire — the airdrop tape', zh: '新闻线 — 空投情报流', ko: '뉴스와이어 — 에어드롭 테이프', ja: 'ニュースワイヤー — エアドロップテープ', tr: 'Haber bandı — airdrop şeridi', vi: 'Newswire — bảng tin airdrop' },
  'nw.sub': {
    en: 'Curated headlines from 200+ sources, scored for relevance and ranked by velocity. SEO-indexed for inbound discovery.',
    zh: '来自 200+ 信源的精选头条，按相关度评分、按速度排序。已 SEO 索引以获取自然流量。',
    ko: '200+ 출처에서 큐레이션된 헤드라인. 관련도 점수와 속도 순위. SEO 색인됨.',
    ja: '200+ ソースからのキュレートされたヘッドライン。関連性スコアと速度ランキング。SEOインデックス済み。',
    tr: '200+ kaynaktan seçilmiş başlıklar, alaka puanı ve hız sıralaması. SEO indeksli.',
    vi: 'Tiêu đề chọn lọc từ 200+ nguồn, chấm theo độ liên quan và tốc độ. Đã lập chỉ mục SEO.',
  },

  // ── API ──────────────────────────────────────────────────────
  'api.eyebrow': { en: 'Data Infrastructure', zh: '数据基础设施',  ko: '데이터 인프라',  ja: 'データインフラ', tr: 'Veri Altyapısı', vi: 'Hạ tầng Dữ liệu' },
  'api.title':   { en: 'The API layer the industry runs on', zh: '行业运行所依赖的 API 层', ko: '업계가 의존하는 API 레이어', ja: '業界が依拠するAPIレイヤー', tr: 'Endüstrinin üzerinde çalıştığı API katmanı', vi: 'Lớp API mà cả ngành chạy trên đó' },
  'api.sub': {
    en: 'Everything you see in our terminal — funding, scores, eligibility, snapshots, sybil — exposed as a clean REST + Webhook API for funds, exchanges, wallets, and media.',
    zh: '终端里看到的一切——融资、评分、资格、快照、女巫——以 REST + Webhook API 形式开放给基金、交易所、钱包和媒体。',
    ko: '터미널의 모든 것 — 자금, 점수, 자격, 스냅샷, 시빌 — 펀드·거래소·지갑·미디어를 위한 REST + Webhook API로 제공.',
    ja: 'ターミナルで見るすべて — 資金、スコア、資格、スナップショット、シビル — をファンド・取引所・ウォレット・メディア向けクリーンなREST + Webhook APIで公開。',
    tr: 'Terminalde gördüğünüz her şey — finansman, skorlar, uygunluk, snapshot, sybil — fonlar, borsalar, cüzdanlar ve medya için temiz REST + Webhook API olarak.',
    vi: 'Mọi thứ trên terminal — gọi vốn, điểm, đủ điều kiện, snapshot, sybil — được phơi bày qua REST + Webhook API cho quỹ, sàn, ví và truyền thông.',
  },
  'api.curl':    { en: '# curl with API key', zh: '# 使用 API 密钥的 curl', ko: '# API 키로 curl', ja: '# APIキーでcurl', tr: '# API anahtarıyla curl', vi: '# curl với API key' },
  'api.endpoints':{ en: 'Endpoints', zh: '端点', ko: '엔드포인트', ja: 'エンドポイント', tr: 'Uç noktalar', vi: 'Endpoint' },
  'api.requestAccess':{ en: 'Request API access', zh: '申请 API 访问', ko: 'API 액세스 요청', ja: 'APIアクセスをリクエスト', tr: 'API erişimi iste', vi: 'Yêu cầu quyền API' },

  // ── B2B grid ─────────────────────────────────────────────────
  'b2b.eyebrow': { en: 'Empire Systems', zh: '帝国系统',     ko: '엠파이어 시스템',  ja: 'エンパイアシステム', tr: 'İmparatorluk Sistemleri', vi: 'Hệ thống Đế chế' },
  'b2b.title':   { en: 'Five-sided platform. One business engine.', zh: '五端联动平台，一个商业引擎。', ko: '5면 플랫폼, 하나의 사업 엔진.', ja: '5方向プラットフォーム、ひとつのビジネスエンジン。', tr: 'Beş yönlü platform. Tek motor.', vi: 'Nền tảng 5 phía. Một động cơ kinh doanh.' },
  'b2b.sub':     { en: 'ToC, ToB, ToVC, ToKOL, ToProject. Every side feeds the others — that\'s the moat.', zh: 'ToC、ToB、ToVC、ToKOL、ToProject。每一端为其他端供能——这就是护城河。', ko: 'ToC, ToB, ToVC, ToKOL, ToProject. 각 측이 서로를 먹여 살린다 — 그게 해자.', ja: 'ToC・ToB・ToVC・ToKOL・ToProject。各側が他側に栄養を送る — それが堀。', tr: "ToC, ToB, ToVC, ToKOL, ToProject. Her taraf diğerini besler — hendek bu.", vi: 'ToC, ToB, ToVC, ToKOL, ToProject. Mỗi phía nuôi phía còn lại — đó là hào nước.' },

  'b2b.proj.eye':   { en: 'For projects',   zh: '面向项目方', ko: '프로젝트용',   ja: 'プロジェクト向け', tr: 'Projeler için',  vi: 'Cho dự án' },
  'b2b.proj.t':     { en: 'Acquisition system', zh: '获客系统', ko: '획득 시스템', ja: '獲得システム', tr: 'Kullanıcı kazanma sistemi', vi: 'Hệ thống thu hút' },
  'b2b.proj.d':     { en: 'Launch campaigns, sponsored listings, whitelist drives, and TGE promotion — with built-in attribution.', zh: '上线活动、赞助展示、白名单、TGE 推广——内置归因。', ko: '캠페인, 스폰서 리스팅, 화이트리스트, TGE 프로모션 — 어트리뷰션 내장.', ja: 'キャンペーン、スポンサー掲載、ホワイトリスト、TGEプロモ — 帰属内蔵。', tr: 'Kampanyalar, sponsorlu listelemeler, beyaz liste, TGE tanıtımı — yerleşik atıf.', vi: 'Khởi chạy chiến dịch, sponsor listing, whitelist, quảng bá TGE — gắn attribution.' },
  'b2b.proj.cta':   { en: 'Become a project partner', zh: '成为项目合作方', ko: '프로젝트 파트너 되기', ja: 'プロジェクトパートナーになる', tr: 'Proje ortağı olun', vi: 'Trở thành đối tác dự án' },

  'b2b.ent.t':      { en: 'Enterprise dashboard', zh: '企业版仪表盘', ko: '엔터프라이즈 대시보드', ja: 'エンタープライズダッシュボード', tr: 'Kurumsal pano', vi: 'Bảng điều khiển doanh nghiệp' },
  'b2b.ent.d':      { en: 'Wallet conversion, retention funnels, task completion, KOL attribution. The growth stack you wish you had.', zh: '钱包转化、留存漏斗、任务完成、KOL 归因。你梦寐以求的增长栈。', ko: '지갑 전환, 리텐션 퍼널, 작업 완료, KOL 어트리뷰션. 꿈꾸던 그로스 스택.', ja: 'ウォレット変換、リテンション、タスク完了、KOL帰属。理想のグロース基盤。', tr: 'Cüzdan dönüşümü, tutma hunileri, görev tamamlama, KOL atıfı. İstediğin büyüme yığını.', vi: 'Chuyển đổi ví, phễu giữ chân, hoàn thành nhiệm vụ, attribution KOL. Bộ growth bạn mong muốn.' },
  'b2b.ent.cta':    { en: 'Explore enterprise', zh: '了解企业版', ko: '엔터프라이즈 보기', ja: 'エンタープライズを見る', tr: 'Kurumsal keşfet', vi: 'Khám phá doanh nghiệp' },

  'b2b.spo.eye':    { en: 'For sponsors',   zh: '面向赞助商', ko: '스폰서용',   ja: 'スポンサー向け', tr: 'Sponsorlar için', vi: 'Cho nhà tài trợ' },
  'b2b.spo.t':      { en: 'Sponsor marketplace', zh: '赞助商市场', ko: '스폰서 마켓플레이스', ja: 'スポンサーマーケット', tr: 'Sponsor pazarı', vi: 'Sàn nhà tài trợ' },
  'b2b.spo.d':      { en: 'Featured cards, claim-zone takeovers, newsletter, Telegram, push notifications. Booked weeks in advance.', zh: '精选卡位、领取区接管、Newsletter、Telegram、推送通知。提前数周售罄。', ko: '추천 카드, 청구 존 인수, 뉴스레터, 텔레그램, 푸시 알림. 몇 주 전에 예약 마감.', ja: 'フィーチャード、請求ゾーン取得、ニュースレター、Telegram、プッシュ通知。数週間先まで予約済。', tr: 'Öne çıkan kartlar, talep bölgesi devralma, bülten, Telegram, push bildirim. Haftalar öncesinden dolu.', vi: 'Card nổi bật, takeover khu nhận, newsletter, Telegram, push. Đặt trước nhiều tuần.' },
  'b2b.spo.cta':    { en: 'See ad inventory', zh: '查看广告位', ko: '광고 인벤토리', ja: '広告枠を見る', tr: 'Reklam envanteri', vi: 'Xem kho quảng cáo' },

  'b2b.cre.eye':    { en: 'For creators',   zh: '面向创作者', ko: '크리에이터용', ja: 'クリエイター向け', tr: 'Yaratıcılar için', vi: 'Cho creator' },
  'b2b.cre.t':      { en: 'Creator network', zh: '创作者网络', ko: '크리에이터 네트워크', ja: 'クリエイターネットワーク', tr: 'Yaratıcı ağı', vi: 'Mạng creator' },
  'b2b.cre.d':      { en: 'Referral links, revenue share, sponsored research, content templates. Top creators earn 5-figures monthly.', zh: '邀请链接、收入分成、赞助研究、内容模板。头部创作者月入五位数。', ko: '추천 링크, 수익 분배, 스폰서 리서치, 콘텐츠 템플릿. 상위 크리에이터는 월 5자리 수익.', ja: '紹介リンク、収益分配、スポンサー研究、テンプレート。トップは月5桁。', tr: 'Referans bağlantıları, gelir paylaşımı, sponsorlu araştırma, içerik şablonları. Tepe yaratıcılar aylık 5 haneli kazanıyor.', vi: 'Link giới thiệu, chia doanh thu, nghiên cứu tài trợ, mẫu nội dung. Creator top kiếm 5 con số mỗi tháng.' },
  'b2b.cre.cta':    { en: 'Join the network', zh: '加入网络', ko: '네트워크 참여', ja: 'ネットワークに参加', tr: 'Ağa katıl', vi: 'Tham gia mạng' },

  'b2b.kol.eye':    { en: 'For KOLs',       zh: '面向 KOL',  ko: 'KOL용',       ja: 'KOL向け',          tr: 'KOLlar için',     vi: 'Cho KOL' },
  'b2b.kol.t':      { en: 'KOL alliance',   zh: 'KOL 联盟',  ko: 'KOL 얼라이언스', ja: 'KOLアライアンス',   tr: 'KOL ittifakı',    vi: 'Liên minh KOL' },
  'b2b.kol.d':      { en: 'Attribution links, viral campaign engine, social farming, invite rewards. Built to compound.', zh: '归因链接、病毒式活动引擎、社交撸毛、邀请奖励。专为复利设计。', ko: '어트리뷰션 링크, 바이럴 캠페인 엔진, 소셜 파밍, 초대 보상. 복리를 위해 설계.', ja: '帰属リンク、バイラルキャンペーン、ソーシャルファーム、招待報酬。複利のために設計。', tr: 'Atıf bağlantıları, viral kampanya motoru, sosyal farm, davet ödülleri. Bileşik için tasarlandı.', vi: 'Link attribution, engine viral, farm xã hội, thưởng mời. Thiết kế để gộp lãi.' },
  'b2b.kol.cta':    { en: 'Apply to alliance', zh: '申请加入联盟', ko: '얼라이언스 신청', ja: 'アライアンスに応募', tr: 'İttifaka başvur', vi: 'Đăng ký liên minh' },

  'b2b.glo.eye':    { en: 'For regions',    zh: '面向各地区', ko: '지역용',     ja: '地域向け',         tr: 'Bölgeler için',  vi: 'Cho khu vực' },
  'b2b.glo.t':      { en: 'Global community', zh: '全球社区', ko: '글로벌 커뮤니티', ja: 'グローバルコミュニティ', tr: 'Küresel topluluk', vi: 'Cộng đồng toàn cầu' },
  'b2b.glo.d':      { en: 'EN · CN · KR · JP · TR · VN — local guilds, regional ambassadors, weekly translated reports.', zh: 'EN · CN · KR · JP · TR · VN — 本地公会、地区大使、每周翻译报告。', ko: 'EN · CN · KR · JP · TR · VN — 로컬 길드, 지역 앰배서더, 주간 번역 리포트.', ja: 'EN · CN · KR · JP · TR · VN — ローカルギルド、リージョナル大使、週次翻訳レポート。', tr: 'EN · CN · KR · JP · TR · VN — yerel loncalar, bölge elçileri, haftalık çevirili raporlar.', vi: 'EN · CN · KR · JP · TR · VN — guild địa phương, đại sứ vùng, báo cáo dịch hàng tuần.' },
  'b2b.glo.cta':    { en: 'Join your region', zh: '加入你所在的地区', ko: '내 지역 참여', ja: '地域に参加', tr: "Bölgenize katılın", vi: 'Tham gia khu vực' },

  // ── Pricing ──────────────────────────────────────────────────
  'pr.eyebrow': { en: 'Pricing', zh: '定价',   ko: '요금제',  ja: '料金',    tr: 'Fiyatlandırma', vi: 'Bảng giá' },
  'pr.title':   { en: 'One platform. Four ways to win.', zh: '一个平台，四种赢法。', ko: '하나의 플랫폼, 네 가지 승리 방식.', ja: 'ひとつのプラットフォーム、4つの勝ち方。', tr: "Tek platform. Dört kazanç yolu.", vi: 'Một nền tảng. Bốn cách thắng.' },
  'pr.sub':     { en: 'Free for hunters. Premium for whales. Enterprise for the funds and protocols building the next cycle.', zh: '猎手免费，巨鲸高级，基金与协议有企业版。', ko: '헌터에게 무료, 웨일에게 프리미엄, 다음 사이클을 만드는 펀드·프로토콜에게 엔터프라이즈.', ja: 'ハンターは無料、ホエールにはプレミアム、次のサイクルを築くファンド・プロトコルにはエンタープライズ。', tr: 'Avcılar için ücretsiz. Balinalar için premium. Sonraki döngüyü inşa edenler için kurumsal.', vi: 'Miễn phí cho thợ săn. Premium cho cá voi. Doanh nghiệp cho quỹ và giao thức xây chu kỳ tiếp theo.' },
  'pr.popular': { en: 'Most popular', zh: '最受欢迎', ko: '가장 인기', ja: '一番人気', tr: 'En popüler', vi: 'Phổ biến nhất' },
  'pr.perMo':   { en: '/mo',     zh: '/月',     ko: '/월',     ja: '/月',     tr: '/ay',    vi: '/tháng' },

  'pr.free.t':  { en: 'Free',         zh: '免费',     ko: '무료',     ja: '無料',     tr: 'Ücretsiz', vi: 'Miễn phí' },
  'pr.free.tag':{ en: 'Get started',  zh: '快速开始', ko: '시작하기', ja: 'はじめる', tr: 'Başla',    vi: 'Bắt đầu' },
  'pr.free.f1': { en: 'Live discovery feed', zh: '实时发现信息流', ko: '실시간 디스커버리', ja: 'ライブ発見フィード', tr: 'Canlı keşif akışı', vi: 'Bảng tin khám phá' },
  'pr.free.f2': { en: 'Basic potential score', zh: '基础潜力分', ko: '기본 잠재력 점수', ja: '基本ポテンシャルスコア', tr: 'Temel potansiyel skoru', vi: 'Điểm tiềm năng cơ bản' },
  'pr.free.f3': { en: 'Public newsletter', zh: '公开 Newsletter', ko: '공개 뉴스레터', ja: '公開ニュースレター', tr: 'Genel bülten', vi: 'Newsletter công khai' },
  'pr.free.f4': { en: 'Standard alerts', zh: '标准提醒', ko: '기본 알림', ja: '標準アラート', tr: 'Standart uyarılar', vi: 'Cảnh báo tiêu chuẩn' },
  'pr.free.cta':{ en: 'Start free',    zh: '免费开始', ko: '무료 시작', ja: '無料で開始', tr: 'Ücretsiz başla', vi: 'Bắt đầu miễn phí' },

  'pr.pro.t':   { en: 'Pro',           zh: 'Pro',      ko: 'Pro',      ja: 'Pro',      tr: 'Pro',     vi: 'Pro' },
  'pr.pro.tag': { en: 'Per month · for hunters', zh: '每月 · 猎手专享', ko: '월 단위 · 헌터용', ja: '月額 · ハンター向け', tr: 'Ay başına · avcılar için', vi: 'Mỗi tháng · cho thợ săn' },
  'pr.pro.f1':  { en: 'Advanced filters & saved views', zh: '高级筛选 + 保存视图', ko: '고급 필터 및 저장 뷰', ja: '高度フィルタ＆保存ビュー', tr: 'Gelişmiş filtreler ve kayıtlı görünümler', vi: 'Bộ lọc nâng cao và view lưu' },
  'pr.pro.f2':  { en: 'Real-time alerts', zh: '实时提醒', ko: '실시간 알림', ja: 'リアルタイムアラート', tr: 'Gerçek zamanlı uyarılar', vi: 'Cảnh báo thời gian thực' },
  'pr.pro.f3':  { en: 'Wallet intelligence (3 wallets)', zh: '钱包情报（3 个钱包）', ko: '지갑 인텔리전스 (3개)', ja: 'ウォレット情報 (3つ)', tr: 'Cüzdan istihbaratı (3 cüzdan)', vi: 'Trí tuệ ví (3 ví)' },
  'pr.pro.f4':  { en: 'Claim priority', zh: '优先领取', ko: '청구 우선권', ja: '請求優先', tr: 'Talep önceliği', vi: 'Ưu tiên nhận' },
  'pr.pro.f5':  { en: 'Alpha signals', zh: 'Alpha 信号', ko: '알파 시그널', ja: 'アルファシグナル', tr: 'Alfa sinyalleri', vi: 'Tín hiệu alpha' },
  'pr.pro.cta': { en: 'Upgrade to Pro', zh: '升级 Pro', ko: 'Pro 업그레이드', ja: 'Proにアップグレード', tr: "Pro'ya yükselt", vi: 'Nâng cấp Pro' },

  'pr.vip.t':   { en: 'VIP Alpha',     zh: 'VIP Alpha', ko: 'VIP Alpha', ja: 'VIP Alpha', tr: 'VIP Alpha', vi: 'VIP Alpha' },
  'pr.vip.tag': { en: 'Per month · for whales', zh: '每月 · 巨鲸专享', ko: '월 단위 · 웨일용', ja: '月額 · ホエール向け', tr: 'Ay başına · balinalar için', vi: 'Mỗi tháng · cho cá voi' },
  'pr.vip.f1':  { en: 'Hidden campaigns', zh: '隐藏活动', ko: '비공개 캠페인', ja: '非公開キャンペーン', tr: 'Gizli kampanyalar', vi: 'Chiến dịch ẩn' },
  'pr.vip.f2':  { en: 'Private alpha rooms', zh: '私密 Alpha 房间', ko: '비공개 알파 룸', ja: 'プライベートアルファルーム', tr: 'Özel alfa odaları', vi: 'Phòng alpha riêng' },
  'pr.vip.f3':  { en: 'Concierge desk', zh: '专属管家', ko: '컨시어지 데스크', ja: 'コンシェルジュ', tr: 'Konsiyerj', vi: 'Quầy concierge' },
  'pr.vip.f4':  { en: 'Up to 25 wallets', zh: '最多 25 个钱包', ko: '최대 25개 지갑', ja: '最大25ウォレット', tr: '25 cüzdana kadar', vi: 'Tối đa 25 ví' },
  'pr.vip.f5':  { en: 'Exclusive research', zh: '独家研究', ko: '독점 리서치', ja: '独占リサーチ', tr: 'Özel araştırma', vi: 'Nghiên cứu độc quyền' },
  'pr.vip.cta': { en: 'Apply to VIP', zh: '申请 VIP', ko: 'VIP 신청', ja: 'VIPに応募', tr: 'VIP başvuru', vi: 'Đăng ký VIP' },

  'pr.ent.t':   { en: 'Enterprise',    zh: '企业版',   ko: '엔터프라이즈', ja: 'エンタープライズ', tr: 'Kurumsal', vi: 'Doanh nghiệp' },
  'pr.ent.price':{ en: 'Custom',       zh: '定制',     ko: '맞춤',       ja: 'カスタム',  tr: 'Özel',     vi: 'Tùy chỉnh' },
  'pr.ent.tag': { en: 'Funds, exchanges, projects', zh: '基金、交易所、项目方', ko: '펀드, 거래소, 프로젝트', ja: 'ファンド・取引所・プロジェクト', tr: 'Fonlar, borsalar, projeler', vi: 'Quỹ, sàn, dự án' },
  'pr.ent.f1':  { en: 'Full data API', zh: '完整数据 API', ko: '풀 데이터 API', ja: '完全データAPI', tr: 'Tam veri API', vi: 'API dữ liệu đầy đủ' },
  'pr.ent.f2':  { en: 'Webhooks + SSO', zh: 'Webhook + SSO', ko: '웹훅 + SSO', ja: 'Webhook + SSO', tr: 'Webhook + SSO', vi: 'Webhook + SSO' },
  'pr.ent.f3':  { en: 'Wallet eligibility & sybil', zh: '钱包资格 & 女巫检测', ko: '지갑 자격 및 시빌', ja: 'ウォレット資格＆シビル', tr: 'Cüzdan uygunluk ve sybil', vi: 'Đủ điều kiện ví và Sybil' },
  'pr.ent.f4':  { en: 'Dashboards + attribution', zh: '仪表盘 + 归因', ko: '대시보드 + 어트리뷰션', ja: 'ダッシュボード＋帰属', tr: 'Panolar + atıf', vi: 'Dashboard + attribution' },
  'pr.ent.f5':  { en: 'Dedicated support', zh: '专属支持', ko: '전담 지원', ja: '専任サポート', tr: 'Özel destek', vi: 'Hỗ trợ chuyên trách' },
  'pr.ent.cta': { en: 'Talk to sales', zh: '联系销售', ko: '영업팀 문의', ja: '営業に問い合わせ', tr: 'Satışla görüş', vi: 'Liên hệ sales' },

  // ── Newsletter ───────────────────────────────────────────────
  'nl.eyebrow': { en: 'Empire newsletter', zh: '帝国通讯', ko: '엠파이어 뉴스레터', ja: 'エンパイア・ニュースレター', tr: 'İmparatorluk bülteni', vi: 'Newsletter Đế chế' },
  'nl.title':   { en: 'One email. Every claim window. Zero noise.', zh: '一封邮件，覆盖每个领取窗口，零噪音。', ko: '이메일 한 통, 모든 청구 창, 노이즈 제로.', ja: 'メール1通で全請求窓、ノイズゼロ。', tr: 'Tek e-posta. Her talep penceresi. Sıfır gürültü.', vi: 'Một email. Mọi cửa sổ nhận. Không nhiễu.' },
  'nl.sub':     { en: 'Join 180,000+ operators receiving weekly alpha, snapshot calendars, and TGE forecasts.', zh: '加入 18 万+ 运营者，每周收到 Alpha、快照日历、TGE 预测。', ko: '180,000+ 운영자와 함께 주간 알파, 스냅샷 캘린더, TGE 예측 수신.', ja: '180,000+ オペレーターと共に週次アルファ・スナップショット暦・TGE予測を受信。', tr: '180.000+ operatöre katılın — haftalık alfa, snapshot takvimi, TGE tahminleri.', vi: 'Tham gia cùng 180.000+ operator nhận alpha tuần, lịch snapshot và dự báo TGE.' },
  'nl.ph':      { en: 'you@onchain.gg', zh: 'you@onchain.gg', ko: 'you@onchain.gg', ja: 'you@onchain.gg', tr: 'you@onchain.gg', vi: 'you@onchain.gg' },
  'nl.cta':     { en: 'Subscribe', zh: '订阅', ko: '구독', ja: '購読', tr: 'Abone ol', vi: 'Đăng ký' },
  'nl.fine':    { en: 'No spam · unsubscribe anytime · read by funds at a16z, Pantera, Multicoin', zh: '不发垃圾邮件 · 随时退订 · a16z、Pantera、Multicoin 等基金都在阅读', ko: '스팸 없음 · 언제든 구독 취소 · a16z, Pantera, Multicoin 펀드들이 구독 중', ja: 'スパムなし · いつでも購読解除 · a16z・Pantera・Multicoinが購読中', tr: 'Spam yok · istediğin zaman çık · a16z, Pantera, Multicoin tarafından okunuyor', vi: 'Không spam · hủy bất cứ lúc nào · các quỹ a16z, Pantera, Multicoin đều đọc' },

  // ── Footer ───────────────────────────────────────────────────
  'ft.tagline': { en: 'The infrastructure layer for Web3 airdrops. Trusted by funds, exchanges, and the operators behind the largest TGEs in crypto.', zh: 'Web3 空投的基础设施层。基金、交易所、最大 TGE 的运营团队都在使用。', ko: 'Web3 에어드롭의 인프라 레이어. 펀드·거래소·최대 TGE 운영자들이 신뢰합니다.', ja: 'Web3エアドロップのインフラ層。ファンド・取引所・最大TGEのオペレーターが信頼。', tr: 'Web3 airdroplerin altyapı katmanı. Fonlar, borsalar ve en büyük TGE operatörleri güveniyor.', vi: 'Lớp hạ tầng cho airdrop Web3. Được các quỹ, sàn và operator TGE lớn tin dùng.' },
  'ft.poweredBy':{ en: 'Powered by Surf data', zh: 'Surf 数据驱动', ko: 'Surf 데이터 기반', ja: 'Surfデータ提供', tr: 'Surf veriyle çalışır', vi: 'Vận hành bởi dữ liệu Surf' },

  'ft.col.product':   { en: 'Product',     zh: '产品',     ko: '제품',     ja: '製品',     tr: 'Ürün',    vi: 'Sản phẩm' },
  'ft.col.business':  { en: 'For business', zh: '商业版',  ko: '비즈니스', ja: 'ビジネス', tr: 'İş için', vi: 'Doanh nghiệp' },
  'ft.col.data':      { en: 'Data',        zh: '数据',     ko: '데이터',   ja: 'データ',   tr: 'Veri',    vi: 'Dữ liệu' },
  'ft.col.company':   { en: 'Company',     zh: '公司',     ko: '회사',     ja: '会社',     tr: 'Şirket',  vi: 'Công ty' },
  'ft.col.resources': { en: 'Resources',   zh: '资源',     ko: '리소스',   ja: 'リソース', tr: 'Kaynaklar', vi: 'Tài nguyên' },

  'ft.product.1':  { en: 'Discovery',          zh: '发现',         ko: '디스커버리',     ja: 'ディスカバリー',     tr: 'Keşif',                vi: 'Khám phá' },
  'ft.product.2':  { en: 'Score engine',       zh: '潜力分引擎',   ko: '점수 엔진',      ja: 'スコアエンジン',     tr: 'Skor motoru',          vi: 'Bộ máy điểm' },
  'ft.product.3':  { en: 'Wallet intelligence', zh: '钱包智能',    ko: '지갑 인텔리전스', ja: 'ウォレット情報',     tr: 'Cüzdan istihbaratı',   vi: 'Trí tuệ ví' },
  'ft.product.4':  { en: 'Snapshot radar',     zh: '快照雷达',     ko: '스냅샷 레이더',  ja: 'スナップショット',  tr: 'Snapshot radar',       vi: 'Radar snapshot' },
  'ft.product.5':  { en: 'TGE calendar',       zh: 'TGE 日历',     ko: 'TGE 캘린더',     ja: 'TGEカレンダー',      tr: 'TGE takvimi',          vi: 'Lịch TGE' },

  'ft.business.1': { en: 'Enterprise dashboard', zh: '企业版仪表盘', ko: '엔터프라이즈 대시보드', ja: 'エンタープライズダッシュボード', tr: 'Kurumsal pano', vi: 'Bảng doanh nghiệp' },
  'ft.business.2': { en: 'Project acquisition',  zh: '项目获客',    ko: '프로젝트 획득',  ja: 'プロジェクト獲得',   tr: 'Proje kazanımı',      vi: 'Thu hút dự án' },
  'ft.business.3': { en: 'Sponsor marketplace',  zh: '赞助商市场',  ko: '스폰서 마켓',    ja: 'スポンサーマーケット', tr: 'Sponsor pazarı',     vi: 'Sàn nhà tài trợ' },
  'ft.business.4': { en: 'Creator network',      zh: '创作者网络',  ko: '크리에이터 네트워크', ja: 'クリエイターネットワーク', tr: 'Yaratıcı ağı', vi: 'Mạng creator' },
  'ft.business.5': { en: 'KOL alliance',         zh: 'KOL 联盟',    ko: 'KOL 얼라이언스', ja: 'KOLアライアンス',    tr: 'KOL ittifakı',        vi: 'Liên minh KOL' },

  'ft.data.1': { en: 'REST API',     zh: 'REST API',  ko: 'REST API',  ja: 'REST API',  tr: 'REST API',   vi: 'REST API' },
  'ft.data.2': { en: 'Webhooks',     zh: 'Webhook',   ko: '웹훅',       ja: 'Webhook',   tr: 'Webhook',    vi: 'Webhook' },
  'ft.data.3': { en: 'SDKs',         zh: 'SDK',       ko: 'SDK',        ja: 'SDK',       tr: 'SDK',        vi: 'SDK' },
  'ft.data.4': { en: 'Rate limits',  zh: '速率限制',  ko: '레이트 리밋', ja: 'レート制限', tr: 'Hız limitleri', vi: 'Giới hạn tốc độ' },
  'ft.data.5': { en: 'Status',       zh: '状态',      ko: '상태',       ja: 'ステータス', tr: 'Durum',       vi: 'Trạng thái' },

  'ft.company.1': { en: 'About',     zh: '关于',     ko: '소개',     ja: '会社概要', tr: 'Hakkında', vi: 'Giới thiệu' },
  'ft.company.2': { en: 'Pricing',   zh: '定价',     ko: '요금제',   ja: '料金',     tr: 'Fiyatlar', vi: 'Bảng giá' },
  'ft.company.3': { en: 'Careers',   zh: '招聘',     ko: '채용',     ja: '採用',     tr: 'Kariyer',  vi: 'Tuyển dụng' },
  'ft.company.4': { en: 'Press',     zh: '媒体',     ko: '언론',     ja: 'プレス',   tr: 'Basın',    vi: 'Báo chí' },
  'ft.company.5': { en: 'Contact',   zh: '联系',     ko: '연락처',   ja: 'お問い合わせ', tr: 'İletişim', vi: 'Liên hệ' },

  'ft.res.1': { en: 'Newsletter',    zh: '通讯',     ko: '뉴스레터', ja: 'ニュースレター', tr: 'Bülten',  vi: 'Newsletter' },
  'ft.res.2': { en: 'Wiki',          zh: 'Wiki',     ko: '위키',     ja: 'Wiki',     tr: 'Wiki',     vi: 'Wiki' },
  'ft.res.3': { en: 'Guides',        zh: '指南',     ko: '가이드',   ja: 'ガイド',   tr: 'Kılavuzlar', vi: 'Hướng dẫn' },
  'ft.res.4': { en: 'Reports',       zh: '报告',     ko: '리포트',   ja: 'レポート', tr: 'Raporlar', vi: 'Báo cáo' },
  'ft.res.5': { en: 'Newsroom',      zh: '新闻室',   ko: '뉴스룸',   ja: 'ニュースルーム', tr: 'Haber odası', vi: 'Phòng tin' },

  'ft.rights':  { en: '© {y} 数字部落. All rights reserved.', zh: '© {y} 数字部落 版权所有。', ko: '© {y} 数字部落. 모든 권리 보유.', ja: '© {y} 数字部落. All rights reserved.', tr: '© {y} 数字部落. Tüm hakları saklıdır.', vi: '© {y} 数字部落. Bảo lưu mọi quyền.' },
  'ft.terms':   { en: 'Terms',     zh: '条款',     ko: '약관',     ja: '利用規約', tr: 'Şartlar',  vi: 'Điều khoản' },
  'ft.privacy': { en: 'Privacy',   zh: '隐私',     ko: '개인정보', ja: 'プライバシー', tr: 'Gizlilik', vi: 'Quyền riêng tư' },
  'ft.disc':    { en: 'Disclosures', zh: '披露',  ko: '공시',     ja: '開示',     tr: 'Açıklamalar', vi: 'Công bố' },

  // ── Time ago ─────────────────────────────────────────────────
  'time.now':   { en: 'just now', zh: '刚刚',     ko: '방금',     ja: 'たった今', tr: 'az önce',  vi: 'vừa xong' },
  'time.minAgo':{ en: '{n}m ago', zh: '{n} 分钟前', ko: '{n}분 전', ja: '{n}分前',  tr: '{n}d önce', vi: '{n}p trước' },
  'time.hrAgo': { en: '{n}h ago', zh: '{n} 小时前', ko: '{n}시간 전', ja: '{n}時間前', tr: '{n}sa önce', vi: '{n}g trước' },
  'time.dayAgo':{ en: '{n}d ago', zh: '{n} 天前',   ko: '{n}일 전',   ja: '{n}日前',   tr: '{n}g önce', vi: '{n}n trước' },

  // ── Detail page ──────────────────────────────────────────────
  'd.back':         { en: 'Back to terminal', zh: '返回终端', ko: '터미널로', ja: 'ターミナルへ戻る', tr: 'Terminale dön', vi: 'Về terminal' },
  'd.share':        { en: 'Share',            zh: '分享',     ko: '공유',     ja: '共有',           tr: 'Paylaş',       vi: 'Chia sẻ' },
  'd.watchlist':    { en: 'Add to watchlist', zh: '加入关注', ko: '관심목록 추가', ja: 'ウォッチリストに追加', tr: 'İzleme listesine ekle', vi: 'Thêm vào theo dõi' },
  'd.openWebsite':  { en: 'Open website',     zh: '访问官网', ko: '웹사이트 열기', ja: '公式サイト',     tr: 'Web sitesini aç', vi: 'Mở website' },
  'd.score':        { en: 'Potential score',  zh: '潜力分',   ko: '잠재력 점수', ja: 'ポテンシャルスコア', tr: 'Potansiyel skor', vi: 'Điểm tiềm năng' },
  'd.snapshotProb': { en: 'Snapshot probability', zh: '快照概率', ko: '스냅샷 확률', ja: 'スナップショット確率', tr: 'Snapshot olasılığı', vi: 'Xác suất snapshot' },
  'd.followers':    { en: 'Followers',        zh: '关注者',   ko: '팔로워',   ja: 'フォロワー',     tr: 'Takipçi',         vi: 'Người theo dõi' },
  'd.totalRaise':   { en: 'Total raise',      zh: '总融资',   ko: '총 자금',  ja: '総調達',         tr: 'Toplam fonlama',  vi: 'Tổng vốn' },
  'd.tge':          { en: 'TGE status',       zh: 'TGE 状态', ko: 'TGE 상태', ja: 'TGEステータス',  tr: 'TGE durumu',      vi: 'Trạng thái TGE' },
  'd.tge.pre':      { en: 'Pre-TGE',          zh: 'TGE 前',   ko: 'TGE 이전', ja: 'TGE前',          tr: 'TGE öncesi',      vi: 'Trước TGE' },
  'd.tge.upcoming': { en: 'TGE upcoming',     zh: 'TGE 即将', ko: 'TGE 예정', ja: 'TGE間近',        tr: 'TGE yakında',     vi: 'TGE sắp tới' },
  'd.tge.post':     { en: 'Post-TGE',         zh: 'TGE 后',   ko: 'TGE 이후', ja: 'TGE後',          tr: 'TGE sonrası',     vi: 'Sau TGE' },
  'd.tab.overview': { en: 'Overview',         zh: '概览',     ko: '개요',     ja: '概要',           tr: 'Genel bakış',     vi: 'Tổng quan' },
  'd.tab.tasks':    { en: 'Tasks',            zh: '任务',     ko: '작업',     ja: 'タスク',         tr: 'Görevler',        vi: 'Nhiệm vụ' },
  'd.tab.funding':  { en: 'Funding',          zh: '融资',     ko: '자금',     ja: '資金',           tr: 'Finansman',       vi: 'Vốn' },
  'd.tab.social':   { en: 'Social',           zh: '社交',     ko: '소셜',     ja: 'ソーシャル',     tr: 'Sosyal',          vi: 'Xã hội' },
  'd.tab.news':     { en: 'News',             zh: '新闻',     ko: '뉴스',     ja: 'ニュース',       tr: 'Haberler',        vi: 'Tin tức' },

  'd.about':        { en: 'About',            zh: '关于项目', ko: '소개',     ja: 'プロジェクトについて', tr: 'Hakkında',  vi: 'Giới thiệu' },
  'd.chains':       { en: 'Chains',           zh: '支持链',   ko: '체인',     ja: 'チェーン',       tr: 'Zincirler',       vi: 'Chain' },
  'd.exchanges':    { en: 'Exchanges',        zh: '上线交易所', ko: '거래소',  ja: '取引所',         tr: 'Borsalar',        vi: 'Sàn' },
  'd.tags':         { en: 'Categories',       zh: '分类',     ko: '카테고리', ja: 'カテゴリー',     tr: 'Kategoriler',     vi: 'Danh mục' },

  'd.scoreBreakdown': { en: 'Score breakdown', zh: '评分构成', ko: '점수 구성', ja: 'スコア構成',   tr: 'Skor kırılımı',   vi: 'Phân tích điểm' },
  'd.factor.fund':    { en: 'Funding',         zh: '融资',     ko: '자금',     ja: '資金',          tr: 'Finansman',       vi: 'Vốn' },
  'd.factor.social':  { en: 'Social capital',  zh: '社交资本', ko: '소셜 자본', ja: 'ソーシャル資本', tr: 'Sosyal sermaye',  vi: 'Vốn xã hội' },
  'd.factor.followers':{ en: 'Followers',      zh: '关注度',   ko: '팔로워',   ja: 'フォロワー',    tr: 'Takipçi',         vi: 'Người theo dõi' },
  'd.factor.tasks':   { en: 'Task surface',    zh: '任务密度', ko: '작업 표면', ja: 'タスク表面',    tr: 'Görev yüzeyi',    vi: 'Bề mặt nhiệm vụ' },
  'd.factor.stage':   { en: 'Stage weight',    zh: '阶段权重', ko: '단계 가중치', ja: 'ステージ加重', tr: 'Aşama ağırlığı',  vi: 'Trọng số giai đoạn' },

  'd.tasks.title':    { en: 'Open tasks',      zh: '开放任务', ko: '열린 작업', ja: '公開タスク',  tr: 'Açık görevler',   vi: 'Nhiệm vụ mở' },
  'd.tasks.cost':     { en: 'Cost',            zh: '成本',     ko: '비용',     ja: 'コスト',       tr: 'Maliyet',         vi: 'Chi phí' },
  'd.tasks.time':     { en: 'Est. time',       zh: '预计耗时', ko: '예상 시간', ja: '推定時間',    tr: 'Tahmini süre',    vi: 'Thời gian' },
  'd.tasks.deadline': { en: 'Deadline',        zh: '截止',     ko: '마감',     ja: '期限',         tr: 'Son tarih',       vi: 'Hạn chót' },
  'd.tasks.opened':   { en: 'Opened',          zh: '开放时间', ko: '시작',     ja: '開始',         tr: 'Açılış',          vi: 'Mở' },
  'd.tasks.exclusive':{ en: 'Exclusive',       zh: '独家',     ko: '독점',     ja: '限定',         tr: 'Özel',            vi: 'Độc quyền' },
  'd.tasks.free':     { en: 'Free',            zh: '免费',     ko: '무료',     ja: '無料',         tr: 'Ücretsiz',        vi: 'Miễn phí' },
  'd.tasks.minutes':  { en: '{n} min',         zh: '{n} 分钟', ko: '{n}분',    ja: '{n}分',        tr: '{n} dk',          vi: '{n} phút' },
  'd.tasks.empty':    { en: 'No open tasks at the moment.', zh: '暂无开放任务。', ko: '현재 열린 작업이 없습니다.', ja: '現在公開中のタスクはありません。', tr: 'Şu an açık görev yok.', vi: 'Hiện chưa có nhiệm vụ mở.' },
  'd.tasks.go':       { en: 'Participate',     zh: '前往参与', ko: '참여',     ja: '参加',         tr: 'Katıl',           vi: 'Tham gia' },

  'd.funding.title':  { en: 'Funding rounds',  zh: '融资轮次', ko: '펀딩 라운드', ja: 'ファンディングラウンド', tr: 'Yatırım turları', vi: 'Vòng gọi vốn' },
  'd.funding.empty':  { en: 'No funding history disclosed.', zh: '暂无公开的融资记录。', ko: '공개된 펀딩 내역이 없습니다.', ja: '公開ファンディング情報なし。', tr: 'Açıklanmış finansman geçmişi yok.', vi: 'Chưa công bố lịch sử gọi vốn.' },
  'd.funding.lead':   { en: 'Lead',            zh: '领投',     ko: '리드',     ja: 'リード',       tr: 'Lider',           vi: 'Dẫn đầu' },
  'd.funding.valuation':{ en: 'Valuation',     zh: '估值',     ko: '기업가치', ja: 'バリュエーション', tr: 'Değerleme',  vi: 'Định giá' },
  'd.funding.investors':{ en: 'Investors',     zh: '投资方',   ko: '투자자',   ja: '投資家',       tr: 'Yatırımcılar',    vi: 'Nhà đầu tư' },

  'd.social.title':   { en: 'Mindshare · 30D', zh: '心智份额 · 30 天', ko: '마인드셰어 · 30일', ja: 'マインドシェア · 30日', tr: 'Mindshare · 30G', vi: 'Mindshare · 30N' },
  'd.social.empty':   { en: 'Not enough social signal yet.', zh: '社交信号尚不充足。', ko: '소셜 신호가 아직 충분하지 않습니다.', ja: 'ソーシャルシグナル不足。', tr: 'Henüz yeterli sosyal sinyal yok.', vi: 'Chưa đủ tín hiệu xã hội.' },

  'd.news.title':     { en: 'Latest news',     zh: '最新动态', ko: '최신 뉴스', ja: '最新ニュース', tr: 'Son haberler',    vi: 'Tin mới nhất' },
  'd.news.empty':     { en: 'No recent news for this project.', zh: '该项目暂无近期新闻。', ko: '최근 뉴스가 없습니다.', ja: '最近のニュースはありません。', tr: 'Yakın zamanda haber yok.', vi: 'Chưa có tin tức gần đây.' },

  'd.loading':        { en: 'Loading project intelligence…', zh: '正在加载项目情报…', ko: '프로젝트 인텔리전스 로딩 중…', ja: 'プロジェクト情報を読み込み中…', tr: 'Proje istihbaratı yükleniyor…', vi: 'Đang tải thông tin dự án…' },

  // Token market
  'd.market.title':   { en: 'Token market', zh: '代币市场', ko: '토큰 시장', ja: 'トークン市場', tr: 'Token piyasası', vi: 'Thị trường token' },
  'd.market.price':   { en: 'Price', zh: '价格', ko: '가격', ja: '価格', tr: 'Fiyat', vi: 'Giá' },
  'd.market.mcap':    { en: 'Market cap', zh: '市值', ko: '시가총액', ja: '時価総額', tr: 'Piyasa değeri', vi: 'Vốn hóa' },
  'd.market.fdv':     { en: 'FDV', zh: '完全稀释估值', ko: 'FDV', ja: 'FDV', tr: 'FDV', vi: 'FDV' },
  'd.market.vol24':   { en: '24h volume', zh: '24h 成交额', ko: '24시간 거래량', ja: '24時間出来高', tr: '24s hacim', vi: 'Khối lượng 24h' },
  'd.market.ath':     { en: 'All-time high', zh: '历史最高', ko: '역대 최고', ja: '過去最高値', tr: 'Tüm zamanların zirvesi', vi: 'Đỉnh mọi thời đại' },
  'd.market.atl':     { en: 'All-time low', zh: '历史最低', ko: '역대 최저', ja: '過去最安値', tr: 'Tüm zamanların dibi', vi: 'Đáy mọi thời đại' },
  'd.market.supply':  { en: 'Circulating / Total', zh: '流通 / 总量', ko: '유통 / 총량', ja: '流通 / 総量', tr: 'Dolaşım / Toplam', vi: 'Lưu hành / Tổng' },
  'd.market.change.24h': { en: '24h', zh: '24小时', ko: '24시간', ja: '24時間', tr: '24s', vi: '24h' },
  'd.market.change.7d':  { en: '7d',  zh: '7天',    ko: '7일',     ja: '7日',     tr: '7g',  vi: '7N' },
  'd.market.change.30d': { en: '30d', zh: '30天',   ko: '30일',    ja: '30日',    tr: '30g', vi: '30N' },

  // Team
  'd.team.title':     { en: 'Team',            zh: '核心团队', ko: '팀',       ja: 'チーム',         tr: 'Ekip',           vi: 'Đội ngũ' },
  'd.team.empty':     { en: 'Team not disclosed.', zh: '团队未公开。', ko: '팀이 공개되지 않음.', ja: 'チーム未公開。', tr: 'Ekip açıklanmadı.', vi: 'Đội ngũ chưa công bố.' },

  // Contracts
  'd.contracts.title':{ en: 'Contracts',       zh: '合约地址', ko: '컨트랙트', ja: 'コントラクト',   tr: 'Sözleşmeler',    vi: 'Hợp đồng' },
  'd.contracts.empty':{ en: 'No public contracts found.', zh: '暂无公开合约。', ko: '공개된 컨트랙트가 없습니다.', ja: '公開コントラクトなし。', tr: 'Genel sözleşme yok.', vi: 'Chưa có hợp đồng công khai.' },
  'd.contracts.copy': { en: 'Copy',            zh: '复制',     ko: '복사',     ja: 'コピー',         tr: 'Kopyala',        vi: 'Sao chép' },

  // Social channels
  'd.channels.title': { en: 'Official channels', zh: '官方渠道', ko: '공식 채널', ja: '公式チャネル', tr: 'Resmi kanallar', vi: 'Kênh chính thức' },

  // Sentiment / smart followers
  'd.intel.title':    { en: 'Social intel',    zh: '社交情报', ko: '소셜 인텔', ja: 'ソーシャルインテル', tr: 'Sosyal istihbarat', vi: 'Tình báo xã hội' },
  'd.sentiment':      { en: 'Sentiment (7d)',  zh: '情绪 (7天)', ko: '감성 (7일)', ja: '感情 (7日)',  tr: 'Duygu (7g)',     vi: 'Cảm xúc (7N)' },
  'd.sentiment.bull': { en: 'Bullish',         zh: '看涨',     ko: '강세',     ja: '強気',           tr: 'Yükseliş',       vi: 'Tăng' },
  'd.sentiment.bear': { en: 'Bearish',         zh: '看跌',     ko: '약세',     ja: '弱気',           tr: 'Düşüş',          vi: 'Giảm' },
  'd.sentiment.neutral': { en: 'Neutral',      zh: '中性',     ko: '중립',     ja: '中立',           tr: 'Nötr',           vi: 'Trung lập' },
  'd.sentiment.empty': { en: 'No sentiment signal.', zh: '暂无情绪信号。', ko: '감성 신호 없음.', ja: '感情シグナルなし。', tr: 'Duygu sinyali yok.', vi: 'Không có tín hiệu cảm xúc.' },
  'd.smart.title':    { en: 'Smart followers', zh: '高质量关注者', ko: '스마트 팔로워', ja: 'スマートフォロワー', tr: 'Akıllı takipçiler', vi: 'Người theo dõi chất lượng' },
  'd.smart.count':    { en: '{n} smart accounts', zh: '{n} 位高质量账号', ko: '{n}개 스마트 계정', ja: '{n} 件のスマートアカウント', tr: '{n} akıllı hesap', vi: '{n} tài khoản chất lượng' },
  'd.smart.tag.VC':   { en: 'VC',  zh: 'VC',   ko: 'VC',  ja: 'VC',   tr: 'VC',  vi: 'VC' },
  'd.smart.tag.KOL':  { en: 'KOL', zh: 'KOL',  ko: 'KOL', ja: 'KOL',  tr: 'KOL', vi: 'KOL' },
  'd.smart.tag.Developer': { en: 'Developer', zh: '开发者', ko: '개발자', ja: '開発者', tr: 'Geliştirici', vi: 'Lập trình viên' },
  'd.smart.empty':    { en: 'No smart followers tracked yet.', zh: '暂无追踪到的高质量关注者。', ko: '추적된 스마트 팔로워가 없습니다.', ja: '追跡中のスマートフォロワーなし。', tr: 'Henüz akıllı takipçi yok.', vi: 'Chưa theo dõi người chất lượng.' },

  // Geography
  'd.geo.title':      { en: 'Audience geography', zh: '受众地域',   ko: '오디언스 지역', ja: 'オーディエンス地域', tr: 'Hedef kitle coğrafyası', vi: 'Địa lý người theo dõi' },
  'd.geo.empty':      { en: 'No geography data.', zh: '暂无地域数据。', ko: '지역 데이터 없음.', ja: '地域データなし。', tr: 'Coğrafya verisi yok.', vi: 'Không có dữ liệu địa lý.' },

  // Events timeline
  'd.events.title':   { en: 'Project timeline', zh: '项目时间线', ko: '프로젝트 타임라인', ja: 'プロジェクトタイムライン', tr: 'Proje zaman çizelgesi', vi: 'Mốc thời gian' },
  'd.events.empty':   { en: 'No events recorded.', zh: '暂无事件记录。', ko: '이벤트 기록 없음.', ja: 'イベント記録なし。', tr: 'Etkinlik kaydı yok.', vi: 'Chưa có sự kiện.' },
  'd.events.type.launch':      { en: 'Launch',      zh: '上线',     ko: '런칭',     ja: 'ローンチ',       tr: 'Lansman',         vi: 'Ra mắt' },
  'd.events.type.upgrade':     { en: 'Upgrade',     zh: '升级',     ko: '업그레이드', ja: 'アップグレード', tr: 'Güncelleme',     vi: 'Nâng cấp' },
  'd.events.type.partnership': { en: 'Partnership', zh: '合作',     ko: '파트너십', ja: 'パートナーシップ', tr: 'Ortaklık',     vi: 'Đối tác' },
  'd.events.type.news':        { en: 'News',        zh: '动态',     ko: '소식',     ja: 'ニュース',       tr: 'Haber',           vi: 'Tin tức' },
  'd.events.type.airdrop':     { en: 'Airdrop',     zh: '空投',     ko: '에어드롭', ja: 'エアドロップ',   tr: 'Airdrop',         vi: 'Airdrop' },
  'd.events.type.listing':     { en: 'Listing',     zh: '上所',     ko: '상장',     ja: '上場',           tr: 'Listeleme',       vi: 'Niêm yết' },
  'd.events.type.twitter':     { en: 'X update',    zh: 'X 动态',   ko: 'X 업데이트', ja: 'X 更新',       tr: 'X güncelleme',    vi: 'Cập nhật X' },

  // Unlocks
  'd.unlock.title':   { en: 'Token unlocks · 12M', zh: '代币解锁 · 12月', ko: '토큰 언락 · 12개월', ja: 'トークンアンロック · 12ヶ月', tr: 'Token kilidi · 12A', vi: 'Mở khóa token · 12T' },
  'd.unlock.empty':   { en: 'No upcoming unlocks scheduled.', zh: '近期暂无解锁计划。', ko: '예정된 언락이 없습니다.', ja: '予定されたアンロックなし。', tr: 'Yaklaşan kilit açılışı yok.', vi: 'Không có mở khóa sắp tới.' },

  // Sidebar Wallet alpha
  'd.alpha.title':    { en: 'Wallet alpha',    zh: '钱包阿尔法', ko: '월렛 알파', ja: 'ウォレットアルファ', tr: 'Cüzdan alfa', vi: 'Ví alpha' },
  'd.alpha.body':     { en: 'Connect your wallet to see eligibility probability for {name} and a personalized task plan.', zh: '连接钱包，查看你在 {name} 的资格概率与个性化任务清单。', ko: '지갑을 연결하면 {name}에 대한 자격 확률과 맞춤형 작업 플랜을 확인할 수 있습니다.', ja: 'ウォレットを接続すると、{name} の適格確率とパーソナライズされたタスクプランを確認できます。', tr: 'Cüzdanınızı bağlayın; {name} için uygunluk olasılığınızı ve kişiselleştirilmiş görev planını görün.', vi: 'Kết nối ví để xem xác suất đủ điều kiện cho {name} và kế hoạch nhiệm vụ cá nhân hóa.' },
  'd.alpha.cta':      { en: 'Connect wallet',  zh: '连接钱包', ko: '지갑 연결', ja: 'ウォレット接続', tr: 'Cüzdan bağla', vi: 'Kết nối ví' },
}

export function makeT(lang: Lang) {
  return (key: keyof typeof dict, vars?: Record<string, string | number>) => {
    const entry = dict[key as string]
    let s = entry?.[lang] ?? entry?.en ?? (key as string)
    if (vars) {
      for (const k in vars) s = s.replace(`{${k}}`, String(vars[k]))
    }
    return s
  }
}
