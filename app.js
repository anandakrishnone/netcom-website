/* ==========================================================================
   NETCOM COMPUTERS PVT. LTD. — VERIFIED DATA & LOGO-FIRST INTERACTIONS (v4)
   100% real programs, verified syllabus tools, centers and official marks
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
    image: 'assets/courses/python-ai.jpg',
    title: 'Certificate Course in Python Full Stack with AI',
    issuer: 'keltron',
    credential: 'Certificate',
    duration: '1.5 months',
    format: 'Classroom, Online',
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
    image: 'assets/courses/v5-pgd-ai.jpg',
    title: 'Post Graduate Diploma in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'PG Diploma',
    duration: '12 months',
    format: 'Classroom, Online',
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
    image: 'assets/courses/v5-pgd-arvr.jpg',
    title: 'Post Graduate Diploma in AR, VR and MR',
    issuer: 'keltron',
    credential: 'PG Diploma',
    duration: '12 months',
    format: 'Classroom, VR Lab',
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
    image: 'assets/courses/p-ii3.webp',
    title: 'Data Analysis and Machine Learning',
    issuer: 'keltron',
    credential: 'Certificate',
    duration: '6 weeks',
    format: 'Classroom, Online',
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
    id: 'post-dip-ai',
    category: 'ai',
    image: 'assets/courses/v5-post-dip-ai.jpg',
    title: 'Post Diploma in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Post Diploma',
    duration: '6 months',
    format: 'Classroom, Online',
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
    image: 'assets/courses/diploma-arvr.webp',
    title: 'Post Diploma in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Post Diploma',
    duration: '6 months',
    format: 'Classroom, VR Lab',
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
    id: 'diploma-ai',
    category: 'ai',
    image: 'assets/courses/v5-diploma-ai.jpg',
    title: 'Diploma in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Diploma',
    duration: '6 months',
    format: 'Classroom, Online',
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
    id: 'diploma-arvr',
    category: 'xr',
    image: 'assets/courses/nano-arvr.jpg',
    title: 'Diploma in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Diploma',
    duration: '6 months',
    format: 'Classroom, VR Lab',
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
    image: 'assets/courses/v5-ar-dev.jpg',
    title: 'AR Application Developer',
    issuer: 'keltron',
    credential: 'Certificate',
    duration: 'Fast-track',
    format: 'Classroom, Online',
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
    image: 'assets/courses/v5-nano-ai.jpg',
    title: 'Nano Professional Course in Artificial Intelligence',
    issuer: 'keltron',
    credential: 'Nano Cert',
    duration: 'Short-term',
    format: 'Classroom, Online',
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
    image: 'assets/courses/p-i2.webp',
    title: 'Nano Professional Course in AR, VR and MR',
    issuer: 'keltron',
    credential: 'Nano Cert',
    duration: 'Short-term',
    format: 'Classroom, Online',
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
    image: 'assets/courses/extra-hp3.jpg',
    title: 'Nano AI and AR/VR/MR (Junior Editions)',
    issuer: 'keltron',
    credential: 'Junior Cert',
    duration: 'School friendly',
    format: 'Classroom, Online',
    tools: ['python', 'unity', 'vscode'],
    summary: 'School-friendly AI logic, creative coding and guided 3D/AR projects.',
    desc: 'Designed for school students to explore artificial intelligence logic, creative coding and safe 3D/AR builds.',
    modules: [
      ['01', 'How smart systems work', 'Visual introduction to AI, pattern recognition and digital logic.'],
      ['02', 'Creative 3D and coding', 'Guided hands-on mini-builds structured for school learners.'],
      ['03', 'Student demo showcase', 'Parent-friendly presentation with official Keltron Junior certification.']
    ]
  },
  {
    id: 'internships',
    category: 'internship',
    image: 'assets/courses/internships.jpg',
    title: 'Industry-Endorsed Real-Time Internships',
    issuer: 'netcom',
    credential: 'Internship',
    duration: 'Flexible',
    format: 'In-center, Remote',
    tools: ['python', 'powerbi', 'github', 'opencv', 'unity'],
    summary: 'Live project sprints across AI, Python, Power BI, Web and XR tracks.',
    desc: 'Live project internships across AI, Python, Full Stack Web, Power BI, Data Science, NLP, Computer Vision and Mixed Reality.',
    modules: [
      ['01', 'Track selection', 'Choose from AI, Python, Power BI, Full Stack, NLP, Computer Vision or XR.'],
      ['02', 'Weekly project sprints', 'Regular mentor code reviews, version control and live feedback.'],
      ['03', 'Final viva and certificate', 'Verified project internship certificate alongside mock interview coaching.']
    ]
  }
];

const CENTERS = [
  {
    id: 'coimbatore',
    state: 'tamil-nadu',
    city: 'Coimbatore',
    shortCode: '',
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
    shortCode: 'Zonal',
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
    shortCode: '80',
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
    shortCode: '73',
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
    shortCode: '42',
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
    shortCode: '16',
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
      return `<img src="${t.src}" alt="${t.name}" title="${t.name}" width="19" height="19" />`;
    })
    .join('');
}

function renderToolTokens(keys) {
  return keys
    .map((k) => {
      const t = TOOL_LOGOS[k];
      if (!t) return '';
      return `<span class="tool-token"><img src="${t.src}" alt="" width="17" height="17" /><span>${t.name}</span></span>`;
    })
    .join('');
}

function renderIssuerMark(issuer) {
  if (issuer === 'keltron') {
    return `<img src="assets/img/logo-keltron-clean.png" alt="Keltron Knowledge Services Group" class="tray-issuer--keltron" width="160" height="75" />`;
  }
  return `<img src="assets/img/logo-netcom.png" alt="Netcom Computers" class="tray-issuer--netcom" width="578" height="100" />`;
}

function fullCredentialLabel(p) {
  return p.issuer === 'keltron' ? `Keltron ${p.credential}` : `Netcom ${p.credential}`;
}

/* ==========================================================================
   GLIDING SEGMENTED THUMB & PAGE INERT HELPERS
   ========================================================================== */

function positionSegmentedThumb(container) {
  if (!container) return;
  const thumb = container.querySelector('.segmented-thumb');
  const active = container.querySelector('.segmented-btn.is-active');
  if (!thumb || !active) return;
  thumb.style.width = `${active.offsetWidth}px`;
  thumb.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
}

function setBackgroundInert(isInert, includeHeader = true) {
  const header = document.getElementById('site-header');
  const main = document.getElementById('top');
  const footer = document.getElementById('site-footer');
  if (includeHeader && header) header.inert = isInert;
  if (main) main.inert = isInert;
  if (footer) footer.inert = isInert;
}

/* ==========================================================================
   VISUAL COURSE CAROUSEL & CONCENTRIC SYLLABUS SHEET
   ========================================================================== */

let openSyllabusById = null;
let openOrientationSheet = null;

function initPrograms() {
  const track = document.getElementById('program-carousel');
  const filterWrap = document.getElementById('program-filter');
  const countEl = document.getElementById('program-count');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const progressWrap = document.getElementById('carousel-progress');
  const progressBar = document.getElementById('carousel-progress-bar');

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

  if (!track || !filterWrap) return;

  track.innerHTML = PROGRAMS.map((p, idx) => `
    <article class="course-card" data-id="${p.id}" data-category="${p.category}">
      <div class="course-media">
        <img
          src="${p.image}"
          alt="${p.title}"
          loading="${idx < 4 ? 'eager' : 'lazy'}"
          decoding="async"
        />
      </div>
      <div class="course-body">
        <div class="course-meta">
          <span>${fullCredentialLabel(p)}</span>
          <span class="course-dur tnum">${p.duration}</span>
        </div>
        <h3 class="course-title">${p.title}</h3>
        <p class="course-desc">${p.summary}</p>
        <div class="course-foot">
          <div class="course-tools" aria-label="Tools taught">${renderToolIcons(p.tools, 4)}</div>
          <button type="button" class="course-syllabus-btn" data-open-syllabus="${p.id}">Syllabus</button>
        </div>
      </div>
    </article>
  `).join('');

  const cards = Array.from(track.querySelectorAll('.course-card'));
  const buttons = Array.from(filterWrap.querySelectorAll('.segmented-btn'));

  let scrollRaf = 0;
  function updateCarouselUI() {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 2;
    if (nextBtn) nextBtn.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
    if (progressWrap) {
      progressWrap.classList.toggle('is-hidden', maxScroll <= 2);
    }
    if (progressBar) {
      if (maxScroll <= 2) {
        progressBar.style.transform = 'translate3d(0, 0, 0) scaleX(1)';
      } else {
        const visibleRatio = Math.max(0.18, Math.min(1, track.clientWidth / track.scrollWidth));
        const progress = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
        const shiftPct = progress * (1 - visibleRatio) * 100;
        progressBar.style.transform = `translate3d(${shiftPct.toFixed(2)}%, 0, 0) scaleX(${visibleRatio.toFixed(4)})`;
      }
    }
  }

  function onCarouselScroll() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      updateCarouselUI();
    });
  }

  function stepCarousel(dir) {
    const firstVisible = cards.find((c) => !c.hidden);
    const step = firstVisible ? firstVisible.offsetWidth + 20 : 372;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  prevBtn?.addEventListener('click', () => stepCarousel(-1));
  nextBtn?.addEventListener('click', () => stepCarousel(1));
  track.addEventListener('scroll', onCarouselScroll, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepCarousel(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepCarousel(-1);
    }
  });

  // Smooth desktop drag-to-scroll
  let isDown = false;
  let startX = 0;
  let startLeft = 0;
  let moved = false;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.target.closest('button, a')) return;
    isDown = true;
    moved = false;
    startX = e.clientX;
    startLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    track.scrollLeft = startLeft - dx;
  });

  window.addEventListener('pointerup', () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
  });

  // Syllabus modal helpers
  let lastTrigger = null;

  function openSyllabus(id, trigger) {
    const p = PROGRAMS.find((item) => item.id === id);
    if (!p || !sylBackdrop) return;
    lastTrigger = trigger || null;

    sylImg.src = p.image;
    sylImg.alt = p.title;
    sylMeta.textContent = `${fullCredentialLabel(p)} · ${p.duration} · ${p.format.replace(', ', ' or ')}`;
    sylTitle.textContent = p.title;
    const isKeltron = p.issuer === 'keltron';
    sylIssuer.src = isKeltron ? 'assets/img/logo-keltron-clean.png' : 'assets/img/logo-netcom.png';
    sylIssuer.alt = isKeltron ? 'Keltron Knowledge Services Group' : 'Netcom Computers';
    sylIssuer.className = isKeltron ? 'tray-issuer--keltron' : 'tray-issuer--netcom';
    sylDesc.textContent = p.desc;
    sylTools.innerHTML = renderToolTokens(p.tools);
    sylModules.innerHTML = p.modules
      .map(
        ([num, title, desc]) => `
        <li class="prog-module">
          <span class="prog-module-num tnum">${num}</span>
          <div>
            <strong>${title}</strong>
            <p>${desc}</p>
          </div>
        </li>`
      )
      .join('');
    sylBookBtn.dataset.track = p.title;
    if (sylWaLink) {
      const msg = `Hi Netcom Admissions, I'd like details and upcoming batch dates for ${p.title}.`;
      sylWaLink.href = `https://wa.me/917845278333?text=${encodeURIComponent(msg)}`;
    }

    const sylScrollEl = sylBackdrop.querySelector('.syl-scroll');
    if (sylScrollEl) sylScrollEl.scrollTop = 0;

    setBackgroundInert(true, true);
    sylBackdrop.inert = false;
    sylBackdrop.setAttribute('aria-hidden', 'false');
    sylBackdrop.classList.add('is-open');
    document.body.classList.add('sheet-open');
    requestAnimationFrame(() => sylClose?.focus());
  }

  function closeSyllabus(restoreFocus = true) {
    if (!sylBackdrop || !sylBackdrop.classList.contains('is-open')) return;
    sylBackdrop.classList.remove('is-open');
    sylBackdrop.setAttribute('aria-hidden', 'true');
    sylBackdrop.inert = true;
    setBackgroundInert(false, true);
    document.body.classList.remove('sheet-open');
    if (restoreFocus) lastTrigger?.focus();
  }

  openSyllabusById = (id) => openSyllabus(id, null);

  track.addEventListener('click', (e) => {
    if (moved) {
      moved = false;
      return;
    }
    const card = e.target.closest('.course-card');
    if (!card) return;
    openSyllabus(card.dataset.id, e.target.closest('button') || card);
  });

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
      openOrientationSheet({ track: trackName, returnFocusEl: returnEl });
    }
  });

  // Gliding category filter with smooth opacity cross-fade
  let filterTimer = null;
  filterWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.segmented-btn');
    if (!btn || btn.classList.contains('is-active')) return;
    const filter = btn.dataset.filter;

    buttons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    positionSegmentedThumb(filterWrap);
    btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });

    clearTimeout(filterTimer);
    track.classList.add('is-filtering');
    filterTimer = setTimeout(() => {
      let visible = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });

      track.scrollLeft = 0;
      if (countEl) {
        countEl.textContent = `${visible} ${visible === 1 ? 'program' : 'programs'}`;
      }
      updateCarouselUI();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.classList.remove('is-filtering');
        });
      });
    }, 125);
  });

  const sync = () => {
    positionSegmentedThumb(filterWrap);
    updateCarouselUI();
  };
  requestAnimationFrame(sync);
  document.fonts?.ready.then(sync);
  window.addEventListener('resize', sync);
}

/* ==========================================================================
   SIX CENTERS HAIRLINE DIRECTORY (GLIDING ACCENT + CROSS-FADE + LOGOS)
   ========================================================================== */

function initCenters() {
  const listEl = document.getElementById('center-list');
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

  function applyCenter(data) {
    areaEl.textContent = data.area;
    titleEl.textContent = data.title;
    addressEl.textContent = data.address;
    tracksEl.textContent = data.tracks;
    if (coordsEl) coordsEl.textContent = data.coords;
    if (toolsEl) toolsEl.innerHTML = renderToolIcons(data.tools);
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
    btn.className = `center-row${idx === 0 ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.dataset.id = c.id;
    btn.innerHTML = `<span class="center-row-city">${c.city}</span>`;
    listEl.appendChild(btn);
  });

  // Preload center badge images so Keltron <-> Netcom switches never blink
  ['assets/img/logo-keltron-clean.png', 'assets/img/netcom-mark.png'].forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  applyCenter(CENTERS[0]);

  let currentId = CENTERS[0].id;
  let fadeTimer = null;

  function selectCenter(id) {
    if (!id || id === currentId) return;
    const data = CENTERS.find((c) => c.id === id);
    if (!data) return;
    currentId = id;

    listEl.querySelectorAll('.center-row').forEach((r) => {
      const active = r.dataset.id === id;
      r.classList.toggle('is-active', active);
      r.setAttribute('aria-selected', String(active));
    });

    if (mapSvg) {
      // Only reorder state path when actually switching states (never abort SVG CSS transitions on same-state switches!)
      mapSvg.querySelectorAll('.map-state').forEach((st) => {
        const activeState = st.dataset.state === data.state;
        if (activeState && st.parentNode && st !== st.parentNode.lastElementChild) {
          st.parentNode.appendChild(st);
        }
      });
      // Reorder target pin BEFORE toggling .is-active so CSS transition runs smoothly on next frame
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
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          panelInner.classList.remove('is-fading');
        });
      });
    }, 155);
  }

  listEl.addEventListener('click', (e) => {
    const row = e.target.closest('.center-row');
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

/* ==========================================================================
   MOBILE MENU
   ========================================================================== */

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
  }

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-menu]')) {
      setMenu(false);
    }
  });
}

/* ==========================================================================
   FOCUSED CONCENTRIC ORIENTATION SHEET
   ========================================================================== */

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
    modeWrap.querySelectorAll('.segmented-btn').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    positionSegmentedThumb(modeWrap);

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
    backdrop.classList.add('is-open');
    document.body.classList.add('sheet-open');

    requestAnimationFrame(() => {
      positionSegmentedThumb(modeWrap);
      nameInput?.focus();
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
    const btn = e.target.closest('.segmented-btn');
    if (!btn) return;
    setMode(btn.dataset.mode);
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

  window.addEventListener('resize', () => {
    if (backdrop.classList.contains('is-open')) {
      positionSegmentedThumb(modeWrap);
    }
  });
}

const VOICES = [
  {
    initial: 'H',
    name: 'Harish',
    role: 'Netcom Student',
    quote:
      'The classes are aptly paced, and the instructor is well-versed in the subject. Showing applications and building applications as I learn is very helpful for the learning process.'
  },
  {
    initial: 'J',
    name: 'Jayakrishnan',
    role: 'Netcom Student',
    quote:
      'As I do not know any programming, the teacher makes sure that I grab the basics through problem solving without feeling overwhelmed. The lab having proper equipment helps me learn much quicker.'
  },
  {
    initial: 'R',
    name: 'Roshna',
    role: 'Diploma in Artificial Intelligence',
    quote:
      'As a student of the Diploma in Artificial Intelligence, the classes are well organised and very informative for a beginner.'
  }
];

function initVoices() {
  const stage = document.getElementById('voice-stage');
  const body = document.getElementById('voice-stage-body');
  const quoteEl = document.getElementById('voice-quote');
  const initialEl = document.getElementById('voice-initial');
  const nameEl = document.getElementById('voice-name');
  const roleEl = document.getElementById('voice-role');
  const indexEl = document.getElementById('voice-index');
  const tabsWrap = document.getElementById('voice-tabs');
  const prevBtn = document.getElementById('voice-prev');
  const nextBtn = document.getElementById('voice-next');
  if (!stage || !body || !tabsWrap) return;

  const tabs = Array.from(tabsWrap.querySelectorAll('.voice-tab'));
  let active = 0;
  let fadeTimer = null;
  let autoTimer = null;
  let paused = false;

  function show(idx, userTriggered = false) {
    const next = (idx + VOICES.length) % VOICES.length;
    if (next === active && userTriggered) return;
    active = next;

    tabs.forEach((tab, i) => {
      const isCurrent = i === active;
      tab.classList.toggle('is-active', isCurrent);
      tab.setAttribute('aria-selected', String(isCurrent));
    });

    if (indexEl) {
      indexEl.textContent = `0${active + 1} / 0${VOICES.length}`;
    }

    clearTimeout(fadeTimer);
    body.classList.add('is-fading');
    fadeTimer = setTimeout(() => {
      const v = VOICES[active];
      quoteEl.textContent = v.quote;
      initialEl.textContent = v.initial;
      nameEl.textContent = v.name;
      roleEl.textContent = v.role;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          body.classList.remove('is-fading');
        });
      });
    }, 160);
  }

  tabsWrap.addEventListener('click', (e) => {
    const tab = e.target.closest('.voice-tab');
    if (!tab) return;
    paused = true;
    clearInterval(autoTimer);
    show(Number(tab.dataset.voice), true);
  });

  prevBtn?.addEventListener('click', () => {
    paused = true;
    clearInterval(autoTimer);
    show(active - 1, true);
  });

  nextBtn?.addEventListener('click', () => {
    paused = true;
    clearInterval(autoTimer);
    show(active + 1, true);
  });

  // Natural horizontal touch-swipe on mobile testimonials
  let touchStartX = 0;
  let touchStartY = 0;
  stage.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      paused = true;
      clearInterval(autoTimer);
      show(dx < 0 ? active + 1 : active - 1, true);
    }
  }, { passive: true });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const startAuto = () => {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (!paused) show(active + 1, false);
      }, 6500);
    };
    stage.addEventListener('mouseenter', () => { paused = true; });
    stage.addEventListener('mouseleave', () => { paused = false; });
    tabsWrap.addEventListener('mouseenter', () => { paused = true; });
    tabsWrap.addEventListener('mouseleave', () => { paused = false; });
    startAuto();
  }
}

function initFooterDeepLinks() {
  document.addEventListener('click', (e) => {
    const progLink = e.target.closest('[data-jump-program]');
    if (progLink) {
      const id = progLink.dataset.jumpProgram;
      const allTab = document.querySelector('#program-filter [data-filter="all"]');
      if (allTab && !allTab.classList.contains('is-active')) allTab.click();
      if (openSyllabusById) openSyllabusById(id);
      return;
    }

    const centerLink = e.target.closest('[data-jump-center]');
    if (centerLink) {
      const id = centerLink.dataset.jumpCenter;
      const row = document.querySelector(`.center-row[data-id="${id}"]`);
      if (row) row.click();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(pointer: coarse)').matches) {
    const hint = document.querySelector('.map-hint');
    if (hint) hint.textContent = 'Tap any pin';
  }
  initPrograms();
  initCenters();
  initVoices();
  initFooterDeepLinks();
  initMobileMenu();
  initSheet();
});
