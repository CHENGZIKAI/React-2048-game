// i18n text
const data = {
  lang: ['cn', 'en'],
  default: 'cn',
  text: {
    title: { cn: 'React 2048', en: 'React 2048' },
    home: {
      cn: '首页',
      en: 'Home'
    },
    comments: {
      cn: '留言',
      en: 'Comments'
    },
    ranking: {
      cn: '排行榜',
      en: 'Ranking'
    },
    chartTitle: {
      cn: '2048 排行榜',
      en: '2048 Ranking list'
    },
    chartSubTitle: {
      cn: '加油冲榜吧！ (ง •̀_•́)ง',
      en: 'Come on! (ง •̀_•́)ง'
    },
    score: { cn: '得分', en: 'SCORE' },
    best: { cn: '最佳', en: 'BEST' },
    tipTitle: { cn: '提示', en: 'Tips' },
    tipContent: {
      cn:
        '使用键盘箭头键（或 WASD）控制方块；反悔了？点回退按钮回到上一步。',
      en:
        'Use the arrow keys or WASD to move the tiles. Use undo to return to the previous step.'
    },
    commentTitle: {
      cn: '欢迎留 <span>tu</span> 言 <span>cao</span>',
      en: 'Welcome to leave comments'
    }
  }
};

const lang = (() => {
  let lan = navigator.language || navigator.userLanguage;
  lan = lan === 'zh-CN' ? 'cn' : lan;
  lan = lan === 'en-US' ? 'en' : lan;
  lan = ['cn', 'en'].includes(lan) ? lan : data.default; // Set default language
  return lan;
})();

const text = {};
Object.keys(data.text).map(key =>
  Object.defineProperty(text, [key], {
    get: () => data.text[key][lang]
  })
);

export default text;
