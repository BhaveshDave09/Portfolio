
(function () {
  'use strict';

  /* ==========================================================================
     1. SOUND SYSTEM & REAL AUDIO SAMPLES
     ========================================================================== */
  const soundUrls = {
    theme: 'sounds/theme3.mp3',             // Ambient space music loop
    hover_1: 'sounds/hover2.mp3',           // for clicking 
    hover_2: 'sounds/hover4.mp3',           // Menu items & tabs hover
    hover_3: 'sounds/hover6.mp3',           // Sun hover sound
    change_page: 'sounds/change_page2.mp3', // Camera pan / page switch sound
    page_reveal: 'sounds/home_reveal1.mp3', // Enter click & new page reveal sound
    woosh: 'sounds/woosh3.mp3',             // Sun shockwave & lightbox open
    mario_coin: 'sounds/Fahh by Bhaveshh.mp3',    // Dork mode coin chime
    rocket_blast: 'sounds/rocket_blast2.mp3'// Spaceship launch explosion
  };

  const state = {
    soundEnabled: true,
    musicEnabled: true,
    effectsEnabled: true,
    isFullscreen: false,
    language: 'en',
    currentPage: 0,           // 0: Home, 1: Portfolio, 2: About, 3: Contact
    isTransitioning: false,
    menuIsVisible: false,
    topMenuVisible: false,
    homeRevealed: false,
    inSpaceTheme: false,      // Tracks whether user is currently looking at space sky
    portfolioCategory: 0,
    lightboxIndex: 0,
    portfolioActiveIndex: 0,
    portfolioPrevIndex: 0,
    portfolioIsSwitching: false,
    portfolioRevealed: false
  };

  let themeAudio = null;

  function playSound(key, volume = 0.5) {
    if (!state.soundEnabled || !state.effectsEnabled) return;
    const url = soundUrls[key];
    if (!url) return;

    try {
      const audio = new Audio(url);
      audio.volume = volume;
      audio.play().catch(() => { });
    } catch (e) { }
  }

  function startAmbientTheme() {
    if (!state.soundEnabled || !state.musicEnabled || themeAudio) return;
    try {
      themeAudio = new Audio(soundUrls.theme);
      themeAudio.volume = 0.05;
      themeAudio.loop = true;
      const playPromise = themeAudio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          // Smooth 3s volume fade-in
          let vol = 0.05;
          const fadeInterval = setInterval(() => {
            vol += 0.05;
            if (vol >= 0.4) {
              vol = 0.4;
              clearInterval(fadeInterval);
            }
            if (themeAudio) themeAudio.volume = vol;
          }, 250);
        }).catch(() => { });
      }
    } catch (e) { }
  }

  function stopAmbientTheme() {
    if (themeAudio) {
      themeAudio.pause();
      themeAudio = null;
    }
  }

  /* ==========================================================================
     2. PLANET TOOLTIP LABELS
     ========================================================================== */
  const translations = {
    en: {
      planets: {
        1: 'LinkedIn',
        2: 'GitHub',
        3: 'Email - bhaveshdave731@gmail.com',
        4: 'Phone - +91 9479944886',
        5: 'Area of Interests'
      }
    }
  };

  /* ==========================================================================
     3. PORTFOLIO GALLERY DATA
     ========================================================================== */
  const portfolioData = {
    0: {
      name: 'TOOLS',
      titles: [
        'Supabase',
        'Firebase',
        'GitHub',
        'MongoDB',
        'Flutter',
        'Android Studio',
        'FastAPI',
        'Antigravity',
        'VS Code',
        'Cursor'
      ],
      thumbs: [
        'images/gallery/tools/supabase.png',
        'images/gallery/tools/firebase.png',
        'images/gallery/tools/github.png',
        'images/gallery/tools/mongodb.png',
        'images/gallery/tools/flutter.png',
        'images/gallery/tools/android-studio.png',
        'images/gallery/tools/fastapi.png',
        'images/gallery/tools/antigravity.png',
        'images/gallery/tools/vscode.png',
        'images/gallery/tools/cursor.png'
      ],
      images: [
        'images/gallery/tools/supabase.png',
        'images/gallery/tools/firebase.png',
        'images/gallery/tools/github.png',
        'images/gallery/tools/mongodb.png',
        'images/gallery/tools/flutter.png',
        'images/gallery/tools/android-studio.png',
        'images/gallery/tools/fastapi.png',
        'images/gallery/tools/antigravity.png',
        'images/gallery/tools/vscode.png',
        'images/gallery/tools/cursor.png'
      ]
    },
    /* Commented out Certification section (uncomment with #tab-certification in index.html when needed)
    1: {
      name: 'CERTIFICATION',
      titles: [
        'freeCodeCamp — Machine Learning',
        'Scaler — DBMS',
        'JPMorgan Chase — Software Engineering',
        'Red Hat — Java EE',
        'Infosys - Basics of Python',
        'Infosys - Java for Beginners',
        ''
      ],
      thumbs: [
        'images/gallery/certifications/freecodecamp-machine-learning.png',
        'images/gallery/certifications/scaler-dbms.png',
        'images/gallery/certifications/jpmorgan-software-engineering.png',
        'images/gallery/certifications/redhat-java-ee.png',
        'images/gallery/certifications/Python Certificate.png',
        'images/gallery/certifications/Java Certificate.png'
      ],
      images: [
        'images/gallery/certifications/freecodecamp-machine-learning.png',
        'images/gallery/certifications/scaler-dbms.png',
        'images/gallery/certifications/jpmorgan-software-engineering.png',
        'images/gallery/certifications/redhat-java-ee.png',
        '',
        ''
      ]
    },
    */
    2: {
      name: 'LANGUAGES',
      titles: ['HTML', 'CSS', 'JS', 'C++', 'Python'],
      thumbs: [
        'images/gallery/languages/html5.png',
        'images/gallery/languages/css3.png',
        'images/gallery/languages/javascript.png',
        'images/gallery/languages/cpp.png',
        'images/gallery/languages/python.png'
      ],
      images: [
        'images/gallery/languages/html5.png',
        'images/gallery/languages/css3.png',
        'images/gallery/languages/javascript.png',
        'images/gallery/languages/cpp.png',
        'images/gallery/languages/python.png'
      ]
    },
    3: {
      name: 'PROJECTS',
      titles: [
        'Birthday website',
        'Atmosphere',
        'Portfolio Site',
        'Zoro'
      ],
      thumbs: [
        'images/gallery/certifications/TeddyBear.jpg',
        'images/gallery/certifications/Atmosphere.png',
        'images/gallery/certifications/Saturn Favicon.png',
        'images/gallery/certifications/Zoro.png'
      ],
      images: [
        'images/gallery/certifications/TeddyBear.jpg',
        'images/gallery/certifications/Atmosphere.png',
        'images/gallery/certifications/Saturn Favicon.png',
        'images/gallery/certifications/Zoro.png'
      ]
    },
    /* Commented out Dev section (uncomment with #tab-Dev in index.html when needed)
    4: {
      name: 'DEV',
      titles: [
        'Flutter',
        'Android Studio',
        'VS Code',
        'Antigravity'
      ],
      thumbs: [
        'images/gallery/tools/flutter.png',
        'images/gallery/tools/android-studio.png',
        'images/gallery/tools/vscode.png',
        'images/gallery/tools/antigravity.png'
      ],
      images: [
        'images/gallery/tools/flutter.png',
        'images/gallery/tools/android-studio.png',
        'images/gallery/tools/vscode.png',
        'images/gallery/tools/antigravity.png'
      ]
    },
    */
    5: {
      name: 'WEBSITE',
      titles: [
        'Birthday website',
        'Atmosphere',
        'Portfolio Site'
      ],
      thumbs: [
        'images/gallery/certifications/TeddyBear.jpg',
        'images/gallery/certifications/Atmosphere.png',
        'images/gallery/certifications/Saturn Favicon.png'
      ],
      images: [
        'images/gallery/certifications/TeddyBear.jpg',
        'images/gallery/certifications/Atmosphere.png',
        'images/gallery/certifications/Saturn Favicon.png'
      ]
    }
  };

  /* ==========================================================================
     4. PROCEDURAL SPARKLES (BOX-SHADOW TECHNIQUE)
     ========================================================================== */
  function generateSparkles(containerId, count = 15, color = '#50ccff') {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const hexToRgb = (hex, opacity) => {
      let c = hex.replace('#', '');
      if (c.length === 3) c = c.split('').map(x => x + x).join('');
      const r = parseInt(c.substring(0, 2), 16);
      const g = parseInt(c.substring(2, 4), 16);
      const b = parseInt(c.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    };

    const styleEl = document.createElement('style');
    let keyframeRules = '';

    for (let i = 0; i < count; i++) {
      const size = Math.floor(Math.random() * 4) + 2;
      const duration = (Math.random() * 5 + 6).toFixed(1);
      const delay = (Math.random() * 3).toFixed(1);
      const fromShadows = [];
      const toShadows = [];

      for (let dot = 0; dot < 6; dot++) {
        const opacity = (Math.floor(Math.random() * 6) + 4) / 10;
        const colorStart = hexToRgb(color, opacity);
        const colorEnd = hexToRgb(color, 0);
        const destX = Math.floor(Math.random() * 260) - 130;
        const destY = Math.floor(Math.random() * 260) - 130;

        fromShadows.push(`0px 0px ${colorStart}`);
        toShadows.push(`${destX}px ${destY}px ${colorEnd}`);
      }

      const animName = `sparkle_${containerId.replace(/-/g, '_')}_${i}`;
      keyframeRules += `
        @keyframes ${animName} {
          0% { box-shadow: ${fromShadows.join(', ')}; }
          100% { box-shadow: ${toShadows.join(', ')}; }
        }
      `;

      const dot = document.createElement('div');
      dot.className = 'sparkle-dot';
      dot.style.position = 'absolute';
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.borderRadius = '100%';
      dot.style.animation = `${animName} ${duration}s infinite linear ${delay}s`;
      container.appendChild(dot);
    }

    styleEl.textContent = keyframeRules;
    document.head.appendChild(styleEl);
  }

  /* ==========================================================================
     5. PROCEDURAL STARFIELD GENERATOR
     ========================================================================== */
  function generateStarfield() {
    const l1 = document.getElementById('stars-layer-1');
    const l2 = document.getElementById('stars-layer-2');
    const l3 = document.getElementById('stars-layer-3');
    const w = window.innerWidth || 1920;
    const h = window.innerHeight || 1080;

    const makeShadows = (count, colors) => {
      const s = [];
      for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * w);
        const y = Math.floor(Math.random() * h);
        const c = colors[Math.floor(Math.random() * colors.length)];
        s.push(`${x}px ${y}px ${c}`);
      }
      return s.join(', ');
    };

    if (l1) l1.style.boxShadow = makeShadows(180, ['#fff', '#989898', '#876d6d', '#d9d9b4']);
    if (l2) l2.style.boxShadow = makeShadows(60, ['#fff', '#38bdf8', '#ffedd5']);
    if (l3) l3.style.boxShadow = makeShadows(20, ['#fff', '#00f0ff']);
  }

  function generateSpaceStars() {
    const sDimmed = document.getElementById('space-stars-dimmed');
    const sSmall = document.getElementById('space-stars-small');
    const sMed = document.getElementById('space-stars-medium');
    const sBig = document.getElementById('space-stars-big');

    const fieldSize = Math.max(window.innerWidth || 1920, 1920) * 2;
    const makeShadows = (count, colors) => {
      const s = [];
      for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * fieldSize);
        const y = Math.floor(Math.random() * fieldSize);
        const c = colors[Math.floor(Math.random() * colors.length)];
        s.push(`${x}px ${y}px ${c}`);
      }
      return s.join(', ');
    };

    if (sDimmed) sDimmed.style.boxShadow = makeShadows(Math.floor(fieldSize * 0.25), ['#616161']);
    if (sSmall) sSmall.style.boxShadow = makeShadows(Math.floor(fieldSize * 0.04), ['#fff', '#989898', '#876d6d', '#d9d9b4']);
    if (sMed) sMed.style.boxShadow = makeShadows(Math.floor(fieldSize * 0.02), ['#fff', '#989898', '#876d6d', '#d9d9b4']);
    if (sBig) sBig.style.boxShadow = makeShadows(Math.floor(fieldSize * 0.02), ['#fff', '#989898', '#876d6d', '#d9d9b4']);
  }

  /* ==========================================================================
     6. THE EXACT CAMERA PAN & PAGE NAVIGATION ENGINE
     ========================================================================== */
  const pageThemeMap = {
    0: 'theme-home',
    1: 'theme-portfolio',
    2: 'theme-about',
    3: 'theme-contact'
  };

  const pageNames = ['home', 'portfolio', 'about', 'contact'];

  /* ==========================================================================
     6B. NAVIGATION HELPERS
     ========================================================================== */
  function closeTopMenu() {
    state.topMenuVisible = false;
    const topHamburger = document.getElementById('top-hamburger');
    const topMenuItems = document.getElementById('top-menu-items');
    if (topHamburger) {
      topHamburger.classList.remove('opened');
      topHamburger.classList.add('closed');
    }
    if (topMenuItems) topMenuItems.classList.remove('show');
  }

  function changePage(pageIndex) {
    if (state.isTransitioning) return;

    // When clicking HOME while already on Home:
    if (pageIndex === 0 && state.currentPage === 0) {
      closeTopMenu();
      if (window.toggleHomeMenu) window.toggleHomeMenu(true);
      return;
    }

    if (state.currentPage === pageIndex) return;
    state.isTransitioning = true;
    closeTopMenu();

    playSound('change_page', 0.35);

    const appWrap = document.getElementById('app-wrap');
    if (!appWrap) return;

    state.inSpaceTheme = false;
    appWrap.classList.remove('in-space', 'pan-to-ground', 'pan-to-sky');

    // 1. Tilt camera into the sky
    appWrap.style.transform = '';
    appWrap.classList.remove('look-to-ground');
    appWrap.classList.add('look-to-sky');

    // 2. Midpoint switch in the sky
    setTimeout(() => {
      // Switch Page Views
      document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
      const targetView = document.getElementById(`page-${pageNames[pageIndex]}`);
      if (targetView) targetView.classList.add('active');

      // Switch Theme Atmospheric Palette
      appWrap.classList.remove('theme-home', 'theme-portfolio', 'theme-about', 'theme-contact');
      appWrap.classList.add(pageThemeMap[pageIndex]);
      document.body.className = pageThemeMap[pageIndex];

      // Rotate and Scale Deep Space Celestial Sky for page scene
      const rotator = document.getElementById('scene-rotator-wrap');
      const scaler = document.getElementById('scene-scale-wrap');
      if (rotator) rotator.className = `scene-rotator-wrap scene_${pageIndex}`;
      if (scaler) scaler.className = `scene-scale-wrap scene_${pageIndex}`;

      state.currentPage = pageIndex;

      // Update Top Menu item active states
      document.querySelectorAll('.top-menu-items .menu-item').forEach(item => {
        const pNum = parseInt(item.dataset.page, 10);
        item.classList.toggle('active', pNum === pageIndex);
      });

      const topHud = document.getElementById('top-right-hud');
      if (topHud) {
        topHud.style.opacity = '1';
        topHud.style.pointerEvents = 'auto';
        topHud.classList.add('visible');
      }

      // 3. Tilt camera back down to ground
      appWrap.classList.remove('look-to-sky');
      appWrap.classList.add('look-to-ground');
      playSound('page_reveal', 0.4);

      if (pageIndex === 0) {
        setTimeout(() => {
          if (window.toggleHomeMenu) window.toggleHomeMenu(true);
        }, 500);
      }

      if (pageIndex === 1) renderPortfolio(state.portfolioCategory);

      // 4. End transition after downward pan (1500ms)
      setTimeout(() => {
        appWrap.classList.remove('look-to-ground');
        appWrap.style.transform = '';
        state.isTransitioning = false;
      }, 1500);
    }, 750);
  }

  /* ==========================================================================
     7. INTRO SCREEN (ENTER GATE)
     ========================================================================== */
  function initIntroGate() {
    const introScreen = document.getElementById('intro-screen');
    const btnEnter = document.getElementById('btn-enter');
    const cbMusic = document.getElementById('cb-music');
    const cbEffects = document.getElementById('cb-effects');
    const cbFullscreen = document.getElementById('cb-fullscreen');
    const soundBars = document.getElementById('sound-bars');

    generateSparkles('intro-sparkles', 15, '#50ccff');

    if (btnEnter) {
      btnEnter.addEventListener('mouseenter', () => playSound('hover_1', 0.6));

      btnEnter.addEventListener('click', () => {
        if (!introScreen || introScreen.classList.contains('hide')) return;

        // 1. Fade out Intro Screen
        introScreen.classList.add('hide');

        // 2. Animate directly into the Portfolio, About, Contact section page
        setTimeout(() => {
          introScreen.style.display = 'none';
          state.homeRevealed = true;
          state.inSpaceTheme = false;

          const appWrap = document.getElementById('app-wrap');
          if (appWrap) {
            appWrap.style.transform = '';
            appWrap.classList.remove('unrevealed', 'in-space');
            appWrap.classList.add('reveal');
          }

          document.body.className = 'theme-home';

          // Top-Right HUD: fully visible and interactive on landing
          const topHud = document.getElementById('top-right-hud');
          if (topHud) {
            topHud.style.opacity = '1';
            topHud.style.pointerEvents = 'auto';
            topHud.classList.add('visible');
          }

          const footer = document.getElementById('footer');
          if (footer) footer.classList.add('visible');

          // Highlight Home item initially
          document.querySelectorAll('.top-menu-items .menu-item').forEach(item => {
            const pNum = parseInt(item.dataset.page, 10);
            item.classList.toggle('active', pNum === 0);
          });

          // Ambient theme music with 3s fade-in
          if (state.musicEnabled) startAmbientTheme();

          // Reveal audio chime
          playSound('page_reveal', 0.45);

          // Animate out the 3 section buttons: PORTFOLIO, ABOUT, CONTACT
          setTimeout(() => {
            if (window.toggleHomeMenu) window.toggleHomeMenu(true);
          }, 1300);

          // Settle camera at ground level when animation finishes
          setTimeout(() => {
            if (appWrap) {
              appWrap.classList.remove('reveal');
              appWrap.style.transform = 'translateY(0%)';
            }
          }, 3000);
        }, 500);
      });
    }

    // Checkbox toggles
    function setupCheckbox(el, key, onChange) {
      if (!el) return;
      el.addEventListener('mouseenter', () => playSound('hover_2', 0.5));
      el.addEventListener('click', () => {
        state[key] = !state[key];
        el.classList.toggle('is-check', state[key]);
        el.classList.toggle('not-checked', !state[key]);
        const check = el.querySelector('.cb-check');
        if (check) check.classList.toggle('checked', state[key]);
        onChange && onChange(state[key]);
      });
    }

    setupCheckbox(cbMusic, 'musicEnabled', isMusic => {
      if (soundBars) soundBars.classList.toggle('muted-music', !isMusic);
      isMusic && state.homeRevealed ? startAmbientTheme() : stopAmbientTheme();
      syncFooterSounds();
    });

    setupCheckbox(cbEffects, 'effectsEnabled', isEff => {
      if (soundBars) soundBars.classList.toggle('muted-effects', !isEff);
      syncFooterSounds();
    });

    setupCheckbox(cbFullscreen, 'isFullscreen', isFs => {
      if (isFs) {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { });
      } else {
        if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => { });
      }
    });
  }

  /* ==========================================================================
     8. HOME COSMIC MACHINE CONTROLLER
     ========================================================================== */
  function initHomeMachine() {
    const homeMenu = document.getElementById('home-menu');
    const homeHamburger = document.getElementById('home-hamburger');
    const centerMenuBtn = homeHamburger ? homeHamburger.querySelector('.menu-button') : null;

    const btnPf = document.getElementById('menu-item-portfolio');
    const btnAb = document.getElementById('menu-item-about');
    const btnCt = document.getElementById('menu-item-contact');

    // Home Menu Sparkles (Authentic Mario Colors)
    generateSparkles('sparkles-menu-1', 10, '#fa08ff'); // Magenta
    generateSparkles('sparkles-menu-2', 10, '#00cefa'); // Cyan
    generateSparkles('sparkles-menu-3', 10, '#4cfa00'); // Green

    function toggleHomeMenu(isOpen) {
      state.menuIsVisible = typeof isOpen === 'boolean' ? isOpen : !state.menuIsVisible;
      if (homeMenu) {
        if (state.menuIsVisible) {
          homeMenu.classList.remove('hide');
          homeMenu.classList.add('show');
        } else {
          homeMenu.classList.remove('show');
          homeMenu.classList.add('hide');
          setTimeout(() => {
            if (!state.menuIsVisible && homeMenu) {
              homeMenu.classList.remove('hide');
            }
          }, 500);
        }
      }
      if (homeHamburger) {
        homeHamburger.classList.toggle('opened', state.menuIsVisible);
        homeHamburger.classList.toggle('closed', !state.menuIsVisible);
      }
      if (centerMenuBtn) {
        centerMenuBtn.classList.toggle('opened', state.menuIsVisible);
        centerMenuBtn.classList.toggle('closed', !state.menuIsVisible);
      }
    }
    window.toggleHomeMenu = toggleHomeMenu;

    // Center Hamburger toggle
    if (homeHamburger) {
      homeHamburger.addEventListener('mouseenter', () => playSound('hover_1', 0.5));
      homeHamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleHomeMenu();
      });
    }

    // Slide-out Menu Item Navigation
    function setupMenuItem(btn, targetPage) {
      if (!btn) return;
      btn.addEventListener('mouseenter', () => playSound('hover_2', 0.5));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        changePage(targetPage);
        toggleHomeMenu(false);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          changePage(targetPage);
          toggleHomeMenu(false);
        }
      });
    }

    setupMenuItem(btnPf, 1); // Portfolio
    setupMenuItem(btnAb, 2); // About
    setupMenuItem(btnCt, 3); // Contact
  }

  /* ==========================================================================
     9. TOP-RIGHT HUD & HAMBURGER
     ========================================================================== */
  function initTopRightHUD() {
    const topHamburger = document.getElementById('top-hamburger');
    const topMenuItems = document.getElementById('top-menu-items');
    const items = document.querySelectorAll('.top-menu-items .menu-item');

    if (topHamburger) {
      topHamburger.addEventListener('mouseenter', () => playSound('hover_1', 0.5));
      topHamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        state.topMenuVisible = !state.topMenuVisible;
        topHamburger.classList.toggle('opened', state.topMenuVisible);
        topHamburger.classList.toggle('closed', !state.topMenuVisible);
        if (topMenuItems) topMenuItems.classList.toggle('show', state.topMenuVisible);
      });
    }

    items.forEach(item => {
      item.addEventListener('mouseenter', () => playSound('hover_2', 0.5));
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const pageIdx = parseInt(item.dataset.page, 10);
        changePage(pageIdx);
        closeTopMenu();
      });
    });

    // Close when clicking outside of the top HUD
    document.addEventListener('click', (e) => {
      if (!state.topMenuVisible) return;
      const topHud = document.getElementById('top-right-hud');
      if (topHud && !topHud.contains(e.target)) {
        closeTopMenu();
      }
    });
  }

  /* ==========================================================================
     10. ABOUT PAGE: DEVELOPER PORTRAIT, DORK MODE & CHIME
     ========================================================================== */
  function initAboutPage() {
    const imageWrap = document.getElementById('about-image-wrap');
    const imagesContainer = document.getElementById('about-images');

    generateSparkles('about-sparkles', 20, '#50ccff');

    if (imagesContainer) {
      imagesContainer.addEventListener('mouseenter', () => {
        playSound('mario_coin', 0.4); // Mario Coin Chime
        imagesContainer.classList.add('dork-active');
        if (imageWrap) imageWrap.classList.add('rotate');
      });

      imagesContainer.addEventListener('mouseleave', () => {
        imagesContainer.classList.remove('dork-active');
        if (imageWrap) imageWrap.classList.remove('rotate');
      });
    }
  }

  /* ==========================================================================
     11. PORTFOLIO PAGE: ORBITAL CIRCULAR GALLERY & LIGHTBOX
     ========================================================================== */
  function getGalleryDimensions() {
    const height = window.innerHeight;
    let wrapHeight = (height / 100) * 70;
    let addMaxSize = false;

    if (wrapHeight > 700) {
      wrapHeight = 700;
      addMaxSize = true;
    }

    const previewImageSize = Math.round(wrapHeight / 2);
    const imageSize = 60;
    const translateOffset = Math.round(wrapHeight / 2 - imageSize / 2);
    return { wrapHeight, addMaxSize, previewImageSize, imageSize, translateOffset };
  }

  function updateGalleryLayout() {
    const { addMaxSize, previewImageSize, translateOffset } = getGalleryDimensions();
    const allThumbsRing = document.getElementById('all-thumbs-ring');
    if (allThumbsRing) {
      allThumbsRing.classList.toggle('max-size', addMaxSize);
    }

    const previewWrap = document.getElementById('preview-wrap');
    if (previewWrap) {
      previewWrap.style.width = `${previewImageSize}px`;
      previewWrap.style.height = `${previewImageSize}px`;
    }

    const orbitWrap = document.getElementById('thumbs-orbit-wrap');
    if (orbitWrap) {
      const thumbs = orbitWrap.querySelectorAll('.thumb-wrap');
      const total = thumbs.length;
      thumbs.forEach((tw, i) => {
        const rotateAngle = (360 / total) * i;
        if (state.portfolioRevealed && !state.portfolioIsSwitching) {
          tw.style.transform = `rotate(${rotateAngle}deg) translate(0, -${translateOffset}px) rotate(-${rotateAngle}deg)`;
          tw.style.opacity = '1';
        } else {
          tw.style.transform = 'rotate(0deg) translate(0, 0) rotate(0deg)';
          tw.style.opacity = '0';
        }
      });
    }
  }

  function setPortfolioActiveThumb(idx) {
    const cat = portfolioData[state.portfolioCategory] || portfolioData[0];
    if (!cat.thumbs || !cat.thumbs[idx]) {
      return;
    }
    if (state.portfolioActiveIndex === idx && document.getElementById('preview-current-img')?.getAttribute('src')) {
      return;
    }
    state.portfolioPrevIndex = state.portfolioActiveIndex;
    state.portfolioActiveIndex = idx;

    playSound('hover_3', 0.4);

    const prevSrc = cat.thumbs[state.portfolioPrevIndex] || '';
    const currSrc = cat.thumbs[state.portfolioActiveIndex] || '';

    const prevImg = document.getElementById('preview-prev-img');
    const currImg = document.getElementById('preview-current-img');

    if (prevImg) prevImg.src = prevSrc ? encodeURI(prevSrc) : '';
    if (currImg) {
      currImg.classList.remove('current-image');
      void currImg.offsetWidth;
      currImg.src = currSrc ? encodeURI(currSrc) : '';
      currImg.removeAttribute('title');
      currImg.alt = '';
      currImg.classList.add('current-image');
    }

    const orbitWrap = document.getElementById('thumbs-orbit-wrap');
    if (orbitWrap) {
      const thumbs = orbitWrap.querySelectorAll('.thumb-wrap');
      thumbs.forEach((tw, i) => {
        const imgWrap = tw.querySelector('.thumb-image-wrap');
        if (imgWrap) imgWrap.classList.toggle('active', i === idx && !!cat.thumbs[i]);
        let ring = tw.querySelector('.thumb-ring');
        if (i === idx && !!cat.thumbs[i]) {
          if (!ring) {
            ring = document.createElement('div');
            ring.className = 'thumb-ring';
            tw.appendChild(ring);
          }
        } else {
          if (ring) ring.remove();
        }
      });
    }

    const container = document.getElementById('gallery-container');
    if (container && (state.portfolioCategory === 2 || state.portfolioCategory === 0 || state.portfolioCategory === 3 || state.portfolioCategory === 4 || state.portfolioCategory === 5)) {
      container.setAttribute('data-lang-active', idx);
    }
  }

  function switchPortfolioCategory(catIdx) {
    if (catIdx === state.portfolioCategory || state.portfolioIsSwitching) return;

    state.portfolioIsSwitching = true;
    const container = document.getElementById('gallery-container');
    const resumeContainer = document.getElementById('resume-view-container');
    const wasResume = state.portfolioCategory === 6;
    const toResume = catIdx === 6;

    if (container) container.classList.add('disable-events');

    if (wasResume) {
      if (resumeContainer) {
        resumeContainer.classList.remove('active');
        resumeContainer.setAttribute('aria-hidden', 'true');
      }

      setTimeout(() => {
        state.portfolioActiveIndex = 0;
        state.portfolioPrevIndex = 0;
        renderPortfolio(catIdx);

        const previewImgWrap = document.getElementById('preview-image-wrap');
        if (previewImgWrap) {
          previewImgWrap.classList.remove('shrink');
          previewImgWrap.classList.add('unshrink');
        }

        setTimeout(() => {
          state.portfolioIsSwitching = false;
          if (container) container.classList.remove('disable-events');
          updateGalleryLayout();
        }, 500);
      }, 350);
      return;
    }

    const previewImgWrap = document.getElementById('preview-image-wrap');
    if (previewImgWrap) {
      previewImgWrap.classList.remove('unshrink');
      previewImgWrap.classList.add('shrink');
    }

    const orbitWrap = document.getElementById('thumbs-orbit-wrap');
    if (orbitWrap) {
      const thumbs = orbitWrap.querySelectorAll('.thumb-wrap');
      thumbs.forEach(tw => {
        tw.style.transform = 'rotate(0deg) translate(0, 0) rotate(0deg)';
        tw.style.opacity = '0';
      });
    }

    setTimeout(() => {
      state.portfolioActiveIndex = 0;
      state.portfolioPrevIndex = 0;
      renderPortfolio(catIdx);

      if (!toResume && previewImgWrap) {
        previewImgWrap.classList.remove('shrink');
        previewImgWrap.classList.add('unshrink');
      }

      setTimeout(() => {
        state.portfolioIsSwitching = false;
        if (container) container.classList.remove('disable-events');
        if (!toResume) updateGalleryLayout();
      }, toResume ? 350 : 500);
    }, 600);
  }

  function renderPortfolio(catIdx) {
    state.portfolioCategory = catIdx;
    const container = document.getElementById('gallery-container');
    const resumeContainer = document.getElementById('resume-view-container');

    if (catIdx === 6) {
      if (container) container.style.display = 'none';
      if (resumeContainer) {
        resumeContainer.classList.add('active');
        resumeContainer.setAttribute('aria-hidden', 'false');
        resumeContainer.scrollTop = 0;
      }
      return;
    }

    if (resumeContainer) {
      resumeContainer.classList.remove('active');
      resumeContainer.setAttribute('aria-hidden', 'true');
    }
    if (!container) return;
    container.style.display = '';

    container.classList.toggle('category-languages', catIdx === 2);
    container.classList.toggle('category-tools', catIdx === 0);
    container.classList.toggle('category-projects', catIdx === 3);
    container.classList.toggle('category-dev', catIdx === 4);
    container.classList.toggle('category-website', catIdx === 5);
    if (catIdx === 2 || catIdx === 0 || catIdx === 3 || catIdx === 4 || catIdx === 5) {
      container.setAttribute('data-lang-active', state.portfolioActiveIndex || 0);
    } else {
      container.removeAttribute('data-lang-active');
    }

    const cat = portfolioData[catIdx] || portfolioData[0];
    if (state.portfolioActiveIndex >= cat.thumbs.length || !cat.thumbs[state.portfolioActiveIndex]) {
      state.portfolioActiveIndex = 0;
      state.portfolioPrevIndex = 0;
    }

    const prevImg = document.getElementById('preview-prev-img');
    const currImg = document.getElementById('preview-current-img');
    const activeThumbSrc = cat.thumbs[state.portfolioActiveIndex || 0] || '';
    const prevThumbSrc = cat.thumbs[state.portfolioPrevIndex || 0] || '';

    if (prevImg) prevImg.src = prevThumbSrc ? encodeURI(prevThumbSrc) : '';
    if (currImg) {
      currImg.classList.remove('current-image');
      void currImg.offsetWidth;
      currImg.src = activeThumbSrc ? encodeURI(activeThumbSrc) : '';
      currImg.removeAttribute('title');
      currImg.alt = '';
      currImg.classList.add('current-image');
    }

    const orbitWrap = document.getElementById('thumbs-orbit-wrap');
    if (!orbitWrap) return;
    orbitWrap.innerHTML = '';

    cat.thumbs.forEach((thumbSrc, idx) => {
      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'thumb-wrap';
      if (catIdx === 2 || catIdx === 0 || catIdx === 3 || catIdx === 4 || catIdx === 5) {
        thumbWrap.setAttribute('data-lang-idx', idx);
      }
      thumbWrap.style.width = '60px';
      thumbWrap.style.height = '60px';
      thumbWrap.style.margin = '-30px 0 0 -30px';
      thumbWrap.style.opacity = '0';
      thumbWrap.style.transform = 'rotate(0deg) translate(0, 0) rotate(0deg)';

      const imgWrap = document.createElement('div');
      imgWrap.className = `thumb-image-wrap ${idx === state.portfolioActiveIndex && thumbSrc ? 'active' : ''}`;

      if (thumbSrc) {
        imgWrap.innerHTML = `<img src="${encodeURI(thumbSrc)}" alt="" />`;
      } else {
        imgWrap.innerHTML = '<span class="ongoing-label">Ongoing</span>';
        imgWrap.classList.add('ongoing-thumb');
        thumbWrap.classList.add('ongoing-slot');
      }

      thumbWrap.appendChild(imgWrap);

      if (thumbSrc && cat.titles && cat.titles[idx] && cat.titles[idx] !== 'Ongoing') {
        const tooltip = document.createElement('div');
        tooltip.className = 'orbit-thumb-tooltip';
        tooltip.textContent = cat.titles[idx];
        thumbWrap.appendChild(tooltip);
      }

      if (idx === state.portfolioActiveIndex && thumbSrc) {
        const ring = document.createElement('div');
        ring.className = 'thumb-ring';
        thumbWrap.appendChild(ring);
      }

      if (thumbSrc) {
        thumbWrap.addEventListener('mouseenter', () => setPortfolioActiveThumb(idx));
        thumbWrap.addEventListener('click', () => {
          playSound('woosh', 0.4);
          openLightbox(idx);
        });
        thumbWrap.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            playSound('woosh', 0.4);
            openLightbox(idx);
          }
        });
      }

      orbitWrap.appendChild(thumbWrap);
    });

    updateGalleryLayout();

    if (!state.portfolioRevealed) {
      setTimeout(() => {
        state.portfolioRevealed = true;
        updateGalleryLayout();
      }, 200);
    }
  }

  function openLightbox(index) {
    const cat = portfolioData[state.portfolioCategory] || portfolioData[0];
    if (!cat.thumbs || !cat.thumbs[index]) return;

    playSound('woosh', 0.4);
    state.lightboxIndex = index;
    const lightbox = document.getElementById('gallery-lightbox');
    const img = document.getElementById('lightbox-img');
    const thumbsInner = document.getElementById('lightbox-thumbs-inner');

    const fullImgSrc = (cat.images && cat.images[index]) ? cat.images[index] : cat.thumbs[index];

    if (img && fullImgSrc) {
      img.src = encodeURI(fullImgSrc);
      img.removeAttribute('title');
      img.alt = '';
    }

    if (thumbsInner) {
      thumbsInner.innerHTML = '';
      cat.thumbs.forEach((t, i) => {
        if (!t) return;
        const item = document.createElement('div');
        item.className = `t-item ${i === index ? 'selected' : ''}`;
        const isIconCat = state.portfolioCategory === 2 || state.portfolioCategory === 0 || state.portfolioCategory === 3 || state.portfolioCategory === 4 || state.portfolioCategory === 5;
        if (isIconCat) {
          item.setAttribute('data-lang-idx', i);
        }
        item.innerHTML = `<img src="${encodeURI(t)}" alt="" />`;
        item.addEventListener('click', () => {
          state.lightboxIndex = i;
          const targetFull = (cat.images && cat.images[i]) ? cat.images[i] : t;
          if (img && targetFull) {
            img.src = encodeURI(targetFull);
            img.removeAttribute('title');
            img.alt = '';
          }
          document.querySelectorAll('.t-item').forEach((el, elI) => el.classList.toggle('selected', elI === i));
          if (isIconCat && lightbox) {
            lightbox.setAttribute('data-lang-active', i);
          }
          playSound('hover_2', 0.4);
        });
        thumbsInner.appendChild(item);
      });
    }

    if (lightbox) {
      lightbox.classList.add('active');
      const isLang = state.portfolioCategory === 2;
      const isTools = state.portfolioCategory === 0;
      const isProjects = state.portfolioCategory === 3;
      const isDev = state.portfolioCategory === 4;
      const isWebsite = state.portfolioCategory === 5;
      const isIconCat = isLang || isTools || isProjects || isDev || isWebsite;
      lightbox.classList.toggle('lightbox-languages', isLang);
      lightbox.classList.toggle('lightbox-tools', isTools);
      lightbox.classList.toggle('lightbox-projects', isProjects);
      lightbox.classList.toggle('lightbox-dev', isDev);
      lightbox.classList.toggle('lightbox-website', isWebsite);
      if (isIconCat) {
        lightbox.setAttribute('data-lang-active', index);
      } else {
        lightbox.removeAttribute('data-lang-active');
      }
    }
  }

  function closeLightbox() {
    playSound('hover_1', 0.5);
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) {
      lightbox.classList.remove('active');
      lightbox.classList.remove('lightbox-languages');
      lightbox.classList.remove('lightbox-tools');
      lightbox.classList.remove('lightbox-projects');
      lightbox.classList.remove('lightbox-dev');
      lightbox.classList.remove('lightbox-website');
      lightbox.removeAttribute('data-lang-active');
    }
  }

  function nextLightbox() {
    playSound('hover_2', 0.4);
    const cat = portfolioData[state.portfolioCategory] || portfolioData[0];
    const validCount = cat.thumbs.filter(Boolean).length;
    if (validCount === 0) return;
    do {
      state.lightboxIndex = (state.lightboxIndex + 1) % cat.thumbs.length;
    } while (!cat.thumbs[state.lightboxIndex]);
    openLightbox(state.lightboxIndex);
  }

  function prevLightbox() {
    playSound('hover_2', 0.4);
    const cat = portfolioData[state.portfolioCategory] || portfolioData[0];
    const validCount = cat.thumbs.filter(Boolean).length;
    if (validCount === 0) return;
    do {
      state.lightboxIndex = (state.lightboxIndex - 1 + cat.thumbs.length) % cat.thumbs.length;
    } while (!cat.thumbs[state.lightboxIndex]);
    openLightbox(state.lightboxIndex);
  }

  function initPortfolioPage() {
    const tabs = document.querySelectorAll('.pf-tab');
    tabs.forEach(tab => {
      tab.addEventListener('mouseenter', () => playSound('hover_2', 0.4));
      tab.addEventListener('click', () => {
        if (state.portfolioIsSwitching) return;
        const catIdx = parseInt(tab.dataset.category, 10);
        if (catIdx === state.portfolioCategory) return;
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        if (catIdx === 6) playSound('woosh', 0.35);
        switchPortfolioCategory(catIdx);
      });
    });

    const downloadBtn = document.getElementById('resume-download-btn');
    if (downloadBtn) {
      downloadBtn.addEventListener('mouseenter', () => playSound('hover_2', 0.4));
      downloadBtn.addEventListener('click', () => {
        playSound('woosh', 0.35);
      });
    }

    const previewWrap = document.getElementById('preview-wrap');
    if (previewWrap) {
      previewWrap.addEventListener('mouseenter', () => playSound('hover_3', 0.4));
      previewWrap.addEventListener('click', () => {
        const cat = portfolioData[state.portfolioCategory] || portfolioData[0];
        if (cat.thumbs && cat.thumbs[state.portfolioActiveIndex]) {
          playSound('woosh', 0.4);
          openLightbox(state.portfolioActiveIndex);
        }
      });
    }

    window.addEventListener('resize', updateGalleryLayout);

    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', prevLightbox);
    if (nextBtn) nextBtn.addEventListener('click', nextLightbox);

    window.addEventListener('keydown', (e) => {
      const lb = document.getElementById('gallery-lightbox');
      if (!lb || !lb.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    });

    renderPortfolio(0);
  }

  /* ==========================================================================
     12. CONTACT PAGE: CELESTIAL PLANETARY SOLAR SYSTEM
     ========================================================================== */
  function initContactPage() {
    const sun = document.getElementById('contact-sun');
    const shockwave = document.getElementById('contact-shockwave');
    const tooltip = document.getElementById('contact-tooltip');
    const tooltipText = document.getElementById('contact-tooltip-text');

    generateSparkles('contact-sparkles', 25, '#ffff10');

    // Central Sun Click: Triggers Coronal Shockwave
    if (sun && shockwave) {
      sun.addEventListener('mouseenter', () => playSound('hover_3', 0.5));
      sun.addEventListener('click', () => {
        playSound('woosh', 0.5);
        shockwave.classList.remove('animate');
        void shockwave.offsetWidth;
        shockwave.classList.add('animate');
      });
    }

    // Planets and Orbit Legends Interaction
    const planets = document.querySelectorAll('.planet');
    const legends = document.querySelectorAll('.orbit-legend');

    function highlightPlanet(planetId, e) {
      playSound('hover_1', 0.5);
      const planetEl = document.querySelector(`.planet[data-planet-id="${planetId}"]`);
      if (planetEl) planetEl.classList.add('hovered');

      // Pause Orbit Spin
      const orbitSpin = planetEl ? planetEl.closest('.orbit-spin') : null;
      if (orbitSpin) orbitSpin.classList.add('paused');

      // Show Tooltip
      if (tooltip && tooltipText) {
        const t = translations[state.language].planets[planetId] || '';
        tooltipText.textContent = t;

        if (planetEl) {
          const rect = planetEl.getBoundingClientRect();
          tooltip.style.top = `${Math.ceil(rect.top - 15)}px`;
          tooltip.style.left = `${Math.ceil(rect.left + rect.width / 2)}px`;
        }
        tooltip.classList.add('show');
      }
    }

    function unhighlightPlanet(planetId) {
      const planetEl = document.querySelector(`.planet[data-planet-id="${planetId}"]`);
      if (planetEl) planetEl.classList.remove('hovered');

      const orbitSpin = planetEl ? planetEl.closest('.orbit-spin') : null;
      if (orbitSpin) orbitSpin.classList.remove('paused');

      if (tooltip) tooltip.classList.remove('show');
    }

    planets.forEach(p => {
      const pid = p.dataset.planetId;
      p.addEventListener('mouseenter', (e) => highlightPlanet(pid, e));
      p.addEventListener('mouseleave', () => unhighlightPlanet(pid));
      p.addEventListener('click', () => openPlanetLink(pid));
    });

    legends.forEach(l => {
      const pid = l.dataset.planet;
      l.addEventListener('mouseenter', (e) => highlightPlanet(pid, e));
      l.addEventListener('mouseleave', () => unhighlightPlanet(pid));
      l.addEventListener('click', () => openPlanetLink(pid));
    });

    function openPlanetLink(pid) {
      playSound('woosh', 0.4);
      switch (pid) {
        case '1': window.open('https://www.linkedin.com/in/bhaveshdave/', '_blank'); break;
        case '2': window.open('https://github.com/BhaveshDave09', '_blank'); break;
        case '3': window.location.href = 'mailto:bhaveshdave731@gmail.com'; break;
        case '4': window.location.href = 'tel:+919479944886'; break;
        case '5': changePage(1); break;
      }
    }
  }

  /* ==========================================================================
     13. FOOTER HUD: FULLSCREEN, SOUNDS & LOCALIZATION
     ========================================================================== */
  function syncFooterSounds() {
    const fMusic = document.getElementById('f-cb-music');
    const fEffects = document.getElementById('f-cb-effects');
    const fSound = document.getElementById('footer-sound');

    if (fMusic) {
      fMusic.classList.toggle('is-check', state.musicEnabled);
      fMusic.querySelector('.cb-check').classList.toggle('checked', state.musicEnabled);
    }
    if (fEffects) {
      fEffects.classList.toggle('is-check', state.effectsEnabled);
      fEffects.querySelector('.cb-check').classList.toggle('checked', state.effectsEnabled);
    }
    if (fSound) {
      fSound.classList.toggle('muted', !state.musicEnabled && !state.effectsEnabled);
    }
  }

  function initFooterHUD() {
    const fFs = document.getElementById('footer-fs');
    const fMusic = document.getElementById('f-cb-music');
    const fEffects = document.getElementById('f-cb-effects');

    if (fFs) {
      fFs.addEventListener('mouseenter', () => playSound('hover_1', 0.6));
      fFs.addEventListener('click', () => {
        state.isFullscreen = !state.isFullscreen;
        fFs.classList.toggle('active', state.isFullscreen);
        if (state.isFullscreen) {
          if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { });
        } else {
          if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => { });
        }
      });
    }

    if (fMusic) {
      fMusic.addEventListener('mouseenter', () => playSound('hover_2', 0.4));
      fMusic.addEventListener('click', () => {
        state.musicEnabled = !state.musicEnabled;
        state.musicEnabled && state.homeRevealed ? startAmbientTheme() : stopAmbientTheme();
        syncFooterSounds();
      });
    }

    if (fEffects) {
      fEffects.addEventListener('mouseenter', () => playSound('hover_2', 0.4));
      fEffects.addEventListener('click', () => {
        state.effectsEnabled = !state.effectsEnabled;
        syncFooterSounds();
      });
    }
  }

  /* ==========================================================================
     14. SPACESHIP LAUNCHES
     ========================================================================== */
  function initSpaceships() {
    const big = document.getElementById('ship-big');
    const small = document.getElementById('ship-small');

    function launchShip(wrap) {
      if (!wrap || !state.homeRevealed) return;
      const corridor = wrap.querySelector('.ship-corridor');
      const explosion = wrap.querySelector('.liftoff-explosion');
      playSound('rocket_blast', 0.25);

      if (corridor && explosion) {
        corridor.classList.add('animate');
        explosion.classList.add('animate');
        setTimeout(() => {
          corridor.classList.remove('animate');
          explosion.classList.remove('animate');
        }, 12500);
      }
    }

    setTimeout(() => launchShip(big), 8000);
    setTimeout(() => launchShip(small), 18000);
    setInterval(() => {
      if (document.hidden || !state.homeRevealed) return;
      Math.random() > 0.5 ? launchShip(big) : launchShip(small);
    }, 24000);
  }

  /* ==========================================================================
     15. INITIALIZATION ON DOM READY
     ========================================================================== */
  window.addEventListener('DOMContentLoaded', () => {
    generateStarfield();
    generateSpaceStars();
    initIntroGate();
    initHomeMachine();
    initTopRightHUD();
    initAboutPage();
    initPortfolioPage();
    initContactPage();
    initFooterHUD();
    initSpaceships();
    window.changePage = changePage;
    window.switchPortfolioCategory = switchPortfolioCategory;
  });

})();
