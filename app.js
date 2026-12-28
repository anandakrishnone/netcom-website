/* ==========================================================================
   NETCOM COMPUTERS PVT. LTD. | VERIFIED DATA & INTERACTIONS (v8)
   100% real programs, curated real photography, Keltron center codes & modals
   ========================================================================== */

const TOOL_LOGOS = {
  python: { name: 'Python', src: 'assets/logos/python.svg' },
  tensorflow: { name: 'TensorFlow', src: 'assets/logos/tensorflow.svg' },
  pytorch: { name: 'PyTorch', src: 'assets/logos/pytorch.svg' },
  numpy: { name: 'NumPy', src: 'assets/logos/numpy.svg' },
  pandas: { name: 'Pandas', src: 'assets/logos/pandas.svg' },
  matplotlib: { name: 'Matplotlib', src: 'assets/logos/matplotlib.svg' },
  scikitlearn: { name: 'Scikit-learn', src: 'assets/logos/scikitlearn.svg' },
  vscode: { name: 'VS Code', src: 'assets/logos/vscode.svg' },
  unity: { name: 'Unity', src: 'assets/logos/unity.svg' },
  csharp: { name: 'C#', src: 'assets/logos/csharp.svg' },
  javascript: { name: 'JavaScript', src: 'assets/logos/javascript.svg' },
  powerbi: { name: 'Power BI', src: 'assets/logos/powerbi.svg' },
  tableau: { name: 'Tableau', src: 'assets/logos/tableau.svg' },
  opencv: { name: 'OpenCV', src: 'assets/logos/opencv.svg' },
  blender: { name: 'Blender', src: 'assets/logos/blender.svg' },
  meta: { name: 'Meta XR', src: 'assets/logos/meta.svg' },
  github: { name: 'GitHub', src: 'assets/logos/github.svg' },
  huggingface: { name: 'Hugging Face', src: 'assets/logos/huggingface.svg' }
};

const PROGRAMS = [
  {
    id: 'python-ai',
    category: 'python',
    featured: true,
    image: 'assets/courses/code-mac.jpg',
    title: 'Certificate Course in Python Full Stack with AI',
    issuer: 'keltron',
    credential: 'Keltron Certificate',
    duration: '1.5 months',
    format: 'Classroom or Online',
    tools: ['python', 'vscode', 'javascript', 'huggingface'],
    summary: 'Python fundamentals to live web apps, desktop tools and practical AI.',
    desc: 'Build from Python fundamentals to working web apps, desktop interfaces and practical AI integrations.',
    modules: [
      ['01', 'Python fundamentals', 'Environment setup, data types, control flow and clean scripting.'],
      ['02', 'Data structures and logic', 'Lists, tuples, strings, dictionaries and structured problem solving.'],
      ['03', 'Functions and file handling', 'Modular code design, error handling and persistent local storage.'],
      ['04', 'Full stack and AI workflows', 'Web and desktop project delivery connected to live AI APIs.']
    ]
  },
  {
    id: 'pgd-ai',
    category: 'ai',
    featured: true,
    image: 'assets/courses/code-lab.jpg',
    title: 'Post Graduate Diploma in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Keltron PG Diploma',
    duration: '12 months',
    format: 'Classroom or Online',
    tools: ['python', 'tensorflow', 'pandas', 'powerbi', 'tableau'],
    summary: 'One-year specialization across AI math, Python, deep learning and NLP.',
    desc: 'One-year graduate specialization covering AI mathematics, Python engineering, machine learning, deep learning and NLP.',
    modules: [
      ['01', 'AI foundations and math', 'Linear algebra, probability and statistics tailored for machine learning.'],
      ['02', 'Python and data pipelines', 'NumPy, Pandas, visual analysis and structured dataset preparation.'],
      ['03', 'Machine learning systems', 'Regression, classification, clustering and model evaluation.'],
      ['04', 'Deep learning and capstone', 'Neural networks, computer vision, applied NLP and final viva.']
    ]
  },
  {
    id: 'pgd-arvr',
    category: 'xr',
    featured: true,
    image: 'assets/courses/vr-window.jpg',
    title: 'Post Graduate Diploma in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Keltron PG Diploma',
    duration: '12 months',
    format: 'Classroom & VR Lab',
    tools: ['unity', 'csharp', 'javascript', 'blender'],
    summary: 'Spatial computing with Unity, C#, Web AR, 3D physics and XR hardware.',
    desc: 'Comprehensive spatial computing program covering Unity, C#, JavaScript, Web AR, 3D physics and mixed reality hardware.',
    modules: [
      ['01', 'Spatial architecture', 'Immersive display hardware, tracking systems and real industry workflows.'],
      ['02', 'Mathematics for 3D and XR', 'Vectors, linear transforms, spatial geometry and camera physics.'],
      ['03', 'Unity, C# and Web AR', 'Interactive 3D environments, spatial UI and cross-device deployment.'],
      ['04', 'Applied ML and capstone', 'Intelligent tracking, full XR application delivery and evaluation.']
    ]
  },
  {
    id: 'data-ml',
    category: 'python',
    featured: true,
    image: 'assets/courses/data-desk.jpg',
    title: 'Data Analysis and Machine Learning',
    issuer: 'keltron',
    credential: 'Keltron Certificate',
    duration: '6 weeks',
    format: 'Classroom or Online',
    tools: ['python', 'numpy', 'pandas', 'matplotlib', 'scikitlearn'],
    summary: 'Six-week track covering Python data cleaning, analytics and core ML.',
    desc: 'Focused six-week track covering Python data cleaning, visual analytics and introductory machine learning models.',
    modules: [
      ['01', 'ML foundations', 'How supervised and unsupervised workflows solve real business questions.'],
      ['02', 'Python data cleaning', 'Handling missing values, outliers, NumPy arrays and Pandas tables.'],
      ['03', 'Statistical modeling', 'Feature engineering, model selection and core accuracy metrics.'],
      ['04', 'Portfolio case study', 'End-to-end dataset analysis prepared for technical interviews.']
    ]
  },
  {
    id: 'diploma-ai',
    category: 'ai',
    featured: true,
    image: 'assets/courses/code-pair.jpg',
    title: 'Diploma in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Keltron Diploma',
    duration: '6 months',
    format: 'Classroom or Online',
    tools: ['python', 'pandas', 'scikitlearn', 'vscode'],
    summary: 'Beginner-friendly AI diploma for college students starting from scratch.',
    desc: 'Structured beginner-friendly AI diploma built for college students starting with little or no coding experience.',
    modules: [
      ['01', 'Coding from scratch', 'Step-by-step Python fundamentals with in-lab instructor guidance.'],
      ['02', 'Working with data', 'Exploratory analysis, charts and clean tabular datasets.'],
      ['03', 'Core AI methods', 'Classification, prediction models and modern practical AI tools.'],
      ['04', 'Guided mini-projects', 'Hands-on builds assessed under Keltron diploma standards.']
    ]
  },
  {
    id: 'internships',
    category: 'internship',
    featured: true,
    image: 'assets/courses/team-sprint.jpg',
    title: 'Industry-Endorsed Real-Time Internships',
    issuer: 'netcom',
    credential: 'Netcom Internship',
    duration: 'Flexible',
    format: 'In-Center or Remote',
    tools: ['python', 'powerbi', 'github', 'opencv', 'unity'],
    summary: 'Live project sprints across AI, Python, Power BI, Web and XR tracks.',
    desc: 'Live project internships across AI, Python, Full Stack Web, Power BI, Data Science, NLP, Computer Vision and Mixed Reality.',
    modules: [
      ['01', 'Track selection', 'Choose from AI, Python, Power BI, Full Stack, NLP, Computer Vision or XR.'],
      ['02', 'Weekly project sprints', 'Regular mentor code reviews, version control and live feedback.'],
      ['03', 'Final viva and certificate', 'Verified project internship certificate alongside mock interview coaching.']
    ]
  },
  {
    id: 'post-dip-ai',
    category: 'ai',
    featured: false,
    image: 'assets/courses/code-dark.jpg',
    title: 'Post Diploma in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Keltron Post Diploma',
    duration: '6 months',
    format: 'Classroom or Online',
    tools: ['python', 'tensorflow', 'pytorch', 'opencv'],
    summary: 'Six-month applied AI track built around production Python and lab models.',
    desc: 'Six-month applied AI track for diploma and engineering students centered on production Python and lab models.',
    modules: [
      ['01', 'Core Python engineering', 'Structured programming, data workflows and algorithmic thinking.'],
      ['02', 'Machine learning models', 'Model training, cross-validation and practical feature tuning.'],
      ['03', 'Vision and language labs', 'Guided exercises across computer vision and text processing.'],
      ['04', 'Mentor capstone', 'Working AI project reviewed ahead of Keltron assessment.']
    ]
  },
  {
    id: 'post-dip-arvr',
    category: 'xr',
    featured: false,
    image: 'assets/courses/vr-action.jpg',
    title: 'Post Diploma in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Keltron Post Diploma',
    duration: '6 months',
    format: 'Classroom & VR Lab',
    tools: ['unity', 'csharp', 'blender', 'meta'],
    summary: 'Six-month lab track focused on building AR, VR and mixed reality apps.',
    desc: 'Hands-on six-month immersive track focused on designing and building augmented, virtual and mixed reality apps.',
    modules: [
      ['01', 'Spatial design basics', 'Scene composition, lighting, 3D assets and user comfort standards.'],
      ['02', 'Unity development', 'C# scripting, object physics and interactive scene mechanics.'],
      ['03', 'Mobile and headset SDKs', 'Markerless tracking, mobile AR testing and VR headset builds.'],
      ['04', 'Playable XR showcase', 'Complete interactive prototype demonstrated to faculty mentors.']
    ]
  },
  {
    id: 'diploma-arvr',
    category: 'xr',
    featured: false,
    image: 'assets/courses/vr-hardware.jpg',
    title: 'Diploma in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Keltron Diploma',
    duration: '6 months',
    format: 'Classroom & VR Lab',
    tools: ['unity', 'csharp', 'blender'],
    summary: 'Practical entry into 3D worlds, virtual simulations and mobile AR labs.',
    desc: 'Practical entry into 3D worlds, virtual simulations and mobile augmented reality backed by Netcom lab equipment.',
    modules: [
      ['01', '3D space fundamentals', 'Virtual cameras, spatial navigation and real-time rendering basics.'],
      ['02', 'Building in Unity', 'Materials, C# triggers, animations and responsive 3D scenes.'],
      ['03', 'AR and VR deployment', 'Shipping interactive experiences to phones and VR headsets.'],
      ['04', 'Certified demo project', 'Working portfolio build presented for final certification.']
    ]
  },
  {
    id: 'ar-dev',
    category: 'xr',
    featured: false,
    image: 'assets/courses/ar-3d-lab.jpg',
    title: 'AR Application Developer',
    issuer: 'keltron',
    credential: 'Keltron Certificate',
    duration: 'Fast-track',
    format: 'Classroom or Online',
    tools: ['unity', 'csharp', 'javascript'],
    summary: 'Developer certificate for scripting and publishing mobile and web AR.',
    desc: 'Dedicated developer certificate focused on designing, scripting and publishing augmented reality apps for mobile and web.',
    modules: [
      ['01', 'AR system architecture', 'Surface detection, anchors, image targets and spatial interfaces.'],
      ['02', 'Interactive scripting', 'C# and JavaScript logic for real-time 3D model interaction.'],
      ['03', 'Testing and deployment', 'Performance optimization and live mobile or Web AR publishing.'],
      ['04', 'Live app review', 'Published AR demo evaluated by Netcom XR faculty.']
    ]
  },
  {
    id: 'nano-ai',
    category: 'ai',
    featured: false,
    image: 'assets/courses/data-screen.jpg',
    title: 'Nano Professional Course in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Keltron Nano Cert',
    duration: 'Short-term',
    format: 'Classroom or Online',
    tools: ['python', 'numpy', 'scikitlearn'],
    summary: 'Compact practical AI course for college students and working engineers.',
    desc: 'Compact practical AI course tailored for busy college students and working professionals.',
    modules: [
      ['01', 'Modern AI essentials', 'How real AI applications operate across engineering and business.'],
      ['02', 'Guided Python lab', 'Hands-on notebooks and rapid working model experiments.'],
      ['03', 'Applied mini-capstone', 'Focused project deliverable ready for technical discussions.'],
      ['04', 'Assessment', 'Official Keltron Nano completion evaluation.']
    ]
  },
  {
    id: 'nano-arvr',
    category: 'xr',
    featured: false,
    image: 'assets/courses/vr-lens.jpg',
    title: 'Nano Professional Course in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Keltron Nano Cert',
    duration: 'Short-term',
    format: 'Classroom or Online',
    tools: ['unity', 'csharp'],
    summary: 'Rapid hands-on introduction to AR and VR scene creation in Unity.',
    desc: 'Rapid practical introduction to augmented and virtual reality creation for students, designers and engineers.',
    modules: [
      ['01', 'XR tools and 3D setup', 'Unity workspace basics and spatial scene structure.'],
      ['02', 'Interactive prototype', 'Hands-on creation of your first working AR or VR scene.']
    ]
  },
  {
    id: 'junior-editions',
    category: 'junior',
    featured: false,
    image: 'assets/courses/junior-lab.jpg',
    title: 'Nano AI and AR/VR/MR (Junior Editions)',
    issuer: 'keltron',
    credential: 'Keltron Junior Cert',
    duration: 'School friendly',
    format: 'Classroom or Online',
    tools: ['python', 'unity', 'vscode'],
    summary: 'School-friendly AI logic, creative coding and guided 3D/AR projects.',
    desc: 'Designed for school students to explore artificial intelligence logic, creative coding and safe 3D/AR builds.',
    modules: [
      ['01', 'How smart systems work', 'Visual introduction to AI, pattern recognition and digital logic.'],
      ['02', 'Creative 3D and coding', 'Guided hands-on mini-builds structured for school learners.'],
      ['03', 'Student demo showcase', 'Parent-friendly presentation with official Keltron Junior certification.']
    ]
  }
];

const CENTERS = [
  {
    id: 'coimbatore',
    state: 'tamil-nadu',
    city: 'Coimbatore',
    coords: '11.0168° N, 76.9760° E',
    badge: 'netcom',
    area: 'Siddhapudur, Coimbatore',
    title: 'Netcom Coimbatore',
    selectValue: 'Coimbatore (Siddhapudur)',
    address: 'Basmathi Complex, 164 South Street, Siddhapudur, Balaji Nagar, Pappanaickenpalayam, Coimbatore, Tamil\u00A0Nadu 641044',
    tracks: 'Python Full Stack, AI/ML Diplomas, Data Analysis and AR/VR',
    tools: ['python', 'tensorflow', 'pandas', 'vscode', 'unity', 'powerbi'],
    mapsUrl: 'https://maps.google.com/?q=Basmathi+Complex+164+South+Street+Siddhapudur+Coimbatore+641044'
  },
  {
    id: 'chennai',
    state: 'tamil-nadu',
    city: 'Chennai',
    coords: '13.0285° N, 80.2464° E',
    badge: 'netcom',
    area: 'Chamiers Road, Chennai · Zonal Office',
    title: 'Netcom Chennai',
    selectValue: 'Chennai (Chamiers Road)',
    address: 'No. 86, First Floor, Chamiers Road, Chennai, Tamil\u00A0Nadu 600018',
    tracks: 'Keltron Employability Programs, AI and Corporate Training',
    tools: ['python', 'tensorflow', 'powerbi', 'tableau', 'github'],
    mapsUrl: 'https://maps.google.com/?q=No+86+Chamiers+Road+Chennai+600018'
  },
  {
    id: 'tirunelveli',
    state: 'tamil-nadu',
    city: 'Tirunelveli',
    coords: '8.7139° N, 77.7347° E',
    badge: 'keltron',
    area: 'Palayamkottai, Tirunelveli · Keltron Code 80',
    title: 'Netcom Head Office',
    selectValue: 'Tirunelveli (Head Office)',
    address: 'No. 1/1, Nathan Street, Trivandrum Road, Adaikalapuram, Murugankurichi, Palayamkottai, Tirunelveli, Tamil\u00A0Nadu 627002',
    tracks: 'AI, AR/VR/MR, Software Solutions and 2D/3D Animation',
    tools: ['python', 'tensorflow', 'unity', 'blender', 'csharp', 'powerbi'],
    mapsUrl: 'https://maps.google.com/?q=Nathan+Street+Palayamkottai+Tirunelveli+627002'
  },
  {
    id: 'trivandrum',
    state: 'kerala',
    city: 'Thiruvananthapuram',
    coords: '8.5111° N, 76.9600° E',
    badge: 'keltron',
    area: 'Vellayambalam, Thiruvananthapuram · Keltron Code 73',
    title: 'Keltron Virtual Reality Lab',
    selectValue: 'Thiruvananthapuram (Keltron VR Lab)',
    address: 'Keltron Virtual Reality Lab, Keltron Knowledge Centre, Vellayambalam, Thiruvananthapuram, Kerala',
    tracks: 'Dedicated AR/VR/MR Spatial Computing and AI Diplomas',
    tools: ['unity', 'csharp', 'blender', 'meta', 'javascript', 'python'],
    mapsUrl: 'https://maps.google.com/?q=Keltron+Knowledge+Centre+Vellayambalam+Thiruvananthapuram'
  },
  {
    id: 'ernakulam',
    state: 'kerala',
    city: 'Ernakulam',
    coords: '9.9942° N, 76.2923° E',
    badge: 'keltron',
    area: 'Kaloor, Ernakulam · Keltron Code 42',
    title: 'Netcom Ernakulam',
    selectValue: 'Ernakulam (Kaloor)',
    address: '3rd Floor, MES Cultural Complex, Near Reserve Bank, Kaloor, Ernakulam, Kerala 682017',
    tracks: 'AI Diplomas, Python Full Stack, Data Analysis and XR',
    tools: ['python', 'pytorch', 'pandas', 'vscode', 'unity'],
    mapsUrl: 'https://maps.google.com/?q=MES+Cultural+Complex+Kaloor+Ernakulam+682017'
  },
  {
    id: 'kottayam',
    state: 'kerala',
    city: 'Kottayam',
    coords: '9.5960° N, 76.5267° E',
    badge: 'keltron',
    area: 'Nagampadom, Kottayam · Keltron Code 16',
    title: 'Netcom Kottayam',
    selectValue: 'Kottayam (Nagampadom)',
    address: '1st Floor, Municipal Shopping Complex, Nagampadom Private Bus Stand (South Side), Kottayam, Kerala 686001',
    tracks: 'AI, Data Analysis, Junior Editions and Real-Time Internships',
    tools: ['python', 'numpy', 'pandas', 'scikitlearn', 'vscode'],
    mapsUrl: 'https://maps.google.com/?q=Nagampadom+Private+Bus+Stand+Kottayam+686001'
  }
];

function renderToolIcons(keys, limit) {
  const list = limit ? keys.slice(0, limit) : keys;
  return list
    .map((k) => {
      const t = TOOL_LOGOS[k];
      if (!t) return '';
      return `<img src="${t.src}" alt="${t.name}" title="${t.name}" width="18" height="18" />`;
    })
    .join('');
}

function renderToolTokens(keys) {
  return keys
    .map((k) => {
      const t = TOOL_LOGOS[k];
      if (!t) return '';
      return `<span class="tool-token"><img src="${t.src}" alt="" width="15" height="15" /><span>${t.name}</span></span>`;
    })
    .join('');
}

function setBackgroundInert(isInert, includeHeader = true) {
  const header = document.getElementById('site-header');
  const main = document.getElementById('top');
  const footer = document.getElementById('site-footer');
  if (includeHeader && header) header.inert = isInert;
  if (main) main.inert = isInert;
  if (footer) footer.inert = isInert;
}

let openSyllabusById = null;
let openOrientationSheet = null;

function initPrograms() {
  const roller = document.getElementById('program-roller');
  const stage = document.getElementById('program-stage');
  const trackEl = document.getElementById('program-track');
  const scrubberEl = document.getElementById('program-scrubber');
  const tabsWrap = document.getElementById('program-filter');
  const tabsThumb = document.getElementById('program-filter-thumb');

  const controlsWrap = document.getElementById('prog-controls');
  const prevBtn = document.getElementById('prog-prev');
  const nextBtn = document.getElementById('prog-next');

  const sylBackdrop = document.getElementById('syllabus-sheet');
  const sylClose = document.getElementById('syl-close');
  const sylImg = document.getElementById('syl-img');
  const sylMeta = document.getElementById('syl-meta');
  const sylTitle = document.getElementById('syl-title');
  const sylIssuer = document.getElementById('syl-issuer');
  const sylDesc = document.getElementById('syl-desc');
  const sylTools = document.getElementById('syl-tools');
  const sylModules = document.getElementById('syl-modules');
  const sylBookBtn = document.getElementById('syl-book-btn');
  const sylWaLink = document.getElementById('syl-wa-link');

  if (!roller || !trackEl || !tabsWrap) return;

  const SHORT_LABELS = {
    'python-ai': 'Python Full Stack AI',
    'pgd-ai': 'PG Diploma in AI',
    'pgd-arvr': 'PG Diploma AR/VR/MR',
    'data-ml': 'Data Analysis & ML',
    'diploma-ai': 'Diploma in AI',
    internships: 'Real-Time Internships',
    'post-dip-ai': 'Post Diploma AI',
    'post-dip-arvr': 'Post Diploma AR/VR',
    'diploma-arvr': 'Diploma AR/VR/MR',
    'ar-dev': 'AR App Developer',
    'nano-ai': 'Nano AI Course',
    'nano-arvr': 'Nano AR/VR/MR',
    'junior-editions': 'Junior AI & AR/VR'
  };

  const CHEVRON_SVG = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.75L10.25 8 6 12.25"/></svg>`;
  const DWELL_MS = 3000;
  const ROLL_MS = 520;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const filterButtons = Array.from(tabsWrap.querySelectorAll('button'));

  let list = PROGRAMS.slice();
  let trackPos = 0;
  let logicalIdx = 0;
  let scrubBtns = [];
  let autoTimer = null;
  let wrapTimer = null;
  let paused = false;
  let lastTrigger = null;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function positionFilterThumb(animate = true) {
    if (!tabsThumb || !tabsWrap) return;
    const activeBtn = tabsWrap.querySelector('button.is-active');
    if (!activeBtn) return;
    if (!animate) tabsThumb.style.transition = 'none';
    tabsThumb.style.width = `${activeBtn.offsetWidth}px`;
    tabsThumb.style.height = `${activeBtn.offsetHeight}px`;
    tabsThumb.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
    if (!animate) {
      void tabsThumb.offsetWidth;
      tabsThumb.style.transition = '';
    }
  }

  const DARK_SURFACE_ICONS = {
    github: 'assets/logos/github-light.svg',
    unity: 'assets/logos/unity-light.svg',
    csharp: 'assets/logos/csharp-light.svg',
    pandas: 'assets/logos/pandas-light.svg'
  };

  function renderStageTools(keys) {
    return keys
      .slice(0, 5)
      .map((k) => {
        const t = TOOL_LOGOS[k];
        if (!t) return '';
        const src = DARK_SURFACE_ICONS[k] || t.src;
        const cls = k === 'tableau' ? ' class="tool-icon-bright"' : '';
        return `<span class="prog-tool-chip"><img src="${src}" alt="" width="15" height="15"${cls} /><span>${t.name}</span></span>`;
      })
      .join('');
  }

  function renderSlideCard(p, isClone = false) {
    return `
      <article class="prog-card-slide"${isClone ? ' aria-hidden="true" inert' : ''}>
        <img class="prog-card-bg" src="${p.image}" alt="${isClone ? '' : p.title}" width="1280" height="800" loading="eager" />
        <div class="prog-card-scrim" aria-hidden="true"></div>
        <div class="prog-card-top">
          <p class="prog-stage-meta tnum">${p.credential} &middot; ${p.duration} &middot; ${p.format}</p>
        </div>
        <div class="prog-stage-body">
          <h3>${p.title}</h3>
          <p class="prog-stage-desc">${p.summary}</p>
          <div class="prog-stage-tools" aria-label="Tools taught">${renderStageTools(p.tools)}</div>
          <div class="prog-stage-acts">
            <button type="button" class="btn btn-green" data-open-syllabus="${p.id}">
              <span>View syllabus</span>${CHEVRON_SVG}
            </button>
            <button type="button" class="btn btn-ghost-w" data-book-track="${p.title}">
              <span>Book orientation</span>${CHEVRON_SVG}
            </button>
          </div>
        </div>
      </article>`;
  }

  function clearTimers() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (wrapTimer) {
      clearTimeout(wrapTimer);
      wrapTimer = null;
    }
  }

  function setTrackTransform(pos, animate = true) {
    if (!animate) {
      trackEl.classList.add('is-instant');
      trackEl.style.transform = `translate3d(-${pos * 100}%, 0, 0)`;
      trackEl.getBoundingClientRect();
      trackEl.classList.remove('is-instant');
    } else {
      trackEl.classList.remove('is-instant');
      trackEl.style.transform = `translate3d(-${pos * 100}%, 0, 0)`;
    }
  }

  function normalizeWrapIfNeeded() {
    if (list.length <= 1) return;
    if (trackPos === list.length + 1) {
      trackPos = 1;
      setTrackTransform(trackPos, false);
    } else if (trackPos === 0) {
      trackPos = list.length;
      setTrackTransform(trackPos, false);
    }
  }

  function restartProgress() {
    const canRoll = list.length > 1 && !reducedMotion;
    scrubBtns.forEach((btn, i) => {
      const fill = btn.querySelector('.prog-scrub-fill');
      if (!fill) return;
      fill.classList.remove('is-running', 'is-done');
      if (i < logicalIdx) {
        fill.classList.add('is-done');
      } else if (i === logicalIdx) {
        if (!canRoll || paused) {
          fill.classList.add('is-done');
        } else {
          requestAnimationFrame(() => {
            if (i === logicalIdx && !paused) fill.classList.add('is-running');
          });
        }
      }
    });
  }

  function scheduleNext() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (paused || list.length <= 1 || reducedMotion || document.hidden) return;
    autoTimer = setTimeout(() => {
      rollStep(1);
    }, DWELL_MS);
  }

  function syncIndicators(idx) {
    logicalIdx = idx;

    scrubBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function setPaused(isPaused) {
    paused = isPaused;
    roller.classList.toggle('is-paused', paused);
    if (paused) {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
    } else {
      restartProgress();
      scheduleNext();
    }
  }

  function rollStep(delta) {
    if (list.length <= 1) return;
    if (wrapTimer) {
      clearTimeout(wrapTimer);
      wrapTimer = null;
      normalizeWrapIfNeeded();
    }

    const nextPos = trackPos + (delta > 0 ? 1 : -1);
    trackPos = nextPos;
    const nextLogical = ((nextPos - 1) % list.length + list.length) % list.length;
    setTrackTransform(trackPos, !reducedMotion);
    syncIndicators(nextLogical);

    if (nextPos === 0 || nextPos === list.length + 1) {
      wrapTimer = setTimeout(() => {
        wrapTimer = null;
        normalizeWrapIfNeeded();
      }, reducedMotion ? 0 : ROLL_MS + 30);
    }

    restartProgress();
    scheduleNext();
  }

  function goToIndex(targetIdx) {
    if (!list.length) return;
    const clamped = ((targetIdx % list.length) + list.length) % list.length;
    if (wrapTimer) {
      clearTimeout(wrapTimer);
      wrapTimer = null;
    }
    normalizeWrapIfNeeded();
    trackPos = list.length > 1 ? clamped + 1 : 0;
    setTrackTransform(trackPos, !reducedMotion);
    syncIndicators(clamped);
    restartProgress();
    scheduleNext();
  }

  function buildPlaylist(filterKey) {
    clearTimers();
    list = filterKey === 'all' ? PROGRAMS.slice() : PROGRAMS.filter((p) => p.category === filterKey);
    const multi = list.length > 1;
    trackPos = multi ? 1 : 0;
    logicalIdx = 0;

    const cardsHtml = list.map((p) => renderSlideCard(p, false)).join('');
    const headClone = multi ? renderSlideCard(list[list.length - 1], true) : '';
    const tailClone = multi ? renderSlideCard(list[0], true) : '';
    trackEl.innerHTML = headClone + cardsHtml + tailClone;
    setTrackTransform(trackPos, false);

    if (scrubberEl) {
      scrubberEl.hidden = !multi;
      scrubberEl.style.setProperty('--count', String(list.length));
      scrubberEl.innerHTML = list
        .map(
          (p, idx) => `
        <button type="button" class="prog-scrub-seg${idx === 0 ? ' is-active' : ''}" data-slide="${idx}" aria-label="${pad2(idx + 1)}. ${p.title}" title="${pad2(idx + 1)} · ${SHORT_LABELS[p.id] || p.title}">
          <span class="prog-scrub-track"><span class="prog-scrub-fill"></span></span>
        </button>`
        )
        .join('');
      scrubBtns = Array.from(scrubberEl.querySelectorAll('.prog-scrub-seg'));
    }

    if (controlsWrap) controlsWrap.hidden = !multi;

    syncIndicators(0);
    restartProgress();
    scheduleNext();
  }

  buildPlaylist('all');
  positionFilterThumb(false);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionFilterThumb(false));
  }
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => positionFilterThumb(false));
    ro.observe(tabsWrap);
  }
  window.addEventListener('resize', () => positionFilterThumb(false), { passive: true });

  tabsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.classList.contains('is-active')) return;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    positionFilterThumb(true);
    if (tabsWrap.scrollWidth > tabsWrap.clientWidth + 2) {
      const targetLeft = btn.offsetLeft - (tabsWrap.clientWidth - btn.offsetWidth) / 2;
      tabsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
    buildPlaylist(btn.dataset.filter);
  });

  prevBtn?.addEventListener('click', () => rollStep(-1));
  nextBtn?.addEventListener('click', () => rollStep(1));

  scrubberEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.prog-scrub-seg');
    if (!btn) return;
    const idx = Number(btn.dataset.slide);
    if (!Number.isNaN(idx)) goToIndex(idx);
  });

  trackEl.addEventListener('click', (e) => {
    const syl = e.target.closest('[data-open-syllabus]');
    if (syl) {
      openSyllabus(syl.dataset.openSyllabus, syl);
      return;
    }
    const book = e.target.closest('[data-book-track]');
    if (book && openOrientationSheet) {
      openOrientationSheet({ track: book.dataset.bookTrack, returnFocusEl: book });
    }
  });

  roller.addEventListener('mouseenter', () => setPaused(true));
  roller.addEventListener('mouseleave', () => setPaused(false));
  roller.addEventListener('focusin', () => setPaused(true));
  roller.addEventListener('focusout', (e) => {
    if (!roller.contains(e.relatedTarget)) setPaused(false);
  });

  roller.addEventListener('keydown', (e) => {
    if (list.length <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      rollStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rollStep(-1);
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  stage?.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  stage?.addEventListener(
    'touchend',
    (e) => {
      if (list.length <= 1 || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        rollStep(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimers();
    } else if (!paused) {
      restartProgress();
      scheduleNext();
    }
  });

  function openSyllabus(id, trigger) {
    const p = PROGRAMS.find((item) => item.id === id);
    if (!p || !sylBackdrop) return;
    lastTrigger = trigger || null;
    clearTimers();

    sylImg.src = p.image;
    sylImg.alt = p.title;
    sylMeta.textContent = `${p.credential} · ${p.duration} · ${p.format}`;
    sylTitle.textContent = p.title;
    const isKeltron = p.issuer === 'keltron';
    sylIssuer.src = isKeltron ? 'assets/img/logo-keltron-clean.png' : 'assets/img/logo-netcom.png';
    sylIssuer.alt = isKeltron ? 'Keltron Knowledge Services Group' : 'Netcom Computers';
    sylIssuer.className = isKeltron ? 'tray-issuer--keltron' : 'tray-issuer--netcom';
    sylDesc.textContent = p.desc;
    sylTools.innerHTML = renderToolTokens(p.tools);
    sylModules.innerHTML = p.modules
      .map(
        ([, title, desc]) => `
        <li class="prog-module">
          <strong>${title}</strong>
          <p>${desc}</p>
        </li>`
      )
      .join('');
    sylBookBtn.dataset.track = p.title;
    if (sylWaLink) {
      const msg = `Hi Netcom Admissions, I'd like details and upcoming batch dates for ${p.title}.`;
      sylWaLink.href = `https://wa.me/917845278333?text=${encodeURIComponent(msg)}`;
    }

    const scrollEl = sylBackdrop.querySelector('.syl-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;

    const cardEl = sylBackdrop.querySelector('.sheet-card');
    if (cardEl && !cardEl.hasAttribute('tabindex')) cardEl.setAttribute('tabindex', '-1');
    setBackgroundInert(true, true);
    sylBackdrop.inert = false;
    sylBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    void sylBackdrop.offsetWidth;
    requestAnimationFrame(() => {
      sylBackdrop.classList.add('is-open');
      (cardEl || sylClose)?.focus({ preventScroll: true });
    });
  }

  function closeSyllabus(restoreFocus = true) {
    if (!sylBackdrop || !sylBackdrop.classList.contains('is-open')) return;
    sylBackdrop.classList.remove('is-open');
    sylBackdrop.setAttribute('aria-hidden', 'true');
    sylBackdrop.inert = true;
    setBackgroundInert(false, true);
    document.body.classList.remove('sheet-open');
    if (restoreFocus && lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    if (!paused) {
      restartProgress();
      scheduleNext();
    }
  }

  openSyllabusById = (id, trigger) => openSyllabus(id, trigger || null);

  sylClose?.addEventListener('click', () => closeSyllabus(true));
  sylBackdrop?.addEventListener('click', (e) => {
    if (e.target === sylBackdrop) closeSyllabus(true);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sylBackdrop?.classList.contains('is-open')) {
      closeSyllabus(true);
    }
  });

  sylBookBtn?.addEventListener('click', () => {
    const trackName = sylBookBtn.dataset.track;
    const returnEl = lastTrigger;
    closeSyllabus(false);
    if (openOrientationSheet) {
      setTimeout(() => {
        openOrientationSheet({ track: trackName, returnFocusEl: returnEl });
      }, 170);
    }
  });
}

function initCenters() {
  const listEl = document.getElementById('center-list');
  const listThumb = document.getElementById('center-list-thumb');
  const mapSvg = document.getElementById('center-map-svg');
  const coordsEl = document.getElementById('center-coords');
  const panelInner = document.getElementById('center-panel-inner');
  if (!listEl || !panelInner) return;

  const areaEl = document.getElementById('center-area');
  const titleEl = document.getElementById('center-title');
  const addressEl = document.getElementById('center-address');
  const tracksEl = document.getElementById('center-tracks');
  const toolsEl = document.getElementById('center-tools');
  const badgeLogoEl = document.getElementById('center-badge-logo');
  const bookBtn = document.getElementById('center-book-btn');
  const mapsLink = document.getElementById('center-maps-link');
  const centerWaLink = document.getElementById('center-wa-link');

  function positionCityThumb(animate = true) {
    if (!listThumb || !listEl) return;
    const activeBtn = listEl.querySelector('.city-tab.is-active');
    if (!activeBtn) return;
    if (!animate) listThumb.style.transition = 'none';
    listThumb.style.width = `${activeBtn.offsetWidth}px`;
    listThumb.style.height = `${activeBtn.offsetHeight}px`;
    listThumb.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
    if (!animate) {
      void listThumb.offsetWidth;
      listThumb.style.transition = '';
    }
  }

  function applyCenter(data) {
    areaEl.textContent = data.area;
    titleEl.textContent = data.title;
    addressEl.textContent = data.address;
    tracksEl.textContent = data.tracks;
    if (coordsEl) coordsEl.textContent = data.coords;
    if (toolsEl) toolsEl.innerHTML = renderToolTokens(data.tools);
    if (badgeLogoEl) {
      const isKeltron = data.badge === 'keltron';
      badgeLogoEl.src = isKeltron ? 'assets/img/logo-keltron-clean.png' : 'assets/img/netcom-mark.png';
      badgeLogoEl.classList.toggle('center-badge-logo--keltron', isKeltron);
    }
    bookBtn.dataset.center = data.selectValue;
    if (mapsLink) mapsLink.href = data.mapsUrl;
    if (centerWaLink) {
      const msg = `Hi Netcom, I'd like to visit the ${data.title} branch (${data.city}) for a free orientation.`;
      centerWaLink.href = `https://wa.me/917845278333?text=${encodeURIComponent(msg)}`;
    }
  }

  CENTERS.forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `city-tab${idx === 0 ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.dataset.id = c.id;
    btn.textContent = c.city;
    listEl.appendChild(btn);
  });

  ['assets/img/logo-keltron-clean.png', 'assets/img/netcom-mark.png'].forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  applyCenter(CENTERS[0]);
  positionCityThumb(false);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionCityThumb(false));
  }
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => positionCityThumb(false));
    ro.observe(listEl);
  }
  window.addEventListener('resize', () => positionCityThumb(false), { passive: true });

  let currentId = CENTERS[0].id;
  let fadeTimer = null;

  function selectCenter(id) {
    if (!id || id === currentId) return;
    const data = CENTERS.find((c) => c.id === id);
    if (!data) return;
    currentId = id;

    listEl.querySelectorAll('.city-tab').forEach((r) => {
      const active = r.dataset.id === id;
      r.classList.toggle('is-active', active);
      r.setAttribute('aria-selected', String(active));
    });
    positionCityThumb(true);
    const activeTabEl = listEl.querySelector('.city-tab.is-active');
    if (activeTabEl && listEl.scrollWidth > listEl.clientWidth) {
      const targetLeft = activeTabEl.offsetLeft - (listEl.clientWidth - activeTabEl.offsetWidth) / 2;
      listEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    if (mapSvg) {
      mapSvg.querySelectorAll('.map-state').forEach((st) => {
        const activeState = st.dataset.state === data.state;
        if (activeState && st.parentNode && st !== st.parentNode.lastElementChild) {
          st.parentNode.appendChild(st);
        }
      });
      const targetPin = mapSvg.querySelector(`.map-pin[data-id="${id}"]`);
      if (targetPin && targetPin.parentNode && targetPin !== targetPin.parentNode.lastElementChild) {
        targetPin.parentNode.appendChild(targetPin);
      }

      requestAnimationFrame(() => {
        mapSvg.querySelectorAll('.map-state').forEach((st) => {
          st.classList.toggle('is-active-state', st.dataset.state === data.state);
        });
        mapSvg.querySelectorAll('.map-state-label').forEach((lbl) => {
          lbl.classList.toggle('is-active-state', lbl.dataset.stateLabel === data.state);
        });
        mapSvg.querySelectorAll('.map-pin').forEach((pin) => {
          const active = pin.dataset.id === id;
          pin.classList.toggle('is-active', active);
          pin.setAttribute('aria-pressed', String(active));
        });
      });
    }

    clearTimeout(fadeTimer);
    panelInner.classList.add('is-fading');
    fadeTimer = setTimeout(() => {
      applyCenter(data);
      requestAnimationFrame(() => panelInner.classList.remove('is-fading'));
    }, 130);
  }

  listEl.addEventListener('click', (e) => {
    const row = e.target.closest('.city-tab');
    if (row) selectCenter(row.dataset.id);
  });

  if (mapSvg) {
    mapSvg.addEventListener('click', (e) => {
      const pin = e.target.closest('.map-pin');
      if (pin) selectCenter(pin.dataset.id);
    });
    mapSvg.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const pin = e.target.closest('.map-pin');
      if (!pin) return;
      e.preventDefault();
      selectCenter(pin.dataset.id);
    });
  }
}

function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const darkBands = Array.from(document.querySelectorAll('[data-surface="dark"]'));
  const heroActs = document.querySelector('.hero-acts');
  const ctaSlot = header.querySelector('.header-cta-slot');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const navLinks = Array.from(header.querySelectorAll('.site-nav a[href^="#"]'));
  const navTargets = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  let ticking = false;

  function updateHeader() {
    ticking = false;
    const h = header.offsetHeight || 68;
    const probeY = Math.round(h * 0.55);

    header.classList.toggle('is-scrolled', window.scrollY > 14);
    const pastHeroCta = heroActs ? heroActs.getBoundingClientRect().bottom <= h + 12 : window.scrollY > 420;
    header.classList.toggle('show-cta', pastHeroCta);
    if (ctaSlot) {
      ctaSlot.inert = !pastHeroCta;
      ctaSlot.setAttribute('aria-hidden', String(!pastHeroCta));
    }

    let onDark = false;
    for (const band of darkBands) {
      const rect = band.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        onDark = true;
        break;
      }
    }
    header.dataset.theme = onDark ? 'dark' : 'light';
    if (themeMeta) {
      themeMeta.content = document.body.classList.contains('menu-open') || onDark ? '#0C0E0D' : '#FFFFFF';
    }

    const activeProbe = h + Math.min(140, window.innerHeight * 0.22);
    let activeLink = null;
    for (const item of navTargets) {
      const rect = item.target.getBoundingClientRect();
      if (rect.top <= activeProbe && rect.bottom > activeProbe) {
        activeLink = item.link;
        break;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link === activeLink);
      if (link === activeLink) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateHeader);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateHeader();
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    setBackgroundInert(open, false);
    document.body.classList.toggle('sheet-open', open);
    document.body.classList.toggle('menu-open', open);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const header = document.getElementById('site-header');
    if (themeMeta) {
      themeMeta.content = open || header?.dataset.theme === 'dark' ? '#0C0E0D' : '#FFFFFF';
    }
  }

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-menu]')) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  const desktopMq = window.matchMedia('(min-width: 960px)');
  const onBpChange = (ev) => {
    if (ev.matches && menu.classList.contains('is-open')) {
      setMenu(false);
    }
  };
  if (desktopMq.addEventListener) {
    desktopMq.addEventListener('change', onBpChange);
  }
}

function initSheet() {
  const backdrop = document.getElementById('orientation-sheet');
  const closeBtn = document.getElementById('sheet-close');
  const modeContainer = document.getElementById('sheet-mode-wrap');
  const modeWrap = document.getElementById('sheet-mode');
  const titleEl = document.getElementById('sheet-title');
  const subEl = document.getElementById('sheet-subtitle');
  const submitBtn = document.getElementById('sheet-submit');
  const form = document.getElementById('sheet-form');
  const errorEl = document.getElementById('sheet-error');
  const successEl = document.getElementById('sheet-success');
  const confirmHeading = document.getElementById('confirm-heading');
  const confirmBody = document.getElementById('confirm-body');
  const confirmWaLink = document.getElementById('confirm-wa-link');
  const doneBtn = document.getElementById('confirm-done');
  const nameInput = document.getElementById('lead-name');
  const phoneInput = document.getElementById('lead-phone');
  const centerSelect = document.getElementById('lead-center');
  const trackSelect = document.getElementById('lead-track');

  if (!backdrop || !form || !modeWrap) return;

  let currentMode = 'orientation';
  let lastTrigger = null;

  function setMode(mode) {
    currentMode = mode;
    modeWrap.querySelectorAll('.mode-btn').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (mode === 'orientation') {
      titleEl.textContent = 'Book a free orientation';
      subEl.textContent = 'Free 60-minute live session, in-center or online.';
      submitBtn.textContent = 'Confirm free seat';
    } else {
      titleEl.textContent = 'Request syllabus and fees';
      subEl.textContent = 'Receive the course brochure and upcoming batch dates.';
      submitBtn.textContent = 'Request callback';
    }
  }

  function openSheet({ track, center, returnFocusEl } = {}) {
    lastTrigger = returnFocusEl || null;
    errorEl.textContent = '';
    if (modeContainer) modeContainer.hidden = false;
    form.hidden = false;
    successEl.hidden = true;

    if (track && trackSelect) {
      const match = Array.from(trackSelect.options).find((o) => o.value === track);
      if (match) trackSelect.value = match.value;
    }
    if (center && centerSelect) {
      const match = Array.from(centerSelect.options).find((o) => o.value === center);
      if (match) centerSelect.value = match.value;
    }

    setBackgroundInert(true, true);
    backdrop.inert = false;
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    void backdrop.offsetWidth;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      nameInput?.focus({ preventScroll: true });
    });
  }

  openOrientationSheet = openSheet;

  function closeSheet() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.inert = true;
    setBackgroundInert(false, true);
    document.body.classList.remove('sheet-open');
    if (lastTrigger && document.contains(lastTrigger) && !lastTrigger.closest('[inert]')) {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-sheet]');
    if (!trigger) return;
    const fromMenu = trigger.closest('#mobile-menu');
    const returnEl = fromMenu ? document.getElementById('menu-toggle') : trigger;
    openSheet({
      track: trigger.dataset.track,
      center: trigger.dataset.center,
      returnFocusEl: returnEl
    });
  });

  closeBtn?.addEventListener('click', closeSheet);
  doneBtn?.addEventListener('click', closeSheet);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeSheet();
    }
  });

  modeWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.mode-btn');
    if (btn) setMode(btn.dataset.mode);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (name.length < 2) {
      errorEl.textContent = 'Please enter your full name.';
      nameInput.focus();
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      errorEl.textContent = 'Please enter a valid 10-digit phone or WhatsApp number.';
      phoneInput.focus();
      return;
    }

    errorEl.textContent = '';
    const track = trackSelect.value;
    const center = centerSelect.value;

    confirmHeading.textContent =
      currentMode === 'orientation'
        ? `Seat reserved for ${name}.`
        : `Callback requested for ${name}.`;
    confirmBody.textContent = `Our ${center} admissions team will contact ${phone} with details for ${track}.`;

    if (confirmWaLink) {
      const actionText =
        currentMode === 'orientation'
          ? 'book a free 60-minute orientation'
          : 'request the syllabus and fee details';
      const waMsg = `Hi Netcom Admissions, I'd like to ${actionText}.\nName: ${name}\nPhone: ${phone}\nCenter: ${center}\nProgram: ${track}`;
      confirmWaLink.href = `https://wa.me/917845278333?text=${encodeURIComponent(waMsg)}`;
    }

    if (modeContainer) modeContainer.hidden = true;
    form.hidden = true;
    successEl.hidden = false;
  });
}

function initOrientationAgenda() {
  const agenda = document.getElementById('orient-agenda');
  if (!agenda) return;
  const steps = Array.from(agenda.querySelectorAll('.big-steps li[data-step]'));
  const segs = Array.from(agenda.querySelectorAll('.agenda-bar-seg[data-step]'));

  function setStep(idx) {
    steps.forEach((el) => el.classList.toggle('is-active', el.dataset.step === idx));
    segs.forEach((el) => el.classList.toggle('is-active', el.dataset.step === idx));
  }

  steps.forEach((step) => {
    step.addEventListener('mouseenter', () => setStep(step.dataset.step));
    step.addEventListener('click', () => setStep(step.dataset.step));
  });
}

function initAboutTabs() {
  const tablist = document.getElementById('about-tabs');
  const thumb = document.getElementById('about-tabs-thumb');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('.about-tab'));
  const panels = Array.from(document.querySelectorAll('.about-panel[data-about-panel]'));
  if (!tabs.length) return;

  function positionThumb(instant = false) {
    if (!thumb) return;
    const active = tablist.querySelector('.about-tab.is-active') || tabs[0];
    if (!active) return;
    if (instant) thumb.style.transition = 'none';
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.height = `${active.offsetHeight}px`;
    thumb.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
    if (instant) {
      thumb.getBoundingClientRect();
      thumb.style.transition = '';
    }
  }

  function selectTab(key) {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.aboutTab === key;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.aboutPanel !== key;
    });
    positionThumb(false);
    const activeTab = tablist.querySelector('.about-tab.is-active');
    if (activeTab && tablist.scrollWidth > tablist.clientWidth + 2) {
      const targetLeft = activeTab.offsetLeft - (tablist.clientWidth - activeTab.offsetWidth) / 2;
      tablist.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.aboutTab));
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      selectTab(tabs[next].dataset.aboutTab);
    });
  });

  positionThumb(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionThumb(true));
  }
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => positionThumb(true));
    ro.observe(tablist);
  }
  window.addEventListener('resize', () => positionThumb(true), { passive: true });
}

function initDeepLinks() {
  document.addEventListener('click', (e) => {
    const progLink = e.target.closest('[data-jump-program]');
    if (progLink) {
      e.preventDefault();
      if (openSyllabusById) openSyllabusById(progLink.dataset.jumpProgram, progLink);
      return;
    }

    const centerLink = e.target.closest('[data-jump-center]');
    if (centerLink) {
      const id = centerLink.dataset.jumpCenter;
      const tab = document.querySelector(`.city-tab[data-id="${id}"]`);
      if (tab) tab.click();
    }
  });
}

function spawnDustDissolve(sheetEl, accentRgb) {
  if (!sheetEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = sheetEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:96;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const count = vw < 640 ? 220 : 340;
  const particles = [];
  for (let i = 0; i < count; i++) {
    const nx = Math.random();
    const ny = Math.random();
    const rimRoll = Math.random();
    let px = rect.left + nx * rect.width;
    let py = rect.top + ny * rect.height;
    if (rimRoll < 0.22) {
      px = rect.left + (Math.random() < 0.5 ? Math.random() * 14 : rect.width - Math.random() * 14);
    } else if (rimRoll < 0.34) {
      py = rect.top + (Math.random() < 0.5 ? Math.random() * 14 : rect.height - Math.random() * 14);
    }

    const kindRoll = Math.random();
    const isWisp = kindRoll < 0.11;
    const isFlake = !isWisp && kindRoll < 0.36;

    let color;
    if (ny > 0.60 && Math.random() < 0.44) {
      color = accentRgb;
    } else if (Math.random() < 0.34) {
      color = '248, 250, 249';
    } else if (Math.random() < 0.62) {
      color = '202, 210, 206';
    } else {
      color = '146, 156, 151';
    }

    particles.push({
      x: px,
      y: py,
      r: isWisp
        ? 4.2 + Math.random() * 4.4
        : isFlake
          ? 1.9 + Math.random() * 1.4
          : 0.85 + Math.random() * 1.15,
      isWisp,
      isFlake,
      vx: (isWisp ? 0.45 : 0.72) + Math.random() * (isWisp ? 0.95 : 1.75),
      vy: -((isWisp ? 0.28 : 0.40) + Math.random() * (isWisp ? 0.85 : 1.38)),
      swirlAmp: 0.24 + Math.random() * 0.68,
      swirlFreq: 0.0045 + Math.random() * 0.0075,
      phase: Math.random() * Math.PI * 2,
      delay: ((1 - nx) * 0.36 + Math.random() * 0.64) * 185,
      life: (isWisp ? 680 : 620) + Math.random() * 420,
      maxAlpha: isWisp
        ? 0.10 + Math.random() * 0.11
        : isFlake
          ? 0.44 + Math.random() * 0.34
          : 0.58 + Math.random() * 0.36,
      color
    });
  }

  const start = performance.now();
  let last = start;

  const step = (now) => {
    const elapsed = now - start;
    const dtScale = Math.min(2.4, Math.max(0.4, (now - last) / 16.67));
    last = now;

    ctx.clearRect(0, 0, vw, vh);
    let alive = 0;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (elapsed < p.delay) {
        alive++;
        continue;
      }
      const age = (elapsed - p.delay) / p.life;
      if (age >= 1) continue;
      alive++;

      p.vx *= Math.pow(0.988, dtScale);
      p.vy = p.vy * Math.pow(0.990, dtScale) - 0.015 * dtScale;
      p.x += (p.vx + Math.cos(elapsed * p.swirlFreq + p.phase) * p.swirlAmp) * dtScale;
      p.y += (p.vy + Math.sin(elapsed * p.swirlFreq + p.phase) * p.swirlAmp * 0.72) * dtScale;

      const fadeIn = Math.min(1, age / 0.12);
      const fadeOut = Math.pow(1 - age, 1.48);
      const alpha = p.maxAlpha * fadeIn * fadeOut;
      if (alpha <= 0.006) continue;

      if (p.isWisp) {
        const rad = p.r * (1 + age * 0.65);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        grad.addColorStop(0, `rgba(${p.color}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const rad = Math.max(0.3, p.r * (1 - age * 0.42));
        if (p.isFlake) {
          ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (alive > 0 && elapsed < 1450) {
      requestAnimationFrame(step);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(step);
}

function initDemoGate() {
  const gate = document.getElementById('demo-gate');
  const sheet = document.getElementById('demo-gate-sheet');
  const track = document.getElementById('demo-slide-track');
  const knob = document.getElementById('demo-slide-knob');
  const fill = document.getElementById('demo-slide-fill');
  const label = document.getElementById('demo-slide-label');
  if (!gate || !track || !knob) return;

  const KEY = 'netcom_demo_unlocked';
  const forcePreview = new URLSearchParams(window.location.search).get('preview') === '1';
  if (forcePreview) {
    try { sessionStorage.removeItem(KEY); } catch (_) {}
  } else {
    try {
      if (sessionStorage.getItem(KEY) === '1') return;
    } catch (_) {}
  }

  const CHECK_SVG = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
  let dragging = false;
  let activePointerId = null;
  let downX = 0;
  let downTime = 0;
  let startCurX = 0;
  let lastX = 0;
  let lastTime = 0;
  let vx = 0;
  let maxMoved = 0;
  let startedOnKnob = true;
  let trackW = 0;
  let knobW = 42;
  let maxDrag = 10;
  let curX = 0;
  let rafId = 0;
  let unlocked = false;

  const measureTrack = () => {
    trackW = track.clientWidth || 320;
    knobW = knob.offsetWidth || 42;
    maxDrag = Math.max(10, trackW - knobW - 8);
  };

  const paintProgress = (x) => {
    knob.style.transform = `translate3d(${x}px, 0, 0)`;
    if (fill) {
      const ratio = x <= 0 ? 0 : Math.min(1, (x + knobW + 4) / Math.max(1, trackW));
      fill.style.transform = `scaleX(${ratio})`;
    }
    if (label) {
      label.style.opacity = String(Math.max(0.10, 1 - (x / Math.max(1, maxDrag)) * 1.3));
    }
  };

  const setDraggingState = (active) => {
    track.classList.toggle('is-dragging', active);
    knob.classList.toggle('is-dragging', active);
    if (fill) fill.classList.toggle('is-dragging', active);
  };

  const openGate = () => {
    gate.inert = false;
    gate.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    void gate.offsetWidth;
    requestAnimationFrame(() => gate.classList.add('is-open'));
  };

  const finishUnlock = (alreadyAtEnd = false) => {
    if (unlocked) return;
    unlocked = true;
    dragging = false;
    if (activePointerId !== null) {
      try { track.releasePointerCapture(activePointerId); } catch (_) {}
      activePointerId = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    measureTrack();
    setDraggingState(false);

    knob.classList.add('is-unlocked');
    knob.style.transform = `translate3d(${maxDrag}px, 0, 0)`;
    knob.innerHTML = CHECK_SVG;
    if (fill) fill.style.transform = 'scaleX(1)';
    if (label) {
      label.textContent = 'Opening preview';
      label.style.opacity = '0.92';
    }
    try { sessionStorage.setItem(KEY, '1'); } catch (_) {}

    const dissolveDelay = alreadyAtEnd ? 110 : 220;

    setTimeout(() => {
      spawnDustDissolve(sheet, '126, 226, 168');
      gate.classList.add('is-leaving');
      gate.classList.remove('is-open');
      document.body.style.overflow = '';
    }, dissolveDelay);

    setTimeout(() => {
      gate.setAttribute('aria-hidden', 'true');
      gate.inert = true;
      gate.classList.remove('is-leaving');
    }, dissolveDelay + 620);
  };

  const onPointerMove = (e) => {
    if (!dragging || unlocked || e.pointerId !== activePointerId) return;
    const now = performance.now();
    const dxTotal = e.clientX - downX;
    maxMoved = Math.max(maxMoved, Math.abs(dxTotal));

    const dt = Math.max(1, now - lastTime);
    const instVx = (e.clientX - lastX) / dt;
    vx = vx * 0.62 + instVx * 0.38;
    lastX = e.clientX;
    lastTime = now;

    const rawX = startedOnKnob ? startCurX + dxTotal : Math.max(0, dxTotal * 1.15);
    curX = Math.max(0, Math.min(maxDrag, rawX));

    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (!unlocked) paintProgress(curX);
      });
    }

    if (curX >= maxDrag * 0.92) {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerEnd);
      window.removeEventListener('pointercancel', onPointerEnd);
      finishUnlock(true);
    }
  };

  const onPointerEnd = (e) => {
    if (!dragging || unlocked) return;
    if (activePointerId !== null && e.pointerId !== activePointerId) return;

    dragging = false;
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerEnd);
    window.removeEventListener('pointercancel', onPointerEnd);

    if (activePointerId !== null) {
      try { track.releasePointerCapture(activePointerId); } catch (_) {}
      activePointerId = null;
    }

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }

    setDraggingState(false);

    const progress = curX / Math.max(1, maxDrag);
    const elapsed = performance.now() - downTime;
    const isQuickTap = maxMoved < 7 && elapsed < 360;

    if (progress >= 0.44 || (vx > 0.32 && progress >= 0.14) || isQuickTap) {
      finishUnlock(progress >= 0.88);
    } else {
      curX = 0;
      paintProgress(0);
    }
  };

  track.addEventListener('dragstart', (e) => e.preventDefault());

  track.addEventListener('pointerdown', (e) => {
    if (unlocked) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();

    measureTrack();
    const rect = track.getBoundingClientRect();
    const relX = e.clientX - rect.left;

    dragging = true;
    activePointerId = e.pointerId;
    downX = e.clientX;
    downTime = performance.now();
    lastX = e.clientX;
    lastTime = downTime;
    vx = 0;
    maxMoved = 0;
    startCurX = curX;
    startedOnKnob = relX <= curX + knobW + 28;

    setDraggingState(true);
    try { track.setPointerCapture(e.pointerId); } catch (_) {}

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerEnd);
    window.addEventListener('pointercancel', onPointerEnd);
  });

  track.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !unlocked) {
      e.preventDefault();
      finishUnlock(false);
    }
  });

  openGate();
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(pointer: coarse)').matches) {
    const hint = document.querySelector('.map-hint');
    if (hint) hint.textContent = 'Tap any pin';
  }
  initHeader();
  initPrograms();
  initOrientationAgenda();
  initCenters();
  initAboutTabs();
  initDeepLinks();
  initMobileMenu();
  initSheet();
  initDemoGate();
});
