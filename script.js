const projects = {
  greenplan: {
    id: '01',
    name: 'SG Green Plan — Energy Reset',
    type: 'SCHOOL PROJECT / GRAPHIC DESIGN CAMPAIGN',
    tagline: 'Powering Singapore forward with cleaner energy.',
    desc: 'A school design project for the SG Green Plan, focusing on the Energy Reset theme. The work includes a visual moodboard, social media campaign graphics, an electronic direct mail design, a web banner and advertising posters.',
    outcome: 'The campaign uses ocean-inspired blues, turquoise accents, bold typography and energy-related imagery to communicate cleaner energy and a more sustainable future.',
    tags: ['Graphic design', 'Digital campaign', 'Typography', 'Visual communication'],
    screens: [
      'Moodboard and visual direction',
      'Energy Reset campaign poster',
      'Electronic direct mail',
      'Web banner',
      'Additional advertising posters'
    ],
    color: 'mint',
    glyph: '✳',
    media: [
      { src: 'assets/greenplan-cover.png', alt: 'SG Green Plan Energy Reset campaign poster' },
      { src: 'assets/greenplan-mobile.png', alt: 'SG Green Plan mobile campaign EDM' },
      { src: 'assets/sg-green-moodboard.png', alt: 'SG Green Plan visual moodboard' },
      { src: 'assets/sg-green-edm.png', alt: 'SG Green Plan electronic direct mail design' },
      { src: 'assets/sg-green-banner.png', alt: 'SG Green Plan web banner' },
      { src: 'assets/sg-green-energy-poster.png', alt: 'SG Green Plan Energy Reset advertising poster' },
      { src: 'assets/sg-green-poster-1.png', alt: 'SG Green Plan sustainable tomorrow poster' },
      { src: 'assets/sg-green-poster-2.png', alt: 'SG Green Plan sustainable tomorrow poster variation' }
    ]
  },
  rphelper: {
    id: '02', name: 'RP-Helper', type: 'PRODUCT CONCEPT / INTERACTION DESIGN',
    tagline: 'A simpler way to get things done.',
    desc: 'RP-Helper explores how a student-focused tool could bring useful tasks and information together. The interface is organised to help users find what they need without digging through too many screens.',
    outcome: 'The concept uses clear navigation, focused task flows and feedback to show users what happens after each action.',
    tags: ['Interaction design', 'Design system', 'Usability'],
    screens: ['Overview', 'Task flow', 'Confirmation'], color: 'violet', glyph: '◈'
  },
  lab: {
    id: '03',
    name: 'RP Online Enrolment Redesign',
    type: 'PERSONAL PROJECT / UI/UX DESIGN',
    tagline: 'Exploring a clearer online enrolment experience.',
    desc: 'A self-initiated redesign of Republic Polytechnic’s online enrolment page, created during personal time. The project explores how the existing enrolment interface could be presented with a cleaner layout, clearer visual hierarchy and a more organised form structure.',
    outcome: 'This is an independent redesign concept and is not an official Republic Polytechnic website update. The original and redesigned screens are included to show the design direction.',
    tags: ['UI/UX Design', 'Web Redesign', 'Form Design', 'Visual Hierarchy'],
    screens: [
      'Review the existing enrolment page',
      'Redesign the applicant form',
      'Improve the enrolment steps'
    ],
    color: 'orange',
    glyph: 'RP',
    media: [
      { src: 'assets/rp-enrolment-original.png', alt: 'Original Republic Polytechnic online enrolment page' },
      { src: 'assets/rp-enrolment-redesign.png', alt: 'Redesigned Republic Polytechnic PET online enrolment page' }
    ]
  },
  billsplitz: {
    id: '04', name: 'Billsplitz', type: 'PERSONAL PROJECT / WEB APPLICATION',
    repository: 'https://github.com/Z1STEA/BillSplitz',
    tagline: 'Good food. Easy splits.',
    desc: 'Billsplitz is a personal web application designed to make splitting restaurant bills easier. It supports both equal splitting and splitting by person, so each diner can pay according to what they ordered.',
    outcome: 'The calculator supports Singapore Dollars, GST (9%), service charge (10%), nett-price handling and optional tips. Users can add or remove people, enter each person’s food amount, see automatically calculated totals, switch between light and dark themes, reset the calculator and copy a split summary. The interface is designed to make the bill easier to understand before everyone pays.',
    tags: ['Personal project', 'Web application', 'Vanilla JavaScript', 'Responsive UI', 'Bill calculation', 'SGD'],
    screens: ['Choose equal split or by-person split', 'Enter the bill total and number of people', 'Add each person’s food amount', 'Apply GST, service charge or nett pricing', 'Add a preset or custom tip', 'Review and copy the split summary'],
    color: 'orange', glyph: '÷',
    media: [
      { src: 'assets/billsplitz-light-mode.png', alt: 'Billsplitz light mode — equal split calculator' },
      { src: 'assets/billsplitz-by-person.png', alt: 'Billsplitz by-person mode — enter each person’s food amount' },
      { src: 'assets/billsplitz-dark-mode.png', alt: 'Billsplitz dark mode — equal split calculator' }
    ]
  },

  phonepad: {
    id: '05',
    name: 'PhonePad',
    type: 'HANDS-ON INNOVATION / TEAM PRODUCT DESIGN',
    tagline: 'Build better study habits by making distractions harder to reach, not impossible to access.',
    desc: 'PhonePad is a team-based hands-on innovation project designed to help students manage phone distractions while studying. It is made for people who want to build their self-discipline but may find it difficult to resist checking their phones. Rather than locking the phone away or preventing access completely, PhonePad introduces a physical obstacle that makes reaching for the phone take more effort.',
    outcome: 'The phone is held in place by a rubber elastic strap that users must pull firmly to remove their device. This added effort creates a pause before checking the phone, while still allowing students to retrieve it during breaks or when they receive an important call. A charging port at the bottom also allows the phone to charge while it remains inside the case during study sessions. The design is based on the idea that creating a manageable obstacle can encourage more mindful phone use without making the product feel overly restrictive. The project developed from an initial cardboard prototype into 3D-printed components and a refined physical prototype. The team presented it at a school project competition and received the Silver Award (second place).',
    tags: ['Hands-on innovation', 'Team project', 'Product design', 'Behavioural design', 'Physical prototyping', '3D printing', 'Silver Award'],
    screens: [
      'The problem: phone distractions during study',
      'Design approach: an obstacle instead of a lockout',
      'Rubber elastic strap and phone access',
      'Bottom charging port for use while studying',
      'Cardboard prototype and 3D-printed development',
      'Final showcase — Silver Award, 2nd Place'
    ],
    color: 'violet',
    glyph: '✳',
    media: [
      { src: 'assets/phonepad-cardboard-prototype-front.png', alt: 'PhonePad first cardboard prototype — front view' },
      { src: 'assets/phonepad-cardboard-prototype-side.png', alt: 'PhonePad first cardboard prototype — side view' },
      { src: 'assets/phonepad-cardboard-prototype-back.png', alt: 'PhonePad first cardboard prototype — back view' },
      { src: 'assets/phonepad-3d-printing-tray.png', alt: '3D printing the PhonePad tray prototype' },
      { src: 'assets/phonepad-3d-printing-components.png', alt: '3D printing the PhonePad components' },
      { src: 'assets/phonepad-finished-prototype-1.png', alt: 'Finished PhonePad physical prototype' },
      { src: 'assets/phonepad-finished-prototype-2.png', alt: 'PhonePad prototype close-up' },
      { src: 'assets/phonepad-team-showcase.jpg', alt: 'PhonePad team presenting the project at the school competition' },
      { src: 'assets/phonepad-silver-award.png', alt: 'PhonePad team Silver Award — second place' }
    ],
    video: 'assets/phonepad-demo.mp4'
  },
  ezgit: {
    id: '06',
    name: 'EZGit',
    repository: 'https://github.com/Z1STEA/EZgit',
    type: 'COLLABORATIVE PROJECT / DEVELOPER TOOL',
    tagline: 'GitHub, made easier — one small idea at a time.',
    desc: 'EZGit is a collaborative project developed with a friend. We felt that GitHub could be intimidating for beginners, and that its learning experience was not always welcoming to people with ADHD or dyslexia. We wanted to create a calmer, more approachable environment where people can learn what GitHub features do while also using the application to manage their own projects.',
    outcome: 'EZGit is more than a learning guide: it has working GitHub API integration, Git functionality and GitHub account login. Its interface brings together a project workspace, version experiments, a visual introduction to GitHub concepts and a review-changes area. The project is still actively being developed, so features and workflows may continue to evolve.',
    tags: ['Collaborative project', 'GitHub API', 'Git integration', 'GitHub authentication', 'Accessibility-minded UX', 'Developer tools', 'Active development'],
    screens: [
      'Workspace overview and project navigation',
      'Explore versions and experiment safely',
      'Learn GitHub through visual building blocks',
      'Review proposed changes before combining them',
      'Connect and work with a personal GitHub account',
      'Ongoing development and refinement'
    ],
    color: 'violet',
    glyph: 'e',
    media: [
      { src: 'assets/ezgit-overview.png', alt: 'EZGit workspace overview dashboard' },
      { src: 'assets/ezgit-versions.png', alt: 'EZGit visual project versions and experiment paths' },
      { src: 'assets/ezgit-learn-github.png', alt: 'EZGit Learn GitHub visual introduction and concept cards' },
      { src: 'assets/ezgit-review-changes.png', alt: 'EZGit review changes interface with proposed changes' }
    ]
  }
};

// Support both the original HTML card IDs and the newer project names.
projects.sggreenplan = projects.greenplan;
projects.enrolmentdesign = projects.lab;
projects.rpenrolment = projects.lab;
projects.tabsplit = projects.billsplitz;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const now = new Date();

const yearLabel = $('#year');
if (yearLabel) yearLabel.textContent = now.getFullYear();

const footerYear = $('#footerYear');
if (footerYear) footerYear.textContent = `© ${now.getFullYear()}`;


// Mobile navigation

const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuToggle.textContent = open ? '×' : '☰';
  });

  $$('#navLinks a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}

// Project modal

const backdrop = $('#modalBackdrop');
const modal = $('.project-modal');

function openProject(key) {
  const project = projects[key];

  if (!project) return;

  if (!modal || !backdrop) return;

  modal.className = `project-modal ${project.color}`;

  const modalKicker = $('#modalKicker');
  const modalTitle = $('#modalTitle');
  const modalTagline = $('#modalTagline');
  const modalGlyph = $('#modalGlyph');
  const modalDesc = $('#modalDesc');
  const modalOutcome = $('#modalOutcome');
  const modalSteps = $('#modalSteps');
  const modalTags = $('#modalTags');

  if (modalKicker) modalKicker.textContent = `CASE STUDY / ${project.id} / ${project.type}`;
  if (modalTitle) modalTitle.textContent = project.name;
  if (modalTagline) modalTagline.textContent = project.tagline;
  if (modalGlyph) modalGlyph.textContent = project.glyph;
  if (modalDesc) modalDesc.textContent = project.desc;
  if (modalOutcome) modalOutcome.textContent = project.outcome;

  if (modalSteps) {
    modalSteps.innerHTML = project.screens.map((screen, i) =>
      `<div><span>0${i + 1}</span><b>${screen}</b><em>↗</em></div>`
    ).join('');
  }

  if (modalTags) {
    modalTags.innerHTML = project.tags.map(tag =>
      `<span>${tag}</span>`
    ).join('');
  }

  let repositoryLink = $('#modalRepositoryLink');

  if (project.repository) {
    if (!repositoryLink) {
      repositoryLink = document.createElement('a');
      repositoryLink.id = 'modalRepositoryLink';
      repositoryLink.className = 'modal-repository-link modal-wide';
      repositoryLink.target = '_blank';
      repositoryLink.rel = 'noopener noreferrer';
      repositoryLink.innerHTML = '<span>VIEW SOURCE ON GITHUB</span><span aria-hidden="true">↗</span>';

      const modalContent = $('.modal-content');
      if (modalContent) {
        const modalTagsBlock = modalContent.querySelector('#modalTags')?.parentElement;
        if (modalTagsBlock) {
          modalTagsBlock.insertAdjacentElement('afterend', repositoryLink);
        } else {
          modalContent.appendChild(repositoryLink);
        }
      }
    }

    if (repositoryLink) {
      repositoryLink.href = project.repository;
      repositoryLink.hidden = false;
      repositoryLink.setAttribute('aria-label', `View ${project.name} source code on GitHub`);
    }
  } else if (repositoryLink) {
    repositoryLink.hidden = true;
    repositoryLink.removeAttribute('href');
  }

  // Create the project image gallery if it is not already in index.html.
  let modalGallery = $('#modalGallery');

  if (!modalGallery) {
    modalGallery = document.createElement('div');
    modalGallery.id = 'modalGallery';
    modalGallery.className = 'modal-gallery';
    modalGallery.setAttribute('aria-label', 'Project images');

    const modalContent = $('.modal-content');
    if (modalContent) {
      modalContent.appendChild(modalGallery);
    }
  }

  if (modalGallery) {
    const media = project.media || [];

    modalGallery.innerHTML = media.length
      ? `
          <div class="modal-wide modal-gallery-heading">
            <span class="mono">PROJECT GALLERY</span>
            <p>Click an image to view it larger.</p>
          </div>
        ` + media.map(item => `
          <figure class="modal-gallery-item">
            <button class="gallery-image-button" type="button" aria-label="Enlarge ${item.alt}">
              <img src="${item.src}" alt="${item.alt}" loading="lazy">
              <span class="gallery-zoom-hint" aria-hidden="true">↗ ENLARGE</span>
            </button>
            <figcaption>${item.alt}</figcaption>
          </figure>
        `).join('') +
        (project.video ? `
          <figure class="modal-gallery-item modal-gallery-video">
            <video controls preload="metadata" playsinline>
              <source src="${project.video}" type="video/mp4">
              Your browser does not support the video element.
            </video>
            <figcaption>PhonePad project demonstration</figcaption>
          </figure>
        ` : '')
      : '<p class="modal-gallery-empty">Project images will be added as the case study develops.</p>';

    modalGallery.hidden = false;
  }

  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeButton = $('#modalClose');
  if (closeButton) closeButton.focus();
}

function closeProject() {
  if (backdrop) backdrop.hidden = true;
  if (imageZoom.hidden) document.body.style.overflow = '';
}

$$('[data-project]').forEach(button => {
  button.addEventListener('click', () => openProject(button.dataset.project));
});

const modalClose = $('#modalClose');
if (modalClose) modalClose.addEventListener('click', closeProject);

if (backdrop) {
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeProject();
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!imageZoom.hidden) {
      closeImageZoom();
    } else if (backdrop && !backdrop.hidden) {
      closeProject();
    }
  }
});

// Image zoom viewer. It is created here, so no extra HTML is required.
const imageZoom = document.createElement('div');
imageZoom.className = 'image-zoom-overlay';
imageZoom.hidden = true;
imageZoom.setAttribute('role', 'dialog');
imageZoom.setAttribute('aria-modal', 'true');
imageZoom.setAttribute('aria-label', 'Enlarged project image');
imageZoom.innerHTML = `
  <button class="image-zoom-close" type="button" aria-label="Close enlarged image">×</button>
  <img class="image-zoom-picture" alt="">
  <div class="image-zoom-caption"></div>
`;

document.body.appendChild(imageZoom);

const imageZoomPicture = imageZoom.querySelector('.image-zoom-picture');
const imageZoomCaption = imageZoom.querySelector('.image-zoom-caption');
const imageZoomClose = imageZoom.querySelector('.image-zoom-close');

// Keep the viewer styling self-contained so style.css does not need changes.
const imageZoomStyles = document.createElement('style');
imageZoomStyles.textContent = `
  /* Desktop case-study window: wider, shorter and centred. */
  .project-modal {
    width: min(1180px, calc(100vw - 64px)) !important;
    max-width: 1180px !important;
    max-height: calc(100vh - 40px) !important;
    height: auto !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
  }

  .modal-content {
    width: 100%;
    max-width: none !important;
  }

  /* Keep the challenge and design-intent columns balanced. */
  #modalDesc, #modalOutcome {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  /* Three compact columns on desktop. Each card sizes to its own content. */
  .modal-gallery {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: start;
    gap: 14px;
    margin-top: 24px;
  }

  .modal-gallery-heading { grid-column: 1 / -1; }
  .modal-gallery-heading p { margin: 6px 0 0; opacity: .7; font-size: .85rem; }

  .modal-gallery-item {
    min-width: 0;
    margin: 0;
    align-self: start;
  }

  .gallery-image-button {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    padding: 0;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 12px;
    background: #11141b;
    cursor: zoom-in;
  }

  .gallery-image-button img {
    display: block;
    width: 100%;
    height: 100%;
    max-height: none;
    object-fit: contain;
    transition: transform .25s ease;
  }

  .gallery-image-button:hover img { transform: scale(1.035); }

  .gallery-zoom-hint {
    position: absolute;
    right: 10px;
    bottom: 10px;
    padding: 7px 10px;
    border-radius: 20px;
    color: #fff;
    background: rgba(0,0,0,.72);
    font: 11px/1.2 sans-serif;
    letter-spacing: .08em;
  }

  .modal-gallery-item figcaption {
    margin-top: 8px;
    font-size: .8rem;
    line-height: 1.45;
    opacity: .72;
  }

  .modal-gallery-video video {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    border-radius: 12px;
    background: #11141b;
  }

  .image-zoom-overlay {
    position: fixed;
    inset: 0;
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 14px;
    padding: 64px 24px 28px;
    background: rgba(5,7,12,.94);
    backdrop-filter: blur(12px);
  }

  .image-zoom-overlay[hidden] { display: none; }

  .image-zoom-picture {
    display: block;
    max-width: min(94vw, 1500px);
    max-height: calc(100vh - 130px);
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: 0 20px 80px rgba(0,0,0,.45);
  }

  .image-zoom-caption {
    max-width: 90vw;
    color: #fff;
    text-align: center;
    font: 13px/1.5 sans-serif;
    opacity: .8;
  }

  .image-zoom-close {
    position: absolute;
    top: 18px;
    right: 22px;
    width: 44px;
    height: 44px;
    border: 1px solid rgba(255,255,255,.4);
    border-radius: 50%;
    color: #fff;
    background: rgba(255,255,255,.1);
    font-size: 30px;
    line-height: 1;
    cursor: pointer;
  }

  /* Tablet: two columns. */
  @media (max-width: 900px) {
    .project-modal {
      width: calc(100vw - 36px) !important;
      max-width: none !important;
    }
    .modal-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }

  /* Phone: full-width modal and one-column gallery. */
  @media (max-width: 600px) {
    .project-modal {
      width: calc(100vw - 20px) !important;
      max-height: calc(100vh - 20px) !important;
    }
    .modal-gallery { grid-template-columns: 1fr; gap: 12px; }
    .image-zoom-overlay { padding: 60px 12px 20px; }
    .image-zoom-picture { max-width: 96vw; max-height: calc(100vh - 120px); }
  }
`;
document.head.appendChild(imageZoomStyles);

function openImageZoom(image) {
  if (!image || !imageZoomPicture) return;

  imageZoomPicture.src = image.currentSrc || image.src;
  imageZoomPicture.alt = image.alt || 'Enlarged project image';
  imageZoomCaption.textContent = image.alt || '';
  imageZoom.hidden = false;
  document.body.style.overflow = 'hidden';
  imageZoomClose.focus();
}

function closeImageZoom() {
  if (!imageZoom || imageZoom.hidden) return;

  imageZoom.hidden = true;
  imageZoomPicture.removeAttribute('src');

  if (!backdrop || backdrop.hidden) {
    document.body.style.overflow = '';
  }
}

// Click a gallery picture to enlarge it.
document.addEventListener('click', event => {
  const imageButton = event.target.closest('.gallery-image-button');

  if (imageButton) {
    const image = imageButton.querySelector('img');
    openImageZoom(image);
  }
});

imageZoomClose.addEventListener('click', closeImageZoom);

imageZoom.addEventListener('click', event => {
  if (event.target === imageZoom) {
    closeImageZoom();
  }
});

// Copy email

const copyEmail = $('#copyEmail');

copyEmail.addEventListener('click', async () => {
  const email = 'weihan5925@gmail.com'; // Replace this with your real email.

  try {
    await navigator.clipboard.writeText(email);

    copyEmail.innerHTML = 'EMAIL COPIED ✓';

    setTimeout(() => {
      copyEmail.innerHTML = 'COPY MY EMAIL <span>↗</span>';
    }, 1800);

  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// =====================================
/* Expand and collapse the past game-development projects */
const gameDevGrid = document.querySelector('.game-dev-grid');
const gameDevToggle = document.querySelector('#gameDevToggle');

if (gameDevGrid && gameDevToggle) {
  gameDevToggle.addEventListener('click', () => {
    const isExpanded = gameDevGrid.classList.toggle('is-expanded');

    gameDevToggle.setAttribute('aria-expanded', String(isExpanded));
    gameDevToggle.innerHTML = isExpanded
      ? 'SHOW LESS <span aria-hidden="true">−</span>'
      : 'VIEW MORE GAME PROJECTS <span aria-hidden="true">＋</span>';
  });
}




/* Soft liquid ribbon that drags behind the pointer */
const liquidCanvas = document.querySelector('.liquid-trail');

if (liquidCanvas &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = liquidCanvas.getContext('2d');
  let width = window.innerWidth;
  let height = window.innerHeight;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  let pointer = { x: width / 2, y: height / 2, active: false };
  let points = [];
  let lastTime = 0;

  function resizeLiquidCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    liquidCanvas.width = Math.round(width * pixelRatio);
    liquidCanvas.height = Math.round(height * pixelRatio);
    liquidCanvas.style.width = width + 'px';
    liquidCanvas.style.height = height + 'px';
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  window.addEventListener('resize', resizeLiquidCanvas);
  resizeLiquidCanvas();

  document.addEventListener('pointermove', (event) => {
    const now = performance.now();
    const previous = points[points.length - 1];
    const dx = previous ? event.clientX - previous.x : 0;
    const dy = previous ? event.clientY - previous.y : 0;
    const speed = Math.min(Math.hypot(dx, dy), 34);

    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;

    points.push({
      x: pointer.x,
      y: pointer.y,
      life: 1,
      width: 7 + speed * 0.18,
      hue: (now / 32) % 90
    });

    if (points.length > 34) points.shift();
  });

  document.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  function drawLiquidTrail(time) {
    const delta = Math.min((time - (lastTime || time)) / 16.67, 2);
    lastTime = time;

    ctx.clearRect(0, 0, width, height);
    points = points.filter(point => point.life > 0.035);

    if (points.length > 1) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1];
        const current = points[i];
        const progress = i / points.length;
        const alpha = Math.min(previous.life, current.life) * progress * 0.22;
        const strokeWidth = current.width * progress;

        ctx.beginPath();
        ctx.moveTo(previous.x, previous.y);
        ctx.quadraticCurveTo(
          (previous.x + current.x) / 2,
          (previous.y + current.y) / 2 - Math.min(10, strokeWidth),
          current.x,
          current.y
        );
        ctx.strokeStyle = i % 3 === 0
          ? `rgba(212,255,63,${alpha})`
          : `rgba(143,123,255,${alpha * 1.45})`;
        ctx.lineWidth = strokeWidth;
        ctx.shadowBlur = 15;
        ctx.shadowColor = i % 3 === 0 ? 'rgba(212,255,63,.22)' : 'rgba(143,123,255,.28)';
        ctx.stroke();
      }
    }

    ctx.shadowBlur = 0;
    points.forEach(point => {
      point.life -= 0.018 * delta;
      point.width *= 0.997;
    });

    requestAnimationFrame(drawLiquidTrail);
  }

  requestAnimationFrame(drawLiquidTrail);
}


/* Scroll reveal choreography */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = [
  '.section-heading',
  '.approach-title',
  '.process-item',
  '.about-layout > *',
  '.profile-heading',
  '.profile-subhead',
  '.profile-entry',
  '.achievement-list > div',
  '.contact-inner > *',
  '.early-ui-concept'
];

if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealElements = document.querySelectorAll(revealTargets.join(','));
  revealElements.forEach((element, index) => {
    element.setAttribute('data-reveal', index % 5 === 0 ? 'left' : 'up');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`);
  });

  // Cards enter in small waves instead of appearing all at once.
  document.querySelectorAll('.project-card, .game-dev-card').forEach((element, index) => {
    element.setAttribute('data-reveal', 'up');
    element.style.setProperty('--reveal-delay', `${(index % 3) * 110}ms`);
  });

  document.body.classList.add('js-scroll-ready');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -45px 0px'
  });

  document.querySelectorAll('[data-reveal]').forEach(element => revealObserver.observe(element));
}

// Scroll progress indicator, updated efficiently once per animation frame.
const progressFill = document.querySelector('.scroll-progress span');
let progressTicking = false;

function updateScrollProgress() {
  if (!progressFill) return;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  progressTicking = false;
}

window.addEventListener('scroll', () => {
  if (!progressTicking) {
    requestAnimationFrame(updateScrollProgress);
    progressTicking = true;
  }
}, { passive: true });
updateScrollProgress();

/* Chapter awareness: stable in both directions, including short final sections. */
const chapterLinks = [...document.querySelectorAll('[data-chapter]')];
const chapterSections = chapterLinks
  .map(link => document.getElementById(link.dataset.chapter))
  .filter(Boolean);
const chapterCurrent = document.getElementById('chapterRailCurrent');
const chapterFill = document.getElementById('chapterRailFill');
const backToTop = document.querySelector('.back-to-top');
const chapterNames = ['WORK', 'GAME DEV', 'PROCESS', 'ABOUT', 'BACKGROUND', 'CONTACT'];
let activeChapterIndex = -1;
let chapterUpdatePending = false;

function activateChapter(index) {
  if (index < 0 || index >= chapterSections.length || index === activeChapterIndex) return;
  activeChapterIndex = index;

  chapterLinks.forEach((link, linkIndex) => {
    if (linkIndex === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  if (chapterCurrent) {
    chapterCurrent.textContent = `0${index + 1} / ${chapterNames[index] || 'SECTION'}`;
  }
  if (chapterFill) {
    const progress = chapterSections.length > 1
      ? (index / (chapterSections.length - 1)) * 100
      : 0;
    chapterFill.style.height = `${progress}%`;
  }
}

function updateActiveChapter() {
  chapterUpdatePending = false;
  if (!chapterSections.length) return;

  const scrollBottom = window.scrollY + window.innerHeight;
  const pageBottom = document.documentElement.scrollHeight - 4;

  // The final section can be too short to reach the reading line before
  // the browser reaches the bottom of the page, so explicitly activate it.
  if (scrollBottom >= pageBottom) {
    activateChapter(chapterSections.length - 1);
    return;
  }

  const readingLine = Math.min(window.innerHeight * 0.32, 260);
  let nextIndex = 0;

  chapterSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= readingLine) nextIndex = index;
  });

  activateChapter(nextIndex);
}

function requestChapterUpdate() {
  if (chapterUpdatePending) return;
  chapterUpdatePending = true;
  window.requestAnimationFrame(updateActiveChapter);
}

if (chapterSections.length) {
  window.addEventListener('scroll', requestChapterUpdate, { passive: true });
  window.addEventListener('resize', requestChapterUpdate);
  window.addEventListener('load', requestChapterUpdate);
  window.addEventListener('hashchange', requestChapterUpdate);

  // Update immediately when a chapter link is selected, then confirm after scrolling.
  chapterLinks.forEach((link, index) => {
    link.addEventListener('click', () => activateChapter(index));
  });

  requestChapterUpdate();
}

let backTopTicking = false;
window.addEventListener('scroll', () => {
  if (backTopTicking) return;
  backTopTicking = true;
  requestAnimationFrame(() => {
    if (backToTop) {
      backToTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.75);
    }
    backTopTicking = false;
  });
}, { passive: true });


// Hide the floating back-to-top control while the contact area is on screen,
// so it never competes with or covers the main contact button.
const contactSection = document.querySelector('#contact');
if (contactSection && backToTop && 'IntersectionObserver' in window) {
  const contactVisibilityObserver = new IntersectionObserver(entries => {
    const contactIsVisible = entries.some(entry => entry.isIntersecting);
    backToTop.classList.toggle('is-contact-visible', contactIsVisible);
  }, {
    threshold: 0.08
  });
  contactVisibilityObserver.observe(contactSection);
}


// Display-resolution Easter egg: highlight a static outline, without animation.
(function initScreenEasterEggs(){
  const outline = document.getElementById('resolutionOutline');
  const message = document.getElementById('screenMessage');
  const sideNote = document.getElementById('screenSideNote');
  if (!outline || !message || !sideNote) return;

  function updateScreenEasterEgg(){
    const pixelRatio = window.devicePixelRatio || 1;
    const screenWidth = Math.round((window.screen?.width || window.innerWidth) * pixelRatio);
    const screenHeight = Math.round((window.screen?.height || window.innerHeight) * pixelRatio);
    const longEdge = Math.max(screenWidth, screenHeight);

    let tier = '1080';
    if (longEdge >= 3600) tier = '2160';
    else if (longEdge >= 2400) tier = '1440';

    outline.querySelectorAll('.resolution-outline').forEach(item => {
      const active = item.dataset.resolution === tier;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });

    if (tier === '2160') {
      message.textContent = '4K. Okay, you brought the whole cinema. We made room.';
      sideNote.textContent = 'PIXELS FOR DAYS. TAKE YOUR TIME.';
    } else if (tier === '1440') {
      message.textContent = '1440P. A little more room for good ideas.';
      sideNote.textContent = 'WELCOME TO THE WIDE SIDE.';
    } else {
      message.textContent = '1080P. A classic. Your eyes and this layout thank you.';
      sideNote.textContent = 'GOOD THINGS FIT RIGHT HERE.';
    }

    outline.setAttribute('aria-label', `Detected display: approximately ${screenWidth} by ${screenHeight} pixels`);
  }

  updateScreenEasterEgg();
  window.addEventListener('resize', updateScreenEasterEgg, { passive: true });
})();


// Cinematic introduction: map scroll progress to layered scene movement.
(function initCinematicIntroduction() {
  const track = document.querySelector('.intro-scroll-track');
  const scene = document.querySelector('.intro-sticky-scene');
  const siteNav = document.querySelector('#siteNav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = window.matchMedia('(max-width: 700px)');
  if (!track || !scene) return;

  let framePending = false;
  function updateScene() {
    framePending = false;
    if (reduceMotion.matches || mobileLayout.matches) {
      scene.style.setProperty('--intro-progress', '0');
      if (siteNav) siteNav.classList.remove('is-intro');
      const counter = scene.querySelector('.intro-scene-counter');
      if (counter) counter.textContent = 'INTRODUCTION / 01—02';
      return;
    }
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, track.offsetHeight - scene.offsetHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
    scene.style.setProperty('--intro-progress', progress.toFixed(4));
    // Keep the centered navigation aligned with the opening parallax chapter.
    // It transitions back to the compact header as the intro scrolls away.
    if (siteNav) siteNav.classList.toggle('is-intro', progress < 0.16);
    const counter = scene.querySelector('.intro-scene-counter');
    if (counter) counter.textContent = progress < 0.34 ? 'INTRODUCTION / 01—02' : 'WHAT I BRING / 02—02';
  }
  function requestUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateScene);
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  reduceMotion.addEventListener?.('change', requestUpdate);
  mobileLayout.addEventListener?.('change', requestUpdate);
  requestUpdate();
})();
