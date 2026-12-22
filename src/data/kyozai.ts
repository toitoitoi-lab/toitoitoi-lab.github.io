// 教材の部屋（児童生徒・家族向け：/kyozai/）と、支援者の部屋（先生・支援者向け：/kyozai/shien/）の目次。
// for に 'honnin' があれば教材の部屋に、'sensei' があれば支援者の部屋に、'qol' があれば QOL（/qol/：くらしと仕事を楽にする道具）に出る（いくつ出してもよい）。
// ※このファイルを手で上げ直すときは、いまの GitHub の版をもとに直す（古い版で上書きすると QOL の項目が消える）。
// 教材はここに1件ずつ書き足す。
// 教材そのものは1か所（GitHub Pages など）にだけ置き、ここは「目次」。
// url は変えないリンク（URL）にする（学校などからも同じリンクで開いてもらうため）。
export type KyozaiKind = 'app' | 'print' | 'slide' | 'video';
export type KyozaiFor = 'sensei' | 'honnin' | 'qol';

export type Limits = { summary: string; lead: string[]; items: string[]; ok?: string; feedback?: { text: string; label: string; url: string } };
// points：説明の箇条書き（<b> だけ使ってよい）。after：箇条書きのあとの段落。feedback：「開く」の下にいつも出すアンケートのボタン。useTitle：「教科と学び方」に出す名前（title とちがうときだけ）
export type More = { points?: string[]; after?: string[]; feedback?: { label: string; url: string }; useTitle?: string };

export type Kyozai = {
  slug: string;            // ページ内の目印（/kyozai/#slug）。変えない
  kind: KyozaiKind;
  for: KyozaiFor[];        // だれ向けか
  kyoka?: string[];        // 関係する教科（manabi.ts の slug）
  komari?: string[];       // 関係する困りごと（site.ts の KOMARI の slug）
  url: string;             // 教材のリンク（URL）
  code?: string;           // コードの場所（GitHub）
  guide?: string;          // 使い方・セットアップの説明
  updated: string;         // 最終更新（YYYY-MM-DD）
  needsSetup?: boolean;    // 自分の Google アカウントでの準備が必要か
  ready?: boolean;         // false なら「準備中」として出す（開くボタンなし）
  // use：「教科と学び方」の教科の欄に出す、使いどころの紹介（kyoka があり、use がある教材だけ出る）
  // limits：押すと開く案内（公開版で使えない機能など）。items・ok は <b> だけ使ってよい。feedback の {link} が感想フォームのリンクになる
  ja: { title: string; text: string; note?: string; use?: string; useTag?: string; limits?: Limits } & More;
  en: { title: string; text: string; note?: string; use?: string; useTag?: string; limits?: Limits } & More;
};

export const KIND_LABEL = {
  ja: { app: 'アプリ', print: 'プリント', slide: 'スライド', video: '動画' },
  en: { app: 'App', print: 'Printable', slide: 'Slides', video: 'Video' },
};
export const FOR_LABEL = {
  ja: { sensei: '先生・支援者', honnin: '児童生徒・家族', qol: 'くらし・QOL' },
  en: { sensei: 'Teachers & supporters', honnin: 'Students & families', qol: 'Everyday life (QOL)' },
};

export const KYOZAI: Kyozai[] = [
  {
    slug: 'manazashi-atelier', kind: 'app', for: ['honnin', 'sensei'], komari: ['sousa', 'tsutaeru'],
    url: 'https://toitoitoi-lab.github.io/manazashi-atelier/',
    code: 'https://github.com/toitoitoi-lab/manazashi-atelier',
    guide: 'https://github.com/toitoitoi-lab/manazashi-atelier#readme',
    updated: '2026-11-02',
    ja: {
      title: 'まなざしアトリエ（見つめて えがく）',
      text: '見つめたところに色が広がる、視線入力のお絵描きアプリです。じっと見るとしゃぼん玉や花がふくらみ、見つめて選ぶ大きなボタンで、いろ・ふで・もようを自分で切り替え、もどる・すすむ・けすもできます。視線入力装置のほか、iPad・iPhone の視線トラッキング、パソコンやタブレットのカメラ、マウス・タッチでも使え、反応の速さをその子に合わせられます。とちゅうの絵を残して、次の時間に続きから描けます。見つけたり、動くものを目で追いかけたり、ふうせんをわったりする「あそぶ」もあります。',
      note: 'ログインなしで使えます。作品と記録は、使っている人のパソコンやタブレットの中だけに保存されます（学校の Google アカウントで設定すると、スプレッドシートに記録する学校版になります）。カメラの映像はどこにも送りません。',
    },
    en: {
      title: 'Manazashi Atelier (paint with your eyes)',
      text: 'An eye-gaze painting app: color spreads where you look, and bubbles or flowers grow while you hold your gaze. Large dwell buttons let the painter change color, brush and pattern, and undo, redo or erase, on their own. Works with eye trackers, iPad/iPhone eye tracking, a laptop or tablet camera, a mouse or touch, with adjustable response speed. Unfinished pictures can be kept and continued next time. (Japanese)',
      note: 'No login needed. Artwork and records stay on the device you are using (set it up with a school Google account to record to a spreadsheet). Camera images are never sent anywhere.',
    },
  },
  {
    slug: 'english-playlist', kind: 'app', for: ['honnin'], kyoka: ['eigo'],
    url: 'https://toitoitoi-lab.github.io/english-playlist/',
    updated: '2026-09-28', ready: false,
    ja: { title: 'ENGLISH PLAYLIST', text: '音楽アプリのような画面で、英語の音を聞いて、まねして、話してみる。' },
    en: { title: 'ENGLISH PLAYLIST', text: 'Listen to English, copy the sounds and try speaking, in a music-app style screen.' },
  },
  {
    slug: 'sensei-assist', kind: 'app', for: ['sensei'], komari: [],
    url: 'https://toitoitoi-lab.github.io/sensei-assist/',
    code: 'https://github.com/toitoitoi-lab/sensei-assist',
    guide: 'https://github.com/toitoitoi-lab/sensei-assist#readme',
    updated: '2026-09-28', needsSetup: true,
    ja: {
      title: 'せんせいアシスト（仮想の児童生徒で支援を学ぶ）',
      text: '不特定の児童生徒を想定した仮想の児童生徒の特性を、自立活動の6区分27項目で置き、典型的に考えられる支援を AI といっしょに考えて学びます。',
      note: '実際の児童生徒のデータは入力しません。AI の機能を使うには、自分の Google アカウントでの準備（無料）が必要です。',
    },
    en: {
      title: 'Sensei Assist (learning support with virtual learners)',
      text: 'Set the traits of a virtual, non-specific learner across 27 items of "activities for independence", and think through typical support together with AI. (Japanese)',
      note: 'Never enter real student data. The AI features need a free setup with your own Google account.',
    },
  },
  {
    slug: 'sunlit-path', kind: 'app', for: ['honnin'], kyoka: ['eigo'],
    url: 'https://toitoitoi-lab.github.io/Sunlit-Path/',
    code: 'https://github.com/toitoitoi-lab/Sunlit-Path',
    guide: 'https://github.com/toitoitoi-lab/Sunlit-Path#readme',
    updated: '2026-12-23',
    ja: {
      title: 'Sunlit Path（4つの入口から学ぶ英語アプリ）',
      useTitle: 'Sunlit Path（場面から英語で伝える）',
      text: '高校生が、中学校の英語から学び直せるアプリです。やりたいことに合わせて、4つの入口から始められます。',
      points: [
        '<b>場面で話す</b>：買い物や道案内など、日常の場面を選んで話します。教科書の文法の順番ではなく、その場面で使う文法を組み合わせて練習します。',
        '<b>文法を順に学ぶ</b>：中学校の文法を、ステップ1から順番に1つずつ学びます。',
        '<b>冒険する</b>：2Dのロールプレイングゲームのように、町の人と英語で話しながら、中学校の英語を復習します。今は第2話まで遊べます。',
        '<b>音と文字</b>：文字の音を覚え、つなげて読んだり、聞いた音を書いたりします（フォニックス）。42の音のうち、今は12の音を練習できます。',
      ],
      after: [
        'ほかに、言いたいことから英語の表現をさがすページと、CEFR（英語力の国際的な目安）の A1〜B2 の単語をのせた辞書があります。',
        'まだ作っている途中です。目の前の生徒の成長に合わせて、少しずつ増やしています。',
        '「音と文字」は、作者が Jolly Phonics の研修で学んだことを生かして、独自に作りました。Jolly Phonics の公式の教材ではありません。',
      ],
      feedback: { label: '感想・アイディアを送る（アンケート）', url: 'https://docs.google.com/forms/d/e/1FAIpQLSc3R8i7D8kRUMzkaInJLEQpUmNowOKodff45p-S1317smjEcg/viewform' },
      note: 'ログインなしで使えます。答えや記録は、使っている人のスマホやパソコンの、ブラウザの中だけに残ります。toi toi toi lab（このサイト）や作者のところには、記録は残りません。声で答えるときは、ブラウザの音声入力を使うので、声がブラウザの会社に送られることがあります。',
      limits: {
        summary: '公開版では使えない機能（学校の Google アカウントで設定すると使えます）',
        lead: ['ここから開くのは「公開版」です。ログインなしで、だれでも使えます。', '学校の Google アカウントの中で動かす「学校版」とちがい、次の機能は使えません。'],
        items: [
          '<b>写真の読み取り</b>：紙に書いた文を写真にとって、文字にすること。写真を見ながら、キーボードで入れることはできます。',
          '<b>ほかの機器で続きから</b>：記録は、使っている人のスマホやパソコンの、そのブラウザの中だけに残ります。機種をかえたり、ブラウザのデータを消したりすると、記録はなくなります。',
          '<b>先生が記録を見ること</b>：生徒の答え・学んだ日・できた文法を、先生がまとめて見たり、集計したりすること。',
          '<b>ノートと学びの記録を、Google ドキュメントに残すこと</b>：公開版では、使っている人のスマホやパソコンの、ブラウザの中だけに残ります。toi toi toi lab（このサイト）や作者のところには、記録は残りません。',
          '<b>先生が、クラスに合わせて音や単語を決めること</b>（「音と文字」）。',
          '<b>冒険の途中で文法の説明を開き、同じ場面にもどること</b>。文法は、ホームの「文法を順に学ぶ」から開けます。',
        ],
        ok: '場面で話す・文法・冒険・音と文字・辞書・読み上げ・声での入力・<b>手書きの読み取り</b>は、公開版でも使えます。',
      },
      useTag: '中学校の英語の復習',
      use: '中学校で習った文法（There is ～、受け身、助動詞、比べる言い方など）を、「自分の町を紹介する」のような場面の中で復習し、高校の表現へつなげます。中学校の英語をもう一度確かめたい高校生や、学び直したい人に。',
    },
    en: {
      title: 'Sunlit Path (an English app with four ways in)',
      useTitle: 'Sunlit Path (say it in English, scene by scene)',
      text: 'An app for high-school students to relearn English from the junior-high level. Start from any of four ways in, depending on what you want to do. (Japanese and English)',
      points: [
        '<b>Speaking by scene</b>: choose an everyday scene, such as shopping or giving directions, and speak. Instead of following the textbook’s grammar order, you practise the grammar used in that scene together.',
        '<b>Grammar step by step</b>: learn junior-high grammar one point at a time, in order from step 1.',
        '<b>Quest</b>: like a 2D role-playing game, review junior-high English while talking with people in a town. Episodes 1 and 2 are available now.',
        '<b>Sounds and Letters</b>: learn the sounds of letters, blend them to read words, and write the sounds you hear (phonics). 12 of the 42 sounds are available now.',
      ],
      after: [
        'There is also a page for finding English expressions from what you want to say, and a dictionary of words at CEFR levels A1–B2 (an international guide to English ability).',
        'The app is still being built. It grows little by little, following the progress of the students the author teaches.',
        'Sounds and Letters was made independently, drawing on what the author learned in Jolly Phonics training. It is not official Jolly Phonics material.',
      ],
      feedback: { label: 'Send impressions and ideas (survey)', url: 'https://docs.google.com/forms/d/e/1FAIpQLSc3R8i7D8kRUMzkaInJLEQpUmNowOKodff45p-S1317smjEcg/viewform' },
      note: 'No login needed. Your answers and records stay only in the browser on the phone or computer you are using. No record is kept on toi toi toi lab (this site) or by the author. When you answer by voice, your browser’s speech recognition is used, so your voice may be sent to the browser’s provider.',
      limits: {
        summary: 'Not available in the public version (available when set up in a school Google account)',
        lead: ['This link opens the public version. Anyone can use it without logging in.', 'Unlike the school version, which runs inside a school’s Google accounts, it does not have these features:'],
        items: [
          '<b>Reading text from photos</b>: turning a photo of handwriting on paper into text. You can still look at the photo and type.',
          '<b>Going on from another device</b>: your record stays only in the browser on the phone or computer you are using. It is lost if you change devices or clear the browser’s data.',
          '<b>Records for teachers</b>: teachers cannot view or total learners’ answers, days studied or grammar results.',
          '<b>Saving notes and learning records to Google Docs</b>: in the public version they stay only in the browser on the phone or computer you are using. No record is kept on toi toi toi lab (this site) or by the author.',
          '<b>Sounds and words chosen by a teacher for a class</b> (in Sounds and Letters).',
          '<b>Opening a grammar page during the quest and returning to the same scene</b>. You can open grammar from the home screen.',
        ],
        ok: 'Speaking by scene, grammar, the quest, sounds and letters, the dictionary, read-aloud, voice input and <b>handwriting reading</b> all work in the public version.',
      },
      useTag: 'Review of junior-high English',
      use: 'Go over junior-high grammar (there is, the passive, modal verbs, comparisons and more) inside everyday scenes such as introducing your town, then step up to high-school expressions. For high-school students who want to review junior-high English, and for anyone relearning it. (Japanese and English)',
    },
  },
  {
    slug: 'kotomusubi', kind: 'app', for: ['qol'], komari: ['tsutaeru'],
    url: 'https://toitoitoi-lab.github.io/kotomusubi/',
    code: 'https://github.com/toitoitoi-lab/kotomusubi',
    guide: 'https://github.com/toitoitoi-lab/kotomusubi#readme',
    updated: '2026-10-17',
    ja: {
      title: 'ことむすび（ことばを えらんで つたえる）',
      text: '話すことが難しい人が、立場・場面・気持ちを選ぶだけで、自分のことばを読み上げて伝えられるアプリ（VOCA）です。50音やアルファベットで自分のことばをつくったり、よく使うことばを「ことば帖」にまとめて印刷したりできます。少ない大きなボタンだけの「かんたんボード」もあります。',
      note: 'ログインなしで使えます。入力した内容は、使っている人のスマホやタブレットの中だけに保存され、外には送りません。緊急通報サービスではありません。学校の端末で開けないときは、アプリの「せってい → このアプリについて」にある Google 版の入口を使ってください。',
    },
    en: {
      title: 'Kotomusubi (choose words, get them across)',
      text: 'A voice output communication aid (VOCA) web app: choose who you are, the scene and what you want to say, and it reads your words aloud. Build your own words from kana or the alphabet, keep favourites in a printable word book, or use the simple board with a few large buttons. (Japanese and English)',
      note: 'No login needed. What you enter is saved only on the phone or tablet you are using and is never sent anywhere. This is not an emergency service.',
    },
  },
  {
    slug: 'techo', kind: 'app', for: ['qol'], komari: ['mitoosu'],
    url: 'https://toitoitoi-lab.github.io/techo/',
    code: 'https://github.com/toitoitoi-lab/techo',
    guide: 'https://github.com/toitoitoi-lab/techo#readme',
    updated: '2026-09-27', needsSetup: true,
    ja: {
      title: 'techo（話すだけで予定が入る手帳）',
      text: '予定やタスクをまとめて話すと、AI が1件ずつに分けて Google カレンダーに入れます。やることに A・B・C の順番を付け、終わらなかったものは翌日に持ち越せます。役割がいくつもある大人や支援者が、「今週いちばん大事なこと」を見渡すための手帳です。',
      note: 'AI の機能に使う Gemini API は、Google の規約で18歳以上の人しか使えず、18歳未満の人が使うことが見込まれるアプリにも組み込めません。そのため techo は大人・支援者向けとし、児童生徒には使わないでください。デモは架空のデータで画面だけ試せます。自分で使うには、自分の Google アカウントでの準備（20分ほど・無料）が必要です。AI の無料枠では入力した内容が Google の改善に使われることがあるので、人に知られたくない予定は入れないでください。',
    },
    en: {
      title: 'techo (a planner you fill in by talking)',
      text: 'Say your plans and tasks in one go, and AI splits them into single entries in Google Calendar. Rank tasks A, B or C and carry unfinished ones over to the next day. A planner for adults and supporters juggling many roles to see what matters most this week. (Japanese)',
      note: 'The Gemini API used for the AI features may only be used by people aged 18 or over under Google’s terms, and may not be built into services likely to be used by under-18s. techo is therefore for adults and supporters only; please do not use it with students. The demo shows the screens with made-up data. To use it yourself, set it up with your own Google account (about 20 minutes, free). On the free AI tier, what you enter may be used to improve Google products, so leave out anything private.',
    },
  },
];
