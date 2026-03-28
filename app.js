// ==========================================
// 弔辞・お悔やみ文ジェネレーター
// テンプレートベース生成（API不要）
// ==========================================

// --- タブ定義 ---
const TABS = ['choji', 'okuyami', 'moshu'];

// --- テンプレート定義 ---
// {name}: 故人の名前, {rel}: 故人との関係, {myname}: 自分の名前, {episode}: エピソード

const TEMPLATES = {

  // =====================
  // 弔辞（5パターン）
  // =====================
  choji: {
    formal: [
      {
        label: '標準（親族向け）',
        text: (d) => `謹んでお悔やみ申し上げます。

私は${d.name}様の${d.rel}にあたります、${d.myname}と申します。

${d.name}様は、いつも温かく、穏やかな笑顔で私たちを見守り続けてくださいました。
${d.episodeBlock}
${d.name}様とともに過ごした日々は、かけがえのない宝であり、私の心の中に永遠に生き続けることでしょう。

どうか安らかにお休みください。
${d.name}様のご冥福を心よりお祈り申し上げます。

${d.myname}`
      },
      {
        label: '職場・上司向け',
        text: (d) => `謹んでお悔やみ申し上げます。

私は、${d.name}様の${d.rel}として、長年お世話になりました${d.myname}でございます。

${d.name}様は、常に誠実で、周囲への思いやりを忘れることのない方でいらっしゃいました。
${d.episodeBlock}
${d.name}様からいただいた数多くのご指導とご恩は、私の仕事の礎となっております。その教えを胸に、これからも精進して参ります。

${d.name}様、どうかゆっくりお休みください。
ご冥福を心よりお祈り申し上げます。

${d.myname}`
      },
      {
        label: '親友・同世代向け',
        text: (d) => `謹んでお悔やみ申し上げます。

${d.name}さん、あなたとは${d.rel}として、長い年月を共に過ごしてきました。
私は${d.myname}です。

${d.episodeBlock}
あなたのことを思うと、懐かしい記憶がいくつも浮かんできます。笑い合い、励まし合い、時には言い争いながらも、いつも傍にいてくれた。

これからも、あなたのことを忘れることはありません。
どうか安らかに。

${d.myname}`
      },
      {
        label: '恩師・先生向け',
        text: (d) => `謹んでお悔やみ申し上げます。

私は${d.name}先生の${d.rel}でした、${d.myname}と申します。

${d.name}先生には、ただ学問の知識だけでなく、生きることへの姿勢を教えていただきました。
${d.episodeBlock}
先生の言葉は、今もなお私の心の深いところに残り、迷うたびに道を示してくれています。

先生、どうかゆっくりお休みください。
心よりご冥福をお祈り申し上げます。

${d.myname}`
      },
      {
        label: '祖父母向け',
        text: (d) => `謹んでお悔やみ申し上げます。

${d.name}${d.rel === '祖父' || d.rel === '祖母' ? 'さん' : '様'}、長い間、本当にありがとうございました。
${d.myname}です。

${d.episodeBlock}
子どもの頃から、いつも笑顔で迎えてくれたあなたのことが、大好きでした。
あなたの大きな手のぬくもりを、私は一生忘れません。

これからも、ずっと見守っていてください。
ゆっくり休んでね。

${d.myname}`
      }
    ],
    simple: [
      {
        label: '標準（シンプル）',
        text: (d) => `謹んでお悔やみ申し上げます。

${d.name}様の${d.rel}、${d.myname}です。
${d.episodeBlock}
${d.name}様のご冥福を心よりお祈り申し上げます。

${d.myname}`
      },
      {
        label: '職場向け（簡潔）',
        text: (d) => `${d.name}様、長い間お世話になりました。

${d.rel}の${d.myname}です。
${d.episodeBlock}
ご指導への感謝を胸に、これからも精進して参ります。
どうかゆっくりお休みください。

${d.myname}`
      },
      {
        label: '親しい間柄（簡潔）',
        text: (d) => `${d.name}さん、本当にお疲れ様でした。

${d.rel}の${d.myname}です。
${d.episodeBlock}
あなたのことを、ずっと覚えています。
どうか安らかに。

${d.myname}`
      },
      {
        label: '祖父母向け（簡潔）',
        text: (d) => `${d.name}さん、ありがとうございました。

${d.myname}です。
${d.episodeBlock}
これからもずっと見守っていてください。
ゆっくり休んでね。

${d.myname}`
      },
      {
        label: '恩師向け（簡潔）',
        text: (d) => `${d.name}先生、ありがとうございました。

教え子の${d.myname}です。
${d.episodeBlock}
先生の言葉は、今も私の中で生き続けています。
どうか安らかにお休みください。

${d.myname}`
      }
    ]
  },

  // =====================
  // お悔やみメッセージ（4パターン）
  // =====================
  okuyami: {
    formal: [
      {
        label: 'LINEメッセージ（一般）',
        text: (d) => `このたびは${d.name}様のご逝去の報に接し、謹んでお悔やみ申し上げます。

突然のことで、どれほどのお気持ちかと拝察申し上げます。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
ご遺族の皆様に、心よりお悔やみ申し上げますとともに、${d.name}様のご冥福をお祈りいたします。

${d.myname}`
      },
      {
        label: 'メッセージカード（丁寧）',
        text: (d) => `${d.name}様のご逝去を悼み、謹んでお悔やみ申し上げます。

在りし日のお姿を偲びながら、心よりご冥福をお祈りいたします。

${d.myname}`
      },
      {
        label: '職場関係への返信',
        text: (d) => `ご連絡ありがとうございます。
${d.name}様のご逝去を伺い、大変驚いております。

${d.name}様には大変お世話になっておりました。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
ご家族の皆様のお悲しみをお察しし、心よりお悔やみ申し上げます。
どうかお力落としのないよう、お体を大切になさってください。

${d.myname}`
      },
      {
        label: '遠方で参列できない場合',
        text: (d) => `${d.name}様のご逝去を伺い、心よりお悔やみ申し上げます。

遠方のため直接お伺いできないことをお許しください。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
${d.name}様のご冥福をお祈りし、メッセージをお送りさせていただきます。
どうかご家族の皆様もご自愛ください。

${d.myname}`
      }
    ],
    simple: [
      {
        label: 'LINE（シンプル）',
        text: (d) => `${d.name}様のご逝去を伺い、大変悲しい気持ちでいます。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
心よりご冥福をお祈りしています。
無理せず、どうかゆっくり休んでね。

${d.myname}`
      },
      {
        label: 'メッセージカード（短め）',
        text: (d) => `${d.name}様のご冥福をお祈り申し上げます。
どうかゆっくりお休みください。

${d.myname}`
      },
      {
        label: '親しい友人への返信',
        text: (d) => `本当に辛かったね。
${d.name}さんのこと、${d.myname}もすごく残念に思ってる。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
あなたのこと心配してるから、何かあれば連絡してね。
いつでもそばにいるよ。

${d.myname}`
      },
      {
        label: '職場関係（簡潔）',
        text: (d) => `${d.name}様のご逝去の報に接し、謹んでお悔やみ申し上げます。
ご家族の皆様のご健康をお祈りしております。

${d.myname}`
      }
    ]
  },

  // =====================
  // 喪主挨拶（4パターン）
  // =====================
  moshu: {
    formal: [
      {
        label: '精進落とし（会食開始時）',
        text: (d) => `本日は、${d.name}の葬儀・告別式にご参列いただきまして、誠にありがとうございました。

おかげさまで、滞りなく葬儀を終えることができました。故人もさぞかし喜んでいることと存じます。

${d.episodeBlock ? d.episodeBlock + '\n' : ''}

本来であれば、もっとゆっくりとお礼を申し上げたいところでございますが、本日はささやかではありますが、お食事の席を設けさせていただきました。故人の思い出話などをお聞かせいただければ幸いです。

どうかお時間の許す限り、ごゆっくりとおくつろぎください。
本日は本当にありがとうございました。

喪主　${d.myname}`
      },
      {
        label: '精進落とし（会食終了時）',
        text: (d) => `本日はお忙しい中、${d.name}の葬儀にご参列いただきまして、心よりお礼申し上げます。

皆様から温かいお言葉をいただき、遺族一同、心強く感じております。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
故人が皆様に支えていただいた人生を、遺族としても誇りに思います。

これからは、残された家族で力を合わせ、故人の意志を引き継いで参りたいと思っております。

引き続き、ご指導のほどよろしくお願い申し上げます。
本日は誠にありがとうございました。

喪主　${d.myname}`
      },
      {
        label: '四十九日法要後の挨拶',
        text: (d) => `本日は${d.name}の四十九日法要にご参列いただきまして、誠にありがとうございました。

これにて、${d.name}も無事に成仏できたものと思っております。
皆様からのあたたかいお気持ちに、深く感謝申し上げます。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
今後とも、遺族に変わらぬご支援をいただけますよう、よろしくお願い申し上げます。

本日は誠にありがとうございました。

喪主　${d.myname}`
      },
      {
        label: '一周忌法要後の挨拶',
        text: (d) => `本日は${d.name}の一周忌法要にお越しいただきまして、誠にありがとうございます。

早いもので、故人が旅立ちましてから一年が経ちました。皆様のあたたかいご支援のおかげで、遺族も少しずつ日常を取り戻してきております。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
これからも変わらぬおつき合いをよろしくお願い申し上げます。

本日は誠にありがとうございました。

喪主　${d.myname}`
      }
    ],
    simple: [
      {
        label: '精進落とし（簡潔）',
        text: (d) => `本日は${d.name}の葬儀にお越しいただき、ありがとうございました。
${d.episodeBlock ? d.episodeBlock + '\n' : ''}
皆様のおかげで無事に葬儀を終えることができました。

どうぞごゆっくりお過ごしください。
本日は本当にありがとうございました。

喪主　${d.myname}`
      },
      {
        label: '会食終了時（簡潔）',
        text: (d) => `本日はお忙しい中、ありがとうございました。

皆様の温かいお言葉が、遺族の大きな支えになっております。
今後ともどうぞよろしくお願い申し上げます。

喪主　${d.myname}`
      },
      {
        label: '四十九日（簡潔）',
        text: (d) => `本日はお集まりいただきありがとうございました。
${d.name}も皆様にお見送りいただき、喜んでいることと思います。

今後とも変わらぬご支援をよろしくお願い申し上げます。

喪主　${d.myname}`
      },
      {
        label: '一周忌（簡潔）',
        text: (d) => `本日は${d.name}の一周忌法要にお越しいただき、誠にありがとうございます。

一年が経ちましたが、皆様の温かさに支えられております。
引き続きよろしくお願い申し上げます。

喪主　${d.myname}`
      }
    ]
  }
};

// --- デフォルトエピソード ---
const DEFAULT_EPISODES = {
  choji: 'お会いするといつも温かく迎えてくださり、さりげない気遣いでいつも心を和ませてくださいました。',
  okuyami: '',
  moshu: 'いつも家族を大切にし、周囲への感謝を忘れない人でした。'
};

// --- アプリの状態 ---
let currentTab = 'choji';
let currentPattern = 0;

// --- DOM取得 ---
const tabBtns = document.querySelectorAll('.tab-btn');
const patternButtons = document.getElementById('pattern-buttons');
const generateBtn = document.getElementById('generate-btn');
const outputBox = document.getElementById('output-box');
const copyBtn = document.getElementById('copy-btn');
const copyNotice = document.getElementById('copy-notice');
const outputCharCount = document.getElementById('output-char-count');
const episodeInput = document.getElementById('episode');
const episodeCount = document.getElementById('episode-count');

// --- タブ切り替え ---
function switchTab(tab) {
  currentTab = tab;
  currentPattern = 0;

  tabBtns.forEach(btn => {
    const isActive = btn.dataset.tab === tab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive);
  });

  renderPatternButtons();
  clearOutput();
}

// --- パターンボタン生成 ---
function renderPatternButtons() {
  const style = getStyle();
  const patterns = TEMPLATES[currentTab][style];

  patternButtons.innerHTML = '';
  patterns.forEach((p, i) => {
    const btn = document.createElement('button');
    btn.className = 'pattern-btn' + (i === currentPattern ? ' active' : '');
    btn.textContent = p.label;
    btn.addEventListener('click', () => selectPattern(i));
    patternButtons.appendChild(btn);
  });
}

function selectPattern(index) {
  currentPattern = index;
  const btns = patternButtons.querySelectorAll('.pattern-btn');
  btns.forEach((b, i) => b.classList.toggle('active', i === index));
}

function getStyle() {
  const checked = document.querySelector('input[name="style"]:checked');
  return checked ? checked.value : 'formal';
}

// --- ラジオ変更でパターン再描画 ---
document.querySelectorAll('input[name="style"]').forEach(radio => {
  radio.addEventListener('change', () => {
    currentPattern = 0;
    renderPatternButtons();
    clearOutput();
  });
});

// --- エピソード文字数カウント ---
episodeInput.addEventListener('input', () => {
  const len = episodeInput.value.length;
  episodeCount.textContent = `${len} / 200文字`;
});

// --- 出力クリア ---
function clearOutput() {
  outputBox.innerHTML = '<p class="output-placeholder">左の入力フォームに情報を入力して「文章を生成する」ボタンを押してください。</p>';
  outputCharCount.textContent = '';
  copyNotice.textContent = '';
}

// --- 文章生成 ---
function generate() {
  const name = document.getElementById('deceased-name').value.trim();
  const rel = document.getElementById('relationship').value.trim();
  const myname = document.getElementById('my-name').value.trim();
  const episodeRaw = episodeInput.value.trim();
  const style = getStyle();

  // バリデーション
  if (!name || !rel || !myname) {
    shakeButton();
    showValidationError();
    return;
  }

  const episode = episodeRaw || DEFAULT_EPISODES[currentTab];

  // エピソードブロック（空の場合は空行）
  const episodeBlock = episode ? episode : '';

  const data = { name, rel, myname, episode, episodeBlock };

  const patterns = TEMPLATES[currentTab][style];
  const selectedIndex = Math.min(currentPattern, patterns.length - 1);
  const templateFn = patterns[selectedIndex].text;

  const text = templateFn(data).trim();

  // 出力
  outputBox.textContent = text;
  outputCharCount.textContent = `${text.length}文字`;
  copyNotice.textContent = '';

  // スムーズスクロール（スマホ用）
  if (window.innerWidth <= 768) {
    document.getElementById('output-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// --- バリデーションエラー表示 ---
function showValidationError() {
  const fields = [
    { id: 'deceased-name', label: '故人のお名前' },
    { id: 'relationship', label: '故人との関係' },
    { id: 'my-name', label: 'あなたのお名前' }
  ];

  fields.forEach(f => {
    const el = document.getElementById(f.id);
    if (!el.value.trim()) {
      el.style.borderColor = '#c0392b';
      el.placeholder = `${f.label}を入力してください`;
      el.addEventListener('input', () => {
        el.style.borderColor = '';
      }, { once: true });
    }
  });
}

// --- ボタンシェイクアニメーション ---
function shakeButton() {
  generateBtn.style.animation = 'none';
  generateBtn.offsetHeight; // reflow
  generateBtn.style.animation = 'shake 0.4s ease';
  generateBtn.addEventListener('animationend', () => {
    generateBtn.style.animation = '';
  }, { once: true });
}

// --- コピー機能 ---
function copyText() {
  const text = outputBox.textContent;
  if (!text || outputBox.querySelector('.output-placeholder')) {
    copyNotice.textContent = '先に文章を生成してください';
    copyNotice.style.color = '#9e9e9e';
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showCopySuccess();
    }).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showCopySuccess();
  } catch (e) {
    copyNotice.textContent = 'コピーに失敗しました。テキストを手動で選択してください。';
    copyNotice.style.color = '#c0392b';
  }
  document.body.removeChild(textarea);
}

function showCopySuccess() {
  copyNotice.textContent = 'コピーしました！';
  copyNotice.style.color = 'var(--color-gold)';
  copyBtn.textContent = 'コピー済み';
  setTimeout(() => {
    copyNotice.textContent = '';
    copyBtn.textContent = 'コピー';
  }, 2500);
}

// --- イベントリスナー ---
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

generateBtn.addEventListener('click', generate);
copyBtn.addEventListener('click', copyText);

// --- シェイクアニメーション定義 ---
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(style);

// --- 初期化 ---
renderPatternButtons();
