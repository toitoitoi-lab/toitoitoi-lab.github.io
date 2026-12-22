// お知らせ・更新履歴。新しいものを「いちばん上」に1行足すだけで、
// トップ・支援する人の部屋の「お知らせ欄」と、/updates/ の履歴ページの両方に反映される。
// date は YYYY-MM-DD。ja / en は、それぞれの言語の1文（です・ます調、短く）。
// href を入れると、その文の後ろに「くわしく」のリンクが付く（サイト内は / から始める）。
// 同じ日の更新は1件にまとめる（「○月○日更新分：」で始める）。休日の細かな修正は、その都度足さず、まとめて1件で出す。
// 新しく増えたもの（アプリ・教材を GitHub で公開、記事やコーナーの追加）は必ず書く。アプリの版の更新は、大きな更新（新しい機能が増えた・v1→v2 など）だけ書く。
// 細かい版の更新（v1.16.4→v1.16.5 など）は書かない。教材・QOL のページに、各アプリの version.json から「バージョンと更新日」が自動で出るため。
//   例：「〇〇（何をする道具か）を GitHub で公開しました。」「記事『〇〇』を追加しました。」。書く順は「増えたもの → 直したこと」。

// title：見出し（短く）。お知らせ欄と履歴では、見出しだけを出し、クリックで本文がひらく。
// pin: true にしたものは、お知らせ欄で最初からひらいて上に出す（なければ最新の1件をひらく）。
export type Update = { date: string; title: { ja: string; en: string }; ja: string; en: string; href?: string; jaOnly?: boolean; pin?: boolean }; // jaOnly: 日本語版だけのページ（英語版からも日本語ページへ）

export const UPDATES: Update[] = [
  {
    date: '2026-12-23',
    title: { ja: '英語アプリ「Sunlit Path」に「冒険する」と「音と文字」を追加', en: 'English app “Sunlit Path”: a quest and Sounds and Letters added' },
    ja: '入口を「場面で話す」「文法を順に学ぶ」「冒険する」「音と文字」の4つに整理しました。使った感想やアイディアを送れるアンケートも用意しました。',
    en: 'The English app “Sunlit Path” now has four ways in: Speaking by scene, Grammar step by step, Quest and Sounds and Letters. A survey for sending your impressions and ideas has also been added.',
    href: '/kyozai/#sunlit-path',
  },
  {
    date: '2026-12-17',
    title: { ja: '英語アプリ「Sunlit Path」を v0.37 に更新', en: 'English app “Sunlit Path” updated to v0.37' },
    ja: '英語アプリ「Sunlit Path」を v0.37 に更新しました。レベルに「B1まで」「B2まで」を加え、辞書も B2 までになりました。文法を1つずつ練習する「文法フォーカス」（現在完了・助動詞・to不定詞・受け身。使い方ごとの練習、似た文法とくらべる練習、まとめテストつき）、聞いて単語を並べて文をつくる「ならべて深める」、文章を読んで聞いて答える「6 読む」を加えました。新しいテーマ「A Day Abroad」では、世界の50以上の都市の地図で道案内をしながら、旅で使う英語を練習できます。学んだ日やできるようになったことを残す「学びの記録」、色や文字の太さの設定も加えました。',
    en: 'Updated the English app “Sunlit Path” to v0.37. New levels “up to B1” and “up to B2”, with the dictionary now reaching B2. A new grammar focus practises one point at a time (present perfect, modal verbs, to-infinitives, the passive), with practice for each use, comparisons with similar grammar and a final check. “Build it” lets you listen and put words in order to make a sentence, and a new reading step adds reading and listening with questions. In the new theme “A Day Abroad”, you practise travel English while giving directions on maps of more than 50 cities around the world. A learning record (days studied and what you can now do) and settings for colors and text weight were also added.',
    href: '/kyozai/#sunlit-path',
  },
  {
    date: '2026-11-28',
    title: { ja: 'ドイツ語版（Deutsch）を公開', en: 'German version (Deutsch) published' },
    ja: 'ドイツ語版を公開しました。英語版と同じページを、ドイツ語で読めます。各ページのいちばん上に「日本語・English・Deutsch」の切りかえを置き、お問い合わせもドイツ語で使えるようにしました。',
    en: 'Published a German version of the site, with the same pages as the English version. A language switch (日本語・English・Deutsch) now sits at the top of every page, and the contact form works in German too.',
  },
  {
    date: '2026-11-08',
    title: { ja: '記事「生成 AI で教材を作るときの著作権」を公開', en: 'Article: copyright when making materials with generative AI' },
    ja: '生成 AI で作る教材・教具の著作権について、文化庁などが公開している資料をもとに注意書きをまとめた記事を公開しました。授業の中・家庭学習・公開など場面ごとに扱いがちがうこと、許可は一件ずつであることを書いています。教材の部屋・支援者の部屋・QOL・教科と学び方・学び方のコツの各ページにも、この案内を入れました。',
    en: 'Published an article on copyright when making teaching materials and tools with generative AI, based on guidance published by the Agency for Cultural Affairs and others: how use in class, for home learning and online publication differ, and why permission is case by case. A short notice now appears on every materials-related page (Japanese only for now).',
    href: '/articles/ai-chosakuken/', jaOnly: true,
  },
  {
    date: '2026-11-03',
    title: { ja: '学び方のコツ「時間を区切る」「絵とことば」「人に説明」を公開', en: 'Three more learning tips with AT ideas' },
    ja: '学び方のコツのうち、「時間を区切って、終わりを見せる」「絵とことばを、セットにする」「人に説明してみる」の3つのくわしいページを公開しました。タイマーや触図、VOCA、音声認識、AI などの AT（支援技術）をどう使うとよいかを、国内外の実践や研究から提案しています。',
    en: 'Published full pages for three learning tips: show when it ends, pair pictures with words, and explain it to someone. Each suggests ways to use assistive technology such as timers, tactile graphics, voice output aids, speech recognition and AI, drawn from practice and research in Japan and abroad (Japanese only for now).',
    href: '/manabi/#kotsu', jaOnly: true,
  },
  {
    date: '2026-11-02',
    title: { ja: '学び方のコツ「耳でも学べる」を公開・「まなざしアトリエ」を v1.19.1 に更新', en: 'Learning tip “You can learn by ear” and “Manazashi Atelier” v1.19.1' },
    ja: '11月2日更新分：学び方のコツ「耳でも学べる」のくわしいページを公開しました。読み上げや字幕、AI の声の説明などの AT（支援技術）をどう使うとよいかを、国内外の実践や研究から提案しています。「まなざしアトリエ」を v1.19.1 に更新しました。動くものを目で追いかける「ついてきて」と、見つめたふうせんがわれる「ふうせん」の2つのあそびを加え、入り口の「あそぶ」で選べるようにしました。カメラで使うときは、光るボタンが自動で順に進み、決めたいところで目をとじると決まる選び方を加えました。設定を「ひとつ前」や「はじめ」にもどせるようにしました。下を見たときの反応をよくし、上下左右それぞれの「動きの強さ」を合わせられるようにしました（目の動きにかたよりのある子のために）。',
    en: 'Updates on 2 November: published the full page for the learning tip “You can learn by ear”, with ideas for using text-to-speech, captions and AI audio descriptions, drawn from practice and research in Japan and abroad (Japanese only for now). Updated “Manazashi Atelier” to v1.19.1. Added two gaze games, “follow me” (follow a moving object with your eyes) and “balloons” (look at a balloon to pop it), chosen from the “play” button. With a camera, the highlight can now move through the buttons on its own, and closing your eyes selects. Settings can be undone or reset. Looking down responds better, and movement strength can be adjusted separately for up, down, left and right.',
    href: '/manabi/kotsu/mimide/', jaOnly: true,
  },
  {
    date: '2026-11-01',
    title: { ja: '「まなざしアトリエ」を v1.17.2 に更新', en: '“Manazashi Atelier” updated to v1.17.2' },
    ja: '「まなざしアトリエ」を v1.17.2 に更新しました。見つめて見つけるあそび「あそぶ（みつけて）」と、音楽（ジングルベルなど）を加えました。とちゅうの絵を「のこす」で残し、次の時間に「つづきから」描けるようにしました（自動保存つき）。iPad・iPhone の視線トラッキングに対応し、入力方法を選ぶとその子に合う設定にそろうようにしました。反応の速さを3段階とスライダーで選べ、「ためし描き」で確かめられます。ボタンの場所と絵の紙をはっきり分け、作品を写真アプリに保存できるようにし、設定を4つのまとまりに整理しました。',
    en: 'Updated “Manazashi Atelier” to v1.17.2. Added a “find it” gaze game and background music, and unfinished pictures can now be kept and continued next time (with autosave). It now supports iPad/iPhone eye tracking, and choosing an input method sets matching defaults. Response speed has three presets plus a slider, with a test area. The button area and the drawing paper are now clearly separated, artwork can be saved to the Photos app, and settings are grouped into four sections.',
    href: '/kyozai/#manazashi-atelier',
  },
  {
    date: '2026-10-31',
    title: { ja: '視線入力のお絵描きアプリ「まなざしアトリエ」を公開・「QOL」を追加', en: 'Eye-gaze painting app “Manazashi Atelier” and a new QOL room' },
    ja: '視線入力でお絵描きできるアプリ「まなざしアトリエ」を GitHub で公開し、教材の部屋と支援者の部屋に載せました。視線入力装置のほか、パソコンやタブレットのカメラでも使え、作品と「見ていた記録」を残せます。くらしと仕事を楽にする道具を集めた「QOL」を上のメニューに加え、ことばを選んで伝えるアプリ「ことむすび」と、話すだけで予定が入る手帳「techo」を載せました。つくったアプリを画面つきで全部見られる GitHub のアプリ一覧への入口を、トップの「アプリと道具」に置きました。',
    en: 'Published “Manazashi Atelier”, an eye-gaze painting app, on GitHub and added it to both materials rooms. It works with eye trackers or a laptop or tablet camera, and keeps artwork along with a record of where the painter looked. Added a new “QOL” room to the menu for tools for everyday life, with “Kotomusubi” (choose words and have them read aloud) and “techo” (a planner you fill in by talking). The new “Apps and tools” section on the home page links to the full app list on GitHub.',
    href: '/kyozai/#manazashi-atelier',
  },
  {
    date: '2026-10-21',
    title: { ja: '英語アプリ「Sunlit Path」と記事「世界の AT ノート」を公開ほか', en: 'English app “Sunlit Path”, “World AT notes” and more' },
    ja: '10月21日更新分：中学校の英語の復習アプリ「Sunlit Path」を GitHub で公開し、教材の部屋に載せました。記事に「世界の AT ノート」（海外の支援技術と AI の新しい動き）を追加しました。困りごとの「聞く・見る」「読む」に、Chromebook を使った実践の紹介を加えました。「つくりたい方へ」に、アプリを子どもに合わせて変える方法を加え、お問い合わせを作り直しました。「支援の前に、立ち止まる」の説明を分かりやすくしました。',
    en: 'Updates on 21 October: published “Sunlit Path”, an app for reviewing junior high school English, on GitHub and added it to the materials room. Added “World AT notes” (assistive technology and new AI developments from around the world). Added Chromebook practice examples to the “Listening & seeing” and “Reading” pages. “For builders” now explains how to adapt an app for a child, and the contact form was redesigned. Clearer wording in “Pause before you support”.',
    href: '/articles/sekai/', jaOnly: true,
  },
  {
    date: '2026-10-18',
    title: { ja: 'サイト名を「toi toi toi lab」に・強調色を追加', en: 'New site name and accent colors' },
    ja: 'サイト名を「toi toi toi lab」にしました。表示設定に「強調色」（ライム・イエロー・シアン）を加え、ライト・ダークのどちらでも選べるようにしました。',
    en: 'The site is now called “toi toi toi lab”. Display settings now include an accent color (lime, yellow or cyan) for both light and dark.',
  },
  {
    date: '2026-10-13',
    title: { ja: '「支援の前に、立ち止まる」を作り直しました', en: '“Pause before you support” rebuilt' },
    ja: '「支援の前に、立ち止まる」を作り直しました。スライダーで、あなたの得意と子どもに届くわかり方を置くと、2つが重なる所（ベン図）、ICT・AIで補う所、強みを行動の言葉にした「強みのことば」が出ます。',
    en: 'Rebuilt “Pause before you support”: set sliders for your strengths and how the child understands best, and see where they overlap (a Venn diagram), where ICT and AI can fill the gap, and your strengths put into plain words (Japanese only for now).',
    href: '/tachidomaru/', jaOnly: true,
  },
  {
    date: '2026-10-10',
    title: { ja: '「支援の前に、立ち止まる」を追加ほか', en: 'Added “Pause before you support” and more' },
    ja: '10月10日更新分：「支援の前に、立ち止まる」を追加しました。結論と「明日からの手立て」が先に出る形にし、Word形式で保存できるようにしました。表示設定に「説明の量」を加えました。',
    en: 'Updates on 10 October: added “Pause before you support”, which leads with the conclusion and next steps and can be saved as a Word file. Added an “amount of explanation” display setting (Japanese only for now).',
    href: '/tachidomaru/', jaOnly: true,
  },
  {
    date: '2026-10-04',
    title: { ja: '操作ボタンの並びを変えました', en: 'Action buttons rearranged' },
    ja: '操作ボタンの並びを変えました。「動かす」を端に、「たたむ／ひらく」をその内側に置き、ボタンは反対側にひらきます。',
    en: 'Rearranged the action buttons: “Move” sits at the edge, “Fold/Open” next to it, and the buttons open toward the other side.',
    href: '/about/#mieyasusa',
  },
  {
    date: '2026-09-30',
    title: { ja: '操作ボタンの固定・せんせいアシスト更新ほか', en: 'Fixed buttons, Sensei Assist update and more' },
    ja: '9月30日更新分：操作ボタンを「画面の最上部」にも固定できるようにしました。せんせいアシスト v1.1.2（公開版）を更新しました。利用ルールを、使う直前の場所で一行お知らせするようにしました。困りごと・立場のページに「印刷・保存する」を加えました。',
    en: 'Updates on 30 September: the action buttons can be fixed to the top edge; Sensei Assist v1.1.2 (public) updated; a one-line note about the terms of use where you use materials; “Print / Save” added to the needs and role pages.',
  },
  {
    date: '2026-09-28',
    title: { ja: '教材の部屋を2つに分けました', en: 'Materials room split in two' },
    ja: '教材の部屋を、児童生徒・家族向けと支援者向けの2つに分けました。',
    en: 'Split the materials room in two: one for learners and families, one for supporters.',
    href: '/kyozai/',
  },
  {
    date: '2026-09-27',
    title: { ja: '利用ルールを公開しました', en: 'Terms of use published' },
    ja: '利用ルールを公開しました。',
    en: 'Published the terms of use.',
    href: '/rules/',
  },
];

export const SHOW_COUNT = 4; // お知らせ欄に出す件数（これより古いものは履歴ページへ）
