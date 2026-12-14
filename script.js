/**
 * Serena Pham — Cyber-Botanical DH101 Portfolio Controller
 * Handles navigation, progressive scroll reveals, optional Web Audio ambient soundscape,
 * complete course archive filtering, Markdown/media specimen reader, contact form,
 * and IndexedDB resume management.
 */

// ==========================================
// 1. Course Archive Manifest (Verified Repo Files)
// ==========================================
const ARCHIVE_DATA = {
  makes: [
    { code: 'MK-01', title: 'Week 1 – Reverse Engineering', path: 'makes/week01.md', summary: 'Reverse engineering Photogrammar: interactive maps and treemaps across U.S. FSA-OWI photography.' },
    { code: 'MK-03', title: 'Week 3 – Selfie & Identity', path: 'makes/week03.md', summary: 'Algorithmic self-portraiture comparing DALL-E 3 prompts and personal identity.' },
    { code: 'MK-04', title: 'Week 4 – Comic & Storytelling', path: 'makes/comic.md', summary: 'Six-panel visual comic exploring college procrastination, deadlines, and friendship.' },
    { code: 'MK-05', title: 'Week 5 – GIF & Remix Culture', path: 'makes/week05.md', summary: 'Looping GIF remix studying humor, repetition, and internet authorship.' },
    { code: 'MK-06', title: 'Week 6 – Text & Distant Reading', path: 'makes/week06.md', summary: 'Voyant Tools Cirrus distant-reading word frequency exploration.' },
    { code: 'MK-07', title: 'Week 7 – Mapping AI Worlds', path: 'makes/week07.md', summary: 'Global map tracing AI headquarters, data centers, mineral mining, and digital labor.' },
    { code: 'MK-08', title: 'Week 8 – Networks of Knowledge & Power', path: 'makes/week08.md', summary: 'Kumu network graph of the AI supply chain from raw extraction to end users.' },
    { code: 'MK-09', title: 'Week 9 – Bots & Generators', path: 'makes/week09.md', summary: 'Generative songwriting experiment ("Brass Little Moon") exploring machine creativity.' },
    { code: 'MK-10', title: 'Week 10 – Dot the Ladybug vs. GARDEN.EXE', path: 'makes/week10.md', summary: 'Interactive story-game about a ladybug navigating automated garden rules.' },
    { code: 'MK-11', title: 'Week 11 – AI & Labor', path: 'makes/week11.md', summary: 'Digital zine spotlighting invisible human labor behind automated AI platforms.' },
    { code: 'MK-12', title: 'Week 12 – AI & Ecology', path: 'makes/week12.md', summary: 'Carbon and water footprint visualization: "The Hidden Weight of a Prompt."' },
    { code: 'MK-13', title: 'Week 13 – Futures of AI & Humanity', path: 'makes/week13.md', summary: 'Speculative MindMuse concept examining emotion, music, and neural privacy.' }
  ],
  reflections: [
    { code: 'RF-01', title: 'Week 1 Reflection', path: 'reflections/week01.md', summary: 'What counts as “making” in the age of AI? What might be gained/lost when machines participate?' },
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
    { code: 'RF-13', title: 'Week 13 Reflection', path: 'reflections/week13.md', summary: 'Do we imagine AI futures as utopian, dystopian, or something in between?' },
    { code: 'RF-14', title: 'Week 14 Reflection', path: 'reflections/week14.md', summary: 'At what point does our reliance on AI begin to change what makes us human?' }
  ],
  essays: [
    { code: 'PG-01', title: 'About Me', path: 'pages/about.md', summary: 'Serena Pham (Class of 2030, Denison University) — Finance, Data Analytics, Visual Arts & wildlife photography.' },
    { code: 'PG-02', title: 'How I Use AI', path: 'pages/how-i-use-ai.md', summary: 'Approaching AI as a supportive assistant while preserving critical thinking and human voice.' },
    { code: 'PG-03', title: 'Accessibility Statement', path: 'pages/accessibility.md', summary: 'Prioritizing strong color contrast and simple navigation for comfortable viewing.' },
    { code: 'PG-04', title: 'Sustainability & Ethics', path: 'pages/sustainability.md', summary: 'Reflections on electricity, water, labor, bias, and responsible AI development.' },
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
// 4. Progressive Scroll Reveal (Always Accessible)
// ==========================================
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Reveal elements already inside or near the viewport before enabling transition hiding
  const markVisibleInView = () => {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.05) {
        el.classList.add('is-visible');
      }
    });
  };

  markVisibleInView();
  document.documentElement.classList.add('has-reveal');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
  );

  revealEls.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      observer.observe(el);
    }
  });

  // Safety check on scroll or anchor jump so nothing ever remains hidden
  window.addEventListener('scroll', markVisibleInView, { passive: true });
  window.addEventListener('hashchange', () => window.setTimeout(markVisibleInView, 120));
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

  const PAD_FREQS = [174.61, 220.0, 261.63, 329.63, 392.0];
  const CHIME_NOTES = [523.25, 659.25, 783.99, 880.0, 1046.5, 587.33];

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

    const padFilter = audioCtx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(680, now);
    padFilter.Q.setValueAtTime(0.8, now);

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

    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.07, now);
    lfoGain.gain.setValueAtTime(220, now);
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start(now);
    padOscillators.push(lfo);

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

  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopSoundscape();
    } else {
      startSoundscape();
    }
  });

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
    if (modal.classList.contains('hidden')) {
      lastFocusedEl = document.activeElement;
    }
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
      bodyEl.innerHTML = renderMarkdownToSafeHtml(markdown, path);
    } catch (_) {
      bodyEl.innerHTML = `
        <blockquote>${escapeHtml(fallbackSummary || 'Open the raw Markdown file directly to inspect the complete entry.')}</blockquote>
        <p>Direct file preview requires serving the site over HTTP. You can still inspect the source document using the <strong>Open Raw .md</strong> button above.</p>
      `;
    }
  };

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

function resolveRelativePath(relPath, baseDocPath) {
  if (!relPath) return '';
  if (/^(https?:\/\/|mailto:|#)/i.test(relPath)) return relPath;
  const baseDir = baseDocPath && baseDocPath.includes('/')
    ? baseDocPath.slice(0, baseDocPath.lastIndexOf('/') + 1)
    : '';
  const parts = (baseDir + relPath).split('/');
  const resolved = [];
  for (const seg of parts) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      resolved.pop();
    } else {
      resolved.push(seg);
    }
  }
  return resolved.join('/');
}

function formatInlineMarkdown(rawText, baseDocPath) {
  // Extract markdown images first before escaping
  let text = escapeHtml(rawText);

  // Images: ![alt](src)
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => {
    const cleanSrc = resolveRelativePath(src.trim(), baseDocPath);
    const label = alt && alt !== 'alt text' ? alt : 'Specimen artifact visual';
    return `<figure class="modal-figure"><img src="${escapeHtml(cleanSrc)}" alt="${escapeHtml(label)}"><figcaption>${escapeHtml(label)}</figcaption></figure>`;
  });

  // Links: [text](url) — route .md links back into the modal reader
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) => {
    const resolved = resolveRelativePath(href.trim(), baseDocPath);
    if (resolved.endsWith('.md')) {
      return `<a href="${escapeHtml(resolved)}" data-md-path="${escapeHtml(resolved)}" data-md-title="${label}">${label}</a>`;
    }
    return `<a href="${escapeHtml(resolved)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });

  // Bare URLs
  text = text.replace(/(^|\s)(https?:\/\/[^\s<]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');

  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function renderMarkdownToSafeHtml(md, baseDocPath = '') {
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

    // Handle embedded <iframe> tags present in course makes (Voyant, Kumu, local HTML game)
    const iframeMatch = line.match(/^<iframe\b[^>]*\bsrc=['"]([^'"]+)['"][^>]*>/i);
    if (iframeMatch) {
      closeList();
      const resolvedSrc = resolveRelativePath(iframeMatch[1], baseDocPath);
      const isLocal = !/^https?:\/\//i.test(resolvedSrc);
      html.push(`
        <div class="modal-embed-card">
          ${isLocal ? `<iframe class="modal-embed-frame" src="${escapeHtml(resolvedSrc)}" title="Embedded interactive artifact"></iframe>` : ''}
          <div>
            <a href="${escapeHtml(resolvedSrc)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
              ${isLocal ? 'Open Fullscreen Artifact' : 'Open External Interactive Embed'} &nearr;
            </a>
          </div>
        </div>
      `);
      return;
    }

    if (line.startsWith('### ')) {
      closeList();
      html.push(`<h3>${formatInlineMarkdown(line.slice(4), baseDocPath)}</h3>`);
    } else if (line.startsWith('## ')) {
      closeList();
      html.push(`<h2>${formatInlineMarkdown(line.slice(3), baseDocPath)}</h2>`);
    } else if (line.startsWith('# ')) {
      closeList();
      html.push(`<h1>${formatInlineMarkdown(line.slice(2), baseDocPath)}</h1>`);
    } else if (line.startsWith('> ')) {
      closeList();
      html.push(`<blockquote>${formatInlineMarkdown(line.slice(2), baseDocPath)}</blockquote>`);
    } else if (line.startsWith('- ') || line.startsWith('* ') || line.startsWith('+ ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${formatInlineMarkdown(line.slice(2), baseDocPath)}</li>`);
    } else {
      closeList();
      html.push(`<p>${formatInlineMarkdown(line, baseDocPath)}</p>`);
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
