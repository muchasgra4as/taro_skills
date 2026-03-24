export const CATEGORIES = [
  {
    id: 'career',
    name: 'キャリア・仕事',
    icon: '💼',
    color: '#4A90D9',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    description: '仕事での成長、理想の働き方、達成したいこと',
  },
  {
    id: 'health',
    name: '健康・身体',
    icon: '🌿',
    color: '#27AE60',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    description: '心身の健康、運動、食事、エネルギー',
  },
  {
    id: 'relationships',
    name: '人間関係・愛',
    icon: '💕',
    color: '#E74C8B',
    gradient: 'linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)',
    description: '家族、パートナー、友人、コミュニティ',
  },
  {
    id: 'finance',
    name: 'お金・豊かさ',
    icon: '✨',
    color: '#F39C12',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    description: '経済的自由、収入、資産、豊かさの定義',
  },
  {
    id: 'growth',
    name: '成長・学び',
    icon: '🌱',
    color: '#8E44AD',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    description: 'スキル、知識、精神的成長、自己実現',
  },
  {
    id: 'lifestyle',
    name: 'ライフスタイル',
    icon: '🏡',
    color: '#E67E22',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    description: '住まい、旅行、趣味、日常の過ごし方',
  },
  {
    id: 'contribution',
    name: '社会貢献・使命',
    icon: '🌍',
    color: '#2980B9',
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    description: '社会への影響、使命感、レガシー',
  },
  {
    id: 'creativity',
    name: '創造性・表現',
    icon: '🎨',
    color: '#E74C3C',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    description: '芸術、創作、自己表現、美意識',
  },
]

// 各カテゴリの深掘り質問（段階的に深くなる）
export const QUESTIONS = {
  career: [
    {
      id: 'career-1',
      phase: 'explore',
      question: '仕事において、最も充実感を感じる瞬間はどんな時ですか？',
      placeholder: '例：チームで困難な問題を解決できた時、お客様に感謝された時...',
      followUp: '何がその充実感を生み出していると思いますか？',
    },
    {
      id: 'career-2',
      phase: 'explore',
      question: 'もし何の制約もなかったら、どんな仕事をしていたいですか？',
      placeholder: '例：海外で起業、特定分野の専門家、フリーランス...',
      followUp: 'その仕事の何に惹かれますか？',
    },
    {
      id: 'career-3',
      phase: 'clarify',
      question: '3年後の理想の1日を、朝起きてから夜寝るまで描写してみてください。',
      placeholder: '朝は何時に起きて、どこで、誰と、何をしている...',
    },
    {
      id: 'career-4',
      phase: 'deepen',
      question: 'その理想を実現するために、今の自分に最も必要なものは何だと感じますか？',
      placeholder: 'スキル、経験、人脈、マインドセット...',
    },
    {
      id: 'career-5',
      phase: 'vision',
      question: 'あなたのキャリアビジョンを一言で表すとしたら？',
      placeholder: '例：「テクノロジーで教育を変革するリーダー」',
    },
  ],
  health: [
    {
      id: 'health-1',
      phase: 'explore',
      question: '心身ともに最高のコンディションだった時期を思い出してください。その時、何が違いましたか？',
      placeholder: '例：毎朝ランニングしていた時期、瞑想を続けていた頃...',
    },
    {
      id: 'health-2',
      phase: 'explore',
      question: '健康面で「こうなりたい」と思う理想の状態はどんなものですか？',
      placeholder: '例：エネルギーに満ち溢れている、ストレスに強い...',
    },
    {
      id: 'health-3',
      phase: 'clarify',
      question: 'その理想の健康状態が実現したら、日常生活はどう変わりますか？',
      placeholder: '例：仕事のパフォーマンスが上がる、家族との時間を楽しめる...',
    },
    {
      id: 'health-4',
      phase: 'deepen',
      question: '健康を阻んでいる最大の障壁は何ですか？それを乗り越えるには？',
      placeholder: '例：時間がない→朝15分の習慣から始める...',
    },
    {
      id: 'health-5',
      phase: 'vision',
      question: 'あなたの健康ビジョンを一言で表すとしたら？',
      placeholder: '例：「60歳でフルマラソンを走れる活力」',
    },
  ],
  relationships: [
    {
      id: 'rel-1',
      phase: 'explore',
      question: '人間関係で最も大切にしている価値観は何ですか？',
      placeholder: '例：信頼、誠実さ、深いつながり、自由...',
    },
    {
      id: 'rel-2',
      phase: 'explore',
      question: '理想の人間関係とは、具体的にどんな関係ですか？',
      placeholder: '例：お互いを高め合える、本音で話せる、一緒に成長できる...',
    },
    {
      id: 'rel-3',
      phase: 'clarify',
      question: 'その理想の関係を持っている自分は、日々どんな気持ちで過ごしていますか？',
      placeholder: '例：安心感、充実感、感謝...',
    },
    {
      id: 'rel-4',
      phase: 'deepen',
      question: '今の人間関係で変えたいことは何ですか？そのために自分ができることは？',
      placeholder: '例：もっと感謝を伝える、新しいコミュニティに参加する...',
    },
    {
      id: 'rel-5',
      phase: 'vision',
      question: 'あなたの人間関係ビジョンを一言で表すとしたら？',
      placeholder: '例：「心から信頼し合える仲間に囲まれた人生」',
    },
  ],
  finance: [
    {
      id: 'fin-1',
      phase: 'explore',
      question: 'お金があることで得たい「感覚」は何ですか？',
      placeholder: '例：安心感、自由、選択肢の広さ、家族への安定...',
    },
    {
      id: 'fin-2',
      phase: 'explore',
      question: '経済的に理想の状態とは、具体的にどんな生活ですか？',
      placeholder: '例：好きな時に旅行できる、子どもの教育費に困らない...',
    },
    {
      id: 'fin-3',
      phase: 'clarify',
      question: 'その生活に必要な年収や資産はどのくらいだと思いますか？',
      placeholder: '具体的な数字でなくてもOK。ざっくりとしたイメージで...',
    },
    {
      id: 'fin-4',
      phase: 'deepen',
      question: 'お金と幸せの関係について、あなたはどう考えますか？',
      placeholder: '例：お金は手段、本当に大切なのは...',
    },
    {
      id: 'fin-5',
      phase: 'vision',
      question: 'あなたの豊かさビジョンを一言で表すとしたら？',
      placeholder: '例：「お金の心配なく、好きなことに投資できる自由」',
    },
  ],
  growth: [
    {
      id: 'growth-1',
      phase: 'explore',
      question: '学ぶこと・成長することで、最もワクワクする分野は何ですか？',
      placeholder: '例：テクノロジー、心理学、語学、リーダーシップ...',
    },
    {
      id: 'growth-2',
      phase: 'explore',
      question: '「この人のようになりたい」と思うロールモデルはいますか？その人のどこに惹かれますか？',
      placeholder: '例：ある経営者の決断力、ある作家の表現力...',
    },
    {
      id: 'growth-3',
      phase: 'clarify',
      question: '1年後、どんな新しいスキルや知識を身につけていたいですか？',
      placeholder: '例：英語でプレゼンできる、データ分析ができる...',
    },
    {
      id: 'growth-4',
      phase: 'deepen',
      question: '成長を通じて、最終的にどんな人間になりたいですか？',
      placeholder: '例：周囲に良い影響を与えられる人、深い洞察力を持つ人...',
    },
    {
      id: 'growth-5',
      phase: 'vision',
      question: 'あなたの成長ビジョンを一言で表すとしたら？',
      placeholder: '例：「常に進化し続ける知的冒険者」',
    },
  ],
  lifestyle: [
    {
      id: 'life-1',
      phase: 'explore',
      question: '理想の1週間のスケジュールを自由に描いてみてください。',
      placeholder: '月曜は...、週末は...、平日の夜は...',
    },
    {
      id: 'life-2',
      phase: 'explore',
      question: '住まい、旅行、趣味で理想のライフスタイルは？',
      placeholder: '例：都心のマンション、年2回の海外旅行、週末は趣味に没頭...',
    },
    {
      id: 'life-3',
      phase: 'clarify',
      question: '今のライフスタイルで最も変えたいことは何ですか？',
      placeholder: '例：通勤時間、自由時間の少なさ、運動不足...',
    },
    {
      id: 'life-4',
      phase: 'deepen',
      question: '理想のライフスタイルを実現した自分は、毎日どんな気持ちで目覚めますか？',
      placeholder: '例：ワクワク、穏やか、感謝...',
    },
    {
      id: 'life-5',
      phase: 'vision',
      question: 'あなたのライフスタイルビジョンを一言で表すとしたら？',
      placeholder: '例：「自然と都市を行き来する、創造的な暮らし」',
    },
  ],
  contribution: [
    {
      id: 'contrib-1',
      phase: 'explore',
      question: '世の中で最も解決したい問題や課題は何ですか？',
      placeholder: '例：教育格差、環境問題、孤独の問題...',
    },
    {
      id: 'contrib-2',
      phase: 'explore',
      question: '自分の経験やスキルで、誰かの役に立てると感じることは何ですか？',
      placeholder: '例：技術指導、メンタリング、コンテンツ発信...',
    },
    {
      id: 'contrib-3',
      phase: 'clarify',
      question: '100年後、あなたが残したいレガシーは何ですか？',
      placeholder: '例：次世代の教育に革新をもたらした、コミュニティを作った...',
    },
    {
      id: 'contrib-4',
      phase: 'deepen',
      question: '社会貢献と自分の幸福は、どう両立させたいですか？',
      placeholder: '例：仕事そのものが社会貢献になる状態...',
    },
    {
      id: 'contrib-5',
      phase: 'vision',
      question: 'あなたの使命ビジョンを一言で表すとしたら？',
      placeholder: '例：「技術の力で教育の機会均等を実現する」',
    },
  ],
  creativity: [
    {
      id: 'create-1',
      phase: 'explore',
      question: '創作活動や自己表現で、最も楽しいと感じることは何ですか？',
      placeholder: '例：文章を書く、音楽を作る、デザインする、写真を撮る...',
    },
    {
      id: 'create-2',
      phase: 'explore',
      question: 'もし才能が保証されているとしたら、何を創りたいですか？',
      placeholder: '例：小説、アプリ、音楽アルバム、映画...',
    },
    {
      id: 'create-3',
      phase: 'clarify',
      question: 'あなたの創造性を通じて、人々にどんな感情や体験を届けたいですか？',
      placeholder: '例：感動、インスピレーション、癒し、笑い...',
    },
    {
      id: 'create-4',
      phase: 'deepen',
      question: '創造的な活動に、もっと時間やエネルギーを使うために、何を変えられますか？',
      placeholder: '例：朝の時間を使う、不要な活動を減らす...',
    },
    {
      id: 'create-5',
      phase: 'vision',
      question: 'あなたの創造性ビジョンを一言で表すとしたら？',
      placeholder: '例：「言葉で人の心に火を灯すクリエイター」',
    },
  ],
}

export const PHASE_LABELS = {
  explore: '探索',
  clarify: '明確化',
  deepen: '深掘り',
  vision: 'ビジョン化',
}

export const PHASE_DESCRIPTIONS = {
  explore: 'まずは自由に想いを広げましょう',
  clarify: '具体的なイメージを描きましょう',
  deepen: '本質に迫りましょう',
  vision: 'ビジョンとして結晶化しましょう',
}
