/**
 * Serena Pham — Cyber-Botanical DH101 Portfolio Controller
 * Handles navigation, scroll reveals, optional Web Audio ambient soundscape,
 * course archive filtering, Markdown specimen reader, contact form, and
 * IndexedDB resume management.
 */

// ==========================================
// 1. Course Archive Manifest (Verified Repo Files)
// ==========================================
const ARCHIVE_DATA = {
  makes: [
    { code: 'MK-01', title: 'Week 1 – Reverse Engineering', path: 'makes/week01.md', summary: 'Critical reverse engineering artifact and process documentation.' },
    { code: 'MK-03', title: 'Week 3 – Selfie & Identity', path: 'makes/week03.md', summary: 'Exploration of self-portraiture, digital avatars, and mediated identity.' },
    { code: 'MK-04', title: 'Week 4 – Comic & Storytelling', path: 'makes/week04.md', summary: 'Visual narrative composition and sequential storytelling make.' },
    { code: 'MK-05', title: 'Week 5 – GIF & Remix Culture', path: 'makes/week05.md', summary: 'Looping motion study examining authorship and remix culture.' },
    { code: 'MK-06', title: 'Week 6 – Text & Distant Reading', path: 'makes/week06.md', summary: 'Computational text analysis and macro-scale literary patterns.' },
    { code: 'MK-07', title: 'Week 7 – Mapping AI Worlds', path: 'makes/week07.md', summary: 'Spatial visualization of AI infrastructure, power, and geography.' },
    { code: 'MK-08', title: 'Week 8 – Networks of Knowledge & Power', path: 'makes/week08.md', summary: 'Network graph study on visibility and structural dynamics.' },
    { code: 'MK-09', title: 'Week 9 – Bots & Generators', path: 'makes/week09.md', summary: 'Generative bot experiment interrogating human creativity.' },
    { code: 'MK-10', title: 'Week 10 – Games & Play', path: 'makes/week10.md', summary: 'Interactive playful ruleset and narrative mechanics.' },
    { code: 'MK-11', title: 'Week 11 – AI & Labor', path: 'makes/week11.md', summary: 'Critical artifact examining invisible labor behind AI systems.' },
    { code: 'MK-12', title: 'Week 12 – AI & Ecology', path: 'makes/week12.md', summary: 'Investigation of energy, water, and ecological trade-offs of AI.' },
    { code: 'MK-13', title: 'Week 13 – Futures of AI & Humanity', path: 'makes/week13.md', summary: 'Speculative synthesis imagining humane technological futures.' }
  ],
  reflections: [
    { code: 'RF-01', title: 'Week 1 Reflection', path: 'reflections/week01.md', summary: 'What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?' },
    { code: 'RF-02', title: 'Week 2 Reflection', path: 'reflections/week02.md', summary: 'Can AI help us define what it means to be human, or does it reduce us to patterns?' },
    { code: 'RF-03', title: 'Week 3 Reflection', path: 'reflections/week03.md', summary: 'What does “authenticity” mean when identity is co-constructed with AI?' },
    { code: 'RF-04', title: 'Week 4 Reflection', path: 'reflections/week04.md', summary: 'Is AI a collaborator, tool, or plagiarist in storytelling?' },
    { code: 'RF-05', title: 'Week 5 Reflection', path: 'reflections/week05.md', summary: 'How does AI alter authorship and remix culture? Who owns AI-made art?' },
    { code: 'RF-06', title: 'Week 6 Reflection', path: 'reflections/week06.md', summary: 'What do we gain/lose when machines “read” literature for us?' },
    { code: 'RF-07', title: 'Week 7 Reflection', path: 'reflections/week07.md', summary: 'How does AI reshape global geographies of power, labor, and environment?' },
    { code: 'RF-08', title: 'Week 8 Reflection', path: 'reflections/week08.md', summary: 'Who is visible/invisible in AI networks? How does visualization reveal or obscure power?' },
    { code: 'RF-09', title: 'Week 9 Reflection', path: 'reflections/week09.md', summary: 'What is creativity when AI can generate endlessly? Where is the human in generative work?' },
    { code: 'RF-10', title: 'Week 10 Reflection', path: 'reflections/week10.md', summary: 'How does AI change our relationship to play, rules, and narrative?' },
    { code: 'RF-11', title: 'Week 11 Reflection', path: 'reflections/week11.md', summary: 'Who does the invisible work of AI, and who profits from it?' },
    { code: 'RF-12', title: 'Week 12 Reflection', path: 'reflections/week12.md', summary: 'Is AI sustainable? What ecological trade-offs are we willing to accept?' },
    { code: 'RF-13', title: 'Week 13 Reflection', path: 'reflections/week13.md', summary: 'Do we imagine AI futures as utopian, dystopian, or something in between?' }
  ],
  essays: [
    { code: 'PG-01', title: 'About Me', path: 'pages/about.md', summary: 'Introduction, creative practice, and digital humanities interests.' },
    { code: 'PG-02', title: 'How I Use AI', path: 'pages/how-i-use-ai.md', summary: 'Approach to ethical AI collaboration and transparent attribution.' },
    { code: 'PG-03', title: 'Accessibility Statement', path: 'pages/accessibility.md', summary: 'Considerations for contrast, readability, and inclusive navigation.' },
    { code: 'PG-04', title: 'Sustainability & Ethics', path: 'pages/sustainability.md', summary: 'Reflections on environmental and ethical dimensions of computation.' },
    { code: 'PG-05', title: 'Markdown Guide', path: 'pages/markdown-guide.md', summary: 'Formatting reference and reflection documentation template.' }
  ]
};

// ==========================================
// 2. Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollReveal();
  initAmbientAudio();
  initArchiveIndex();
  initSpecimenModal();
  initContactForm();
  initResumeManager();
});

// ==========================================
// 3. Navigation & Active Section Tracking
// ==========================================
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // Active section highlight
  if ('IntersectionObserver' in window && navLinks.length > 0) {
    const sections = ['hero', 'about', 'projects', 'skills', 'resume', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const match = link.dataset.section === activeId;
            link.classList.toggle('is-active', match);
            if (match) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

// ==========================================
// 4. Subtle Scroll Reveal (Reduced-Motion Safe)
// ==========================================
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        if (delay > 0) {
          entry.target.style.transitionDelay = `${delay}ms`;
        }
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ==========================================
// 5. Optional Ethereal Ambient Soundscape (Web Audio API)
// ==========================================
function initAmbientAudio() {
  const toggleBtn = document.getElementById('soundToggle');
  const labelEl = document.getElementById('soundLabel');
  if (!toggleBtn || !labelEl) return;

  const SESSION_KEY = 'dh101_ambient_audio_pref';
  let audioCtx = null;
  let masterGain = null;
  let padOscillators = [];
  let chimeTimer = null;
  let isPlaying = false;

  const updateToggleUI = (active) => {
    isPlaying = active;
    toggleBtn.setAttribute('aria-pressed', String(active));
    labelEl.textContent = active ? 'Sound: ON' : 'Sound: OFF';
  };

  // Ethereal Fmaj9 / Dmin9 harmonic palette (calm, gallery-like)
  const PAD_FREQS = [174.61, 220.0, 261.63, 329.63, 392.0]; // F3, A3, C4, E4, G4
  const CHIME_NOTES = [523.25, 659.25, 783.99, 880.0, 1046.5, 587.33]; // C5, E5, G5, A5, C6, D5

  function startSoundscape() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      labelEl.textContent = 'Audio N/A';
      toggleBtn.disabled = true;
      return;
    }

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.075, now + 1.4);

    // Warm low-pass filter for atmospheric softness
    const padFilter = audioCtx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(680, now);
    padFilter.Q.setValueAtTime(0.8, now);

    // Subtle stereo delay network for gallery-space reverb
    const delayNode = audioCtx.createDelay(1.0);
    delayNode.delayTime.setValueAtTime(0.42, now);
    const feedbackGain = audioCtx.createGain();
    feedbackGain.gain.setValueAtTime(0.32, now);
    const wetGain = audioCtx.createGain();
    wetGain.gain.setValueAtTime(0.35, now);

    delayNode.connect(feedbackGain);
    feedbackGain.connect(delayNode);
    delayNode.connect(wetGain);
    wetGain.connect(masterGain);

    padFilter.connect(masterGain);
    padFilter.connect(delayNode);
    masterGain.connect(audioCtx.destination);

    // Slow LFO modulating filter cutoff
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.07, now);
    lfoGain.gain.setValueAtTime(220, now);
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start(now);
    padOscillators.push(lfo);

    // Layered soft sine & triangle pad voices
    PAD_FREQS.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const voiceGain = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 2) * 3.5, now);

      voiceGain.gain.setValueAtTime(0.14 / PAD_FREQS.length, now);
      osc.connect(voiceGain);
      voiceGain.connect(padFilter);
      osc.start(now);
      padOscillators.push(osc);
    });

    // Delicate crystalline piano/bell droplets
    const scheduleChime = () => {
      if (!isPlaying || !audioCtx) return;
      const t = audioCtx.currentTime;
      const note = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];

      const chimeOsc = audioCtx.createOscillator();
      const chimeGain = audioCtx.createGain();
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(note, t);

      chimeGain.gain.setValueAtTime(0.0001, t);
      chimeGain.gain.linearRampToValueAtTime(0.11, t + 0.05);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(masterGain);
      chimeGain.connect(delayNode);

      chimeOsc.start(t);
      chimeOsc.stop(t + 3.3);

      const nextMs = 3400 + Math.random() * 2800;
      chimeTimer = window.setTimeout(scheduleChime, nextMs);
    };

    updateToggleUI(true);
    sessionStorage.setItem(SESSION_KEY, 'on');
    chimeTimer = window.setTimeout(scheduleChime, 900);
  }

  function stopSoundscape() {
    if (chimeTimer) {
      clearTimeout(chimeTimer);
      chimeTimer = null;
    }

    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);

      const oscillatorsToStop = [...padOscillators];
      padOscillators = [];
      window.setTimeout(() => {
        oscillatorsToStop.forEach((osc) => {
          try { osc.stop(); } catch (_) {}
        });
      }, 600);
    } else {
      padOscillators = [];
    }

    updateToggleUI(false);
    sessionStorage.setItem(SESSION_KEY, 'off');
  }

  // Never autoplay on page load; wait strictly for explicit user interaction
  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopSoundscape();
    } else {
      startSoundscape();
    }
  });

  // Hint if user previously enabled sound in this browsing session without autoplaying
  if (sessionStorage.getItem(SESSION_KEY) === 'on') {
    toggleBtn.title = 'Click to resume ambient gallery sound';
  }
}

// ==========================================
// 6. Course Archive Index & Specimen Reader Modal
// ==========================================
function initArchiveIndex() {
  const grid = document.getElementById('archiveGrid');
  const tabs = document.querySelectorAll('.archive-tab[data-filter]');
  if (!grid || !tabs.length) return;

  const renderCategory = (category) => {
    const items = ARCHIVE_DATA[category] || [];
    grid.innerHTML = '';

    items.forEach((item) => {
      const card = document.createElement('a');
      card.href = item.path;
      card.className = 'archive-item';
      card.dataset.mdPath = item.path;
      card.dataset.mdTitle = item.title;
      card.dataset.mdSummary = item.summary;

      const codeEl = document.createElement('span');
      codeEl.className = 'archive-item-code';
      codeEl.textContent = item.code;

      const titleEl = document.createElement('span');
      titleEl.className = 'archive-item-title';
      titleEl.textContent = item.title;

      const actionEl = document.createElement('span');
      actionEl.className = 'archive-item-action';
      actionEl.textContent = 'Open Specimen ->';

      card.append(codeEl, titleEl, actionEl);
      grid.appendChild(card);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      grid.setAttribute('aria-labelledby', tab.id);
      renderCategory(tab.dataset.filter);
    });
  });

  renderCategory('makes');
}

function initSpecimenModal() {
  const modal = document.getElementById('specimenModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalCloseBtn');
  const titleEl = document.getElementById('modalTitle');
  const pathLabelEl = document.getElementById('modalPathLabel');
  const rawLinkEl = document.getElementById('modalRawLink');
  const bodyEl = document.getElementById('modalBody');

  if (!modal || !closeBtn || !bodyEl) return;

  let lastFocusedEl = null;

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  const openModal = async (path, title, fallbackSummary) => {
    lastFocusedEl = document.activeElement;
    titleEl.textContent = title || 'Specimen Document';
    pathLabelEl.textContent = `ARCHIVE // ${path}`;
    rawLinkEl.href = path;
    bodyEl.innerHTML = '<p>Loading specimen documentation...</p>';

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();

    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const markdown = await response.text();
      bodyEl.innerHTML = renderMarkdownToSafeHtml(markdown);
    } catch (_) {
      // Graceful fallback when viewed directly via file:// without local HTTP server
      bodyEl.innerHTML = `
        <blockquote>${escapeHtml(fallbackSummary || 'Open the raw Markdown file directly to inspect the complete entry.')}</blockquote>
        <p>Direct file preview requires serving the site over HTTP. You can still inspect the source document using the <strong>Open Raw .md</strong> button above.</p>
      `;
    }
  };

  // Delegate clicks on any link with data-md-path
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('a[data-md-path]');
    if (!trigger) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openModal(
      trigger.dataset.mdPath,
      trigger.dataset.mdTitle || trigger.textContent.trim(),
      trigger.dataset.mdSummary || ''
    );
  });

  closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInlineMarkdown(escapedText) {
  return escapedText
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function renderMarkdownToSafeHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      return;
    }

    if (line.startsWith('### ')) {
      closeList();
      html.push(`<h3>${formatInlineMarkdown(escapeHtml(line.slice(4)))}</h3>`);
    } else if (line.startsWith('## ')) {
      closeList();
      html.push(`<h2>${formatInlineMarkdown(escapeHtml(line.slice(3)))}</h2>`);
    } else if (line.startsWith('# ')) {
      closeList();
      html.push(`<h1>${formatInlineMarkdown(escapeHtml(line.slice(2)))}</h1>`);
    } else if (line.startsWith('> ')) {
      closeList();
      html.push(`<blockquote>${formatInlineMarkdown(escapeHtml(line.slice(2)))}</blockquote>`);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${formatInlineMarkdown(escapeHtml(line.slice(2)))}</li>`);
    } else {
      closeList();
      html.push(`<p>${formatInlineMarkdown(escapeHtml(line))}</p>`);
    }
  });

  closeList();
  return html.join('\n');
}

// ==========================================
// 7. Accessible Contact Form Handler
// ==========================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactStatus');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const msgInput = document.getElementById('contactMessage');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();

    if (!name || !email || !message || !email.includes('@')) {
      statusEl.textContent = 'Please complete your name, a valid email address, and your message.';
      statusEl.className = 'form-status is-error';
      statusEl.classList.remove('hidden');
      return;
    }

    statusEl.textContent = `Thank you, ${name}. Your note for Serena Pham has been prepared in this static portfolio demo—reach out directly at serena@example.edu anytime.`;
    statusEl.className = 'form-status';
    statusEl.classList.remove('hidden');
    form.reset();
  });
}

// ==========================================
// 8. Resume Manager (Upload, IndexedDB Storage, Preview)
// ==========================================
const DB_NAME = 'PortfolioResumeDB';
const DB_VERSION = 1;
const STORE_NAME = 'resumes';
const RESUME_KEY = 'active_resume';

let currentObjectUrl = null;

function showResumeStatus(message, isError = false) {
  const banner = document.getElementById('resumeStatusBanner');
  if (!banner) return;
  banner.textContent = message;
  banner.className = isError ? 'status-banner is-error' : 'status-banner';
  banner.classList.remove('hidden');
}

function hideResumeStatus() {
  const banner = document.getElementById('resumeStatusBanner');
  if (banner) banner.classList.add('hidden');
}

function initResumeManager() {
  const dropzone = document.getElementById('resumeDropzone');
  const fileInput = document.getElementById('resumeFileInput');
  const replaceBtn = document.getElementById('replaceResumeBtn');
  const deleteBtn = document.getElementById('deleteResumeBtn');
  const confirmBar = document.getElementById('resumeConfirmBar');
  const confirmYes = document.getElementById('confirmDeleteYes');
  const confirmNo = document.getElementById('confirmDeleteNo');
  const openNewTabBtn = document.getElementById('openNewTabBtn');

  if (!dropzone || !fileInput) return;

  loadStoredResume();

  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  });

  ['dragenter', 'dragover'].forEach((eventName) => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('dragover');
    });
  });

  ['dragleave', 'dragend', 'drop'].forEach((eventName) => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('dragover');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  });

  if (replaceBtn) {
    replaceBtn.addEventListener('click', () => {
      if (confirmBar) confirmBar.classList.add('hidden');
      fileInput.click();
    });
  }

  if (deleteBtn && confirmBar) {
    deleteBtn.addEventListener('click', () => {
      confirmBar.classList.remove('hidden');
      if (confirmYes) confirmYes.focus();
    });
  }

  if (confirmNo && confirmBar) {
    confirmNo.addEventListener('click', () => {
      confirmBar.classList.add('hidden');
      if (deleteBtn) deleteBtn.focus();
    });
  }

  if (confirmYes && confirmBar) {
    confirmYes.addEventListener('click', () => {
      confirmBar.classList.add('hidden');
      deleteStoredResume();
    });
  }

  if (openNewTabBtn) {
    openNewTabBtn.addEventListener('click', () => {
      if (currentObjectUrl) {
        window.open(currentObjectUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }
}

async function handleFile(file) {
  hideResumeStatus();

  const lower = file.name.toLowerCase();
  const isPdf = file.type === 'application/pdf' || lower.endsWith('.pdf');
  const isDoc = file.type.includes('word') || lower.endsWith('.doc') || lower.endsWith('.docx');

  if (!isPdf && !isDoc) {
    showResumeStatus('Please upload a valid PDF, DOC, or DOCX file.', true);
    return;
  }

  const maxBytes = 15 * 1024 * 1024;
  if (file.size > maxBytes) {
    showResumeStatus('File size exceeds the 15 MB limit. Please select a smaller document.', true);
    return;
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const resumeRecord = {
      name: file.name,
      type: file.type || (isPdf ? 'application/pdf' : 'application/octet-stream'),
      size: file.size,
      lastModified: file.lastModified || Date.now(),
      data: arrayBuffer
    };

    await saveResumeToDB(resumeRecord);
    displayResume(resumeRecord);
    showResumeStatus(`Stored "${file.name}" locally in browser storage.`);
  } catch (err) {
    console.error('Failed to read or store resume file:', err);
    showResumeStatus('An error occurred while saving your resume. Please try again.', true);
  }
}

function displayResume(record) {
  const dropzone = document.getElementById('resumeDropzone');
  const activeCard = document.getElementById('resumeActiveCard');
  const fileNameEl = document.getElementById('fileName');
  const fileSizeEl = document.getElementById('fileSize');
  const fileDateEl = document.getElementById('fileDate');
  const fileBadgeEl = document.getElementById('fileBadge');
  const downloadBtn = document.getElementById('downloadResumeBtn');
  const pdfContainer = document.getElementById('pdfPreviewContainer');
  const pdfFrame = document.getElementById('pdfPreviewFrame');
  const nonPdfNotice = document.getElementById('nonPdfNotice');
  const confirmBar = document.getElementById('resumeConfirmBar');

  const blob = new Blob([record.data], { type: record.type });
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
  }
  currentObjectUrl = URL.createObjectURL(blob);

  fileNameEl.textContent = record.name;
  fileSizeEl.textContent = formatBytes(record.size);
  fileDateEl.textContent = 'Stored ' + new Date(record.lastModified).toLocaleDateString();

  const isPdf = record.type === 'application/pdf' || record.name.toLowerCase().endsWith('.pdf');
  fileBadgeEl.textContent = isPdf ? 'PDF' : 'DOCX';
  fileBadgeEl.style.color = isPdf ? '#A8E7FF' : '#A99BFF';
  fileBadgeEl.style.borderColor = isPdf ? 'rgba(168, 231, 255, 0.45)' : 'rgba(169, 155, 255, 0.45)';

  downloadBtn.href = currentObjectUrl;
  downloadBtn.download = record.name;

  if (isPdf) {
    pdfContainer.classList.remove('hidden');
    nonPdfNotice.classList.add('hidden');
    pdfFrame.src = currentObjectUrl;
  } else {
    pdfContainer.classList.add('hidden');
    nonPdfNotice.classList.remove('hidden');
    pdfFrame.src = '';
  }

  if (confirmBar) confirmBar.classList.add('hidden');
  dropzone.classList.add('hidden');
  activeCard.classList.remove('hidden');
}

function resetResumeUI() {
  const dropzone = document.getElementById('resumeDropzone');
  const activeCard = document.getElementById('resumeActiveCard');
  const fileInput = document.getElementById('resumeFileInput');
  const pdfFrame = document.getElementById('pdfPreviewFrame');

  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }

  if (pdfFrame) pdfFrame.src = '';
  if (fileInput) fileInput.value = '';

  activeCard.classList.add('hidden');
  dropzone.classList.remove('hidden');
}

function formatBytes(bytes, decimals = 1) {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

// ==========================================
// 9. IndexedDB Persistence Helpers
// ==========================================
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

async function saveResumeToDB(record) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record, RESUME_KEY);
    req.onsuccess = () => resolve();
    req.onerror = (e) => reject(e.target.error);
  });
}

async function loadStoredResume() {
  try {
    const db = await openDatabase();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(RESUME_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = (e) => reject(e.target.error);
    });

    if (record) {
      displayResume(record);
    }
  } catch (err) {
    console.warn('Could not load stored resume:', err);
  }
}

async function deleteStoredResume() {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(RESUME_KEY);
      req.onsuccess = () => resolve();
      req.onerror = (e) => reject(e.target.error);
    });
    resetResumeUI();
    showResumeStatus('Stored resume removed from browser storage.');
  } catch (err) {
    console.error('Error deleting stored resume:', err);
    showResumeStatus('Failed to remove stored resume.', true);
  }
}
