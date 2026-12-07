
const copy = {
  en: {
    resort: 'CHENGDE\nMOUNTAIN RESORT',
    chineseName: '承德避暑山庄',
    title: 'Explore<br>Chengde',
    introduction: '',
    description: 'Between mountains and waters,<br>meet history, and meet a new you.',
    themes: ['LANDSCAPES', 'ARCHITECTURE', 'PEOPLE', 'STORIES'],
    begin: 'BEGIN<br>JOURNEY',
    photoAlt: 'Historic Chengde pavilion reflected in the lake',
    chooseLanguage: 'Choose language',
    journeyThemes: 'Journey themes',
    beginLabel: 'Begin journey',

    plan: {
      eyebrow: '01 / PLAN YOUR VISIT',
      title: 'Plan Your Visit',
      subtitle: 'Choose a time. See the route.',
      timeQuestion: 'How much time do you have?',
      minute: 'hours',
      route60Name: 'Essential',
      route60Detail: '6 stops',
      route90Name: 'Extended',
      route90Detail: '9 stops',
      continue: 'Continue',
      back: 'Back to welcome',
    },

    preparation: {
      searchPlaceholder: 'Search stops...',
      noResults: 'No matching stops found.',
      eyebrow: '03 / YOUR ROUTE',
      title: 'Your Route Preview',
      description: 'A clear path through Chengde, shaped around your available time.',
      prototype: 'SUGGESTED STOPS',
      steps: [
        'Based on available time',
        'Balanced scenic and cultural stops',
        'Connected to cultural stories',
      ],
      preferences: 'Your selected route',
      duration: 'Duration',
      back: 'Back to planning',
    },
  },

  zh: {
    resort: '承德\n避暑山庄',
    chineseName: 'CHENGDE MOUNTAIN RESORT',
    title: '探索<br>承德',
    introduction: '',
    description: '于山水间遇见历史，<br>也遇见崭新的自己。',
    themes: ['山水', '建筑', '人物', '故事'],
    begin: '开启<br>旅程',
    photoAlt: '倒映在湖水中的承德古建筑',
    chooseLanguage: '选择语言',
    journeyThemes: '旅程主题',
    beginLabel: '开启旅程',

    plan: {
      eyebrow: '01 / 规划您的游览',
      title: '规划您的游览',
      subtitle: '选择时间，探索路线。',
      timeQuestion: '您有多少游览时间？',
      minute: '小时',
      route60Name: '精华路线',
      route60Detail: '6 个景点',
      route90Name: '深度路线',
      route90Detail: '9 个景点',
      continue: '继续',
      back: '返回欢迎页',
    },

    preparation: {
      searchPlaceholder: '搜索景点...',
      noResults: '未找到匹配的景点。',
      eyebrow: '03 / 您的路线',
      title: '您的路线预览',
      description: '根据您的游览时间，清晰探索承德山水与文化。',
      prototype: '推荐景点',
      steps: [
        '根据可用时间推荐',
        '平衡山水与文化景点',
        '串联文化故事',
      ],
      preferences: '您选择的路线',
      duration: '游览时长',
      back: '返回规划',
    },
  },
};

// ROUTE DATA


const essentialStops = [
  {
    en: 'Lizheng Gate', zh: '丽正门',
    description: {
      en: 'The main entrance to the Mountain Resort and the beginning of the imperial palace route.',
      zh: '避暑山庄的正门，也是宫殿区游览路线的起点。'
    }
  },
  {
    en: 'Danbo Jingcheng', zh: '澹泊敬诚',
    description: {
      en: 'An imperial ceremonial hall reflecting the restrained architectural style of the palace.',
      zh: '清代皇家举行重要典礼的殿堂，体现了宫殿建筑质朴典雅的风格。'
    }
  },
  {
    en: 'Yanbo Zhishuang', zh: '烟波致爽',
    description: {
      en: 'An imperial residential hall within the palace complex.',
      zh: '位于宫殿区内，是清代皇帝的寝宫。'
    }
  },
  {
    en: 'Wanhe Songfeng', zh: '万壑松风',
    description: {
      en: 'A scenic architectural complex inspired by the natural landscape and the sound of pine trees.',
      zh: '以自然山林和松涛意境为特色的建筑景观。'
    }
  },
  {
    en: 'Yanxun Pavilion', zh: '延薰山馆',
    description: {
      en: 'A historic building within the imperial garden landscape.',
      zh: '避暑山庄皇家园林中的历史建筑。'
    }
  },
  {
    en: 'Yanyu Tower', zh: '烟雨楼',
    description: {
      en: 'A lakeside building inspired by the garden architecture of southern China.',
      zh: '借鉴江南园林建筑风格的湖区景观建筑。'
    }
  },
];

const extendedStops = [
  ...essentialStops,
  {
    en: 'Jinshan Island', zh: '金山岛',
    description: {
      en: 'An island landscape combining traditional architecture with lake scenery.',
      zh: '融合传统建筑与湖泊景观的岛屿景点。'
    }
  },
  {
    en: 'Rehe Spring', zh: '热河泉',
    description: {
      en: 'A natural spring within the Mountain Resort, closely associated with the name Rehe.',
      zh: '避暑山庄内的天然泉水，与热河这一历史地名密切相关。'
    }
  },
  {
    en: 'Wenjin Pavilion', zh: '文津阁',
    description: {
      en: 'A historic imperial library associated with the Siku Quanshu collection.',
      zh: '清代皇家藏书楼，与《四库全书》的收藏密切相关。'
    }
  },
];


const routes = {
  60: {
    hours: 2,
    stops: essentialStops.length,
    image: './images/route2h.png',
    attractions: essentialStops,
  },
  90: {
    hours: 3,
    stops: extendedStops.length,
    image: './images/route3h.png',
    attractions: extendedStops,
  },
};

// APPLICATION STATE
const state = {
  language: 'en',
  page: 'welcome',
  duration: 60,
  search: '',
};

// TRANSLATION
function getCopy(path) {
  return path.split('.').reduce(
    (value, key) => value[key],
    copy[state.language]
  );
}

// PAGE NAVIGATION
function showPage(page) {
  state.page = page;

  document.querySelectorAll('[data-page]').forEach((section) => {
    section.hidden = section.dataset.page !== page;
  });

  window.scrollTo({
    top: 0,
    behavior: 'instant',
  });
}

// ROUTE CARDS
function updateRouteCards() {
  document.querySelectorAll('[data-duration]').forEach((button) => {
    const duration = Number(button.dataset.duration);
    const route = routes[duration];

    if (!route) return;

    const selected = duration === state.duration;

    button.classList.toggle('selected', selected);
    button.setAttribute('aria-checked', String(selected));

    // Update the route illustration.
    const photo = button.querySelector('img, [data-photo]');

    if (photo) {
      if (photo.tagName === 'IMG') {
        photo.src = route.image;
        photo.alt = `${route.hours}-hour route`;
      } else {
        photo.style.backgroundImage = `url("${route.image}")`;
        photo.style.backgroundSize = 'contain';
        photo.style.backgroundPosition = 'center';
        photo.style.backgroundRepeat = 'no-repeat';
      }
    }

    // Update the visible duration from 60/90 to 2/3.
    const walker = document.createTreeWalker(
      button,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      if (node.textContent.trim() === String(duration)) {
        node.textContent = String(route.hours);
      }
    }
  });
}

function openStopDetail(stop) {
  const dialog = document.querySelector('#stop-dialog');
  document.querySelector('#detail-title').textContent = stop[state.language];
  document.querySelector('#detail-description').textContent = stop.description[state.language];
  document.querySelector('#close-dialog').setAttribute('aria-label', state.language === 'en' ? 'Close' : '关闭');
  dialog.showModal();
}
// RENDER UI
function render() {
  const content = copy[state.language];
  const isEnglish = state.language === 'en';
  document.querySelector('#stop-search').placeholder = content.preparation.searchPlaceholder;
  document.querySelector('#stop-search').setAttribute('aria-label', content.preparation.searchPlaceholder);
  document.querySelector('#no-results').textContent = content.preparation.noResults;
  document.documentElement.lang = isEnglish ? 'en' : 'zh-CN';

  document.querySelectorAll('[data-copy]').forEach((element) => {
    element.textContent = getCopy(element.dataset.copy);
  });

  document.querySelectorAll('[data-copy-html]').forEach((element) => {
    element.innerHTML = getCopy(element.dataset.copyHtml);
  });

  document.querySelectorAll('[data-photo]').forEach((element) => {
    element.setAttribute('aria-label', content.photoAlt);
  });

  document.querySelectorAll('.language-switcher').forEach((switcher) => {
    switcher.setAttribute('aria-label', content.chooseLanguage);
  });

  document.querySelectorAll('[data-language]').forEach((button) => {
    const active = button.dataset.language === state.language;

    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  document.querySelector('.welcome-page')
    .classList.toggle('welcome-page--zh', !isEnglish);

  document.querySelector('.plan-page')
    .classList.toggle('plan-page--zh', !isEnglish);

  document.querySelector('.preparation-page')
    .classList.toggle('preparation-page--zh', !isEnglish);

  // Update welcome page themes.
  const themeIndex = document.querySelector('#theme-index');

  themeIndex.setAttribute('aria-label', content.journeyThemes);

  themeIndex
    .querySelectorAll(':scope > span:not(.theme-index__dot)')
    .forEach((item) => item.remove());

  content.themes.forEach((theme) => {
    const item = document.createElement('span');
    item.textContent = theme;
    themeIndex.append(item);
  });

  // Accessibility labels.
  document.querySelector('#start-button')
    .setAttribute('aria-label', content.beginLabel);

  document.querySelector('[data-go="welcome"]')
    .setAttribute('aria-label', content.plan.back);

  document.querySelector('[data-go="plan"]')
    .setAttribute('aria-label', content.preparation.back);

  document.querySelector('.duration-options')
    .setAttribute('aria-label', content.plan.timeQuestion);

  document.querySelector('#preference-summary')
    .setAttribute('aria-label', content.preparation.preferences);

  // Update route selection.
  updateRouteCards();

  // Update route preview.
 
const routeSteps = document.querySelector('#route-steps');
routeSteps.replaceChildren();

const query = state.search.trim().toLowerCase();

const matchingStops = routes[state.duration].attractions.filter((stop) => {
  return stop.en.toLowerCase().includes(query) || stop.zh.includes(query);
});

document.querySelector('#no-results').hidden = matchingStops.length !== 0;

matchingStops.forEach((stop, index) => {
  const item = document.createElement('li');
  const number = document.createElement('span');
  const label = document.createElement('button');
  
  label.type = 'button';
  label.className = 'stop-detail-button';

  number.className = 'route-step-number';
  number.setAttribute('aria-hidden', 'true');
  
  const originalIndex = routes[state.duration].attractions.indexOf(stop);
  number.textContent = String(originalIndex + 1).padStart(2, '0');

  label.textContent = stop[state.language];
  label.addEventListener('click', () => {
    openStopDetail(stop);
  });
  
  item.append(number, label);
  routeSteps.append(item);
});


  const selectedRoute = routes[state.duration];

  document.querySelector('#summary-duration').textContent =
    `${selectedRoute.hours} ${content.plan.minute}`;
}

// EVENT LISTENERS

// Language switching.
document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => {
    state.language = button.dataset.language;
    render();
  });
});

// Start journey.
document.querySelector('#start-button')
  .addEventListener('click', () => {
    showPage('plan');
  });

// Back navigation.
document.querySelectorAll('[data-go]').forEach((button) => {
  button.addEventListener('click', () => {
    showPage(button.dataset.go);
  });
});

// Route selection.
document.querySelectorAll('[data-duration]').forEach((button) => {
  button.addEventListener('click', () => {
    state.duration = Number(button.dataset.duration);
    render();
  });
});

// Continue to route preview.
document.querySelector('#plan-form')
  .addEventListener('submit', (event) => {
    event.preventDefault();
    state.search = '';
    document.querySelector('#stop-search').value = '';
    render();
    showPage('preparation');
  });

// Search event listener
document.querySelector('#stop-search').addEventListener('input', (event) => {
  state.search = event.target.value;
  render();
});

// Close attraction detail dialog
document.querySelector('#close-dialog').addEventListener('click', () => {
  document.querySelector('#stop-dialog').close();
});
// INITIALIZE
render();
showPage('welcome');
