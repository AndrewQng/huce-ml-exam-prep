import { CHAPTERS } from './data/chapters.js?v=20261220c';
import { getAllDrillQuestions } from './data/drill-bank.js?v=20261220e';
import { loadProgress, resetAllProgress } from './utils/storage.js';
import { renderMath } from './utils/math.js';
import { renderOverview } from './views/overview.js?v=20261220e';
import { renderNotes } from './views/notes.js?v=20261220d';
import { renderFormulas } from './views/formulas.js?v=20261220c';
import { renderDrill } from './views/drill.js?v=20261220e';
import { renderExam, stopExamTimer } from './views/exam.js?v=20261220b';
import { renderVideo } from './views/video.js?v=20261220d';

const viewRoot = document.getElementById('view-root');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const menuToggle = document.getElementById('menu-toggle');
const chapterListEl = document.getElementById('sidebar-chapter-list');
const statSummaryEl = document.getElementById('sidebar-stat-summary');
const resetBtn = document.getElementById('btn-reset-progress');
const themeButtons = document.querySelectorAll('[data-theme-toggle]');
const THEME_STORAGE_KEY = 'huce_ml_theme';

let currentHash = '';

function getCurrentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme, persist = false) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }
  themeButtons.forEach((btn) => {
    btn.textContent = next === 'dark' ? 'Chế độ sáng' : 'Chế độ tối';
    btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
  });
}

function closeMobileSidebar() {
  sidebar.classList.remove('is-open');
  backdrop.hidden = true;
  menuToggle?.setAttribute('aria-expanded', 'false');
}

function openMobileSidebar() {
  sidebar.classList.add('is-open');
  backdrop.hidden = false;
  menuToggle?.setAttribute('aria-expanded', 'true');
}

function renderSidebarChapters(activeRoute, activeParam) {
  const progress = loadProgress();
  chapterListEl.innerHTML = CHAPTERS.map((ch) => {
    const isActive = activeRoute === 'notes' && Number(activeParam || 1) === ch.id;
    const doneMark = progress.readChapters.includes(ch.id) ? ' ✓' : '';
    return `
      <li>
        <button
          type="button"
          class="chapter-quick-btn ${isActive ? 'is-active' : ''}"
          data-sidebar-ch="${ch.id}"
        >
          <span class="chapter-quick-num">${ch.code}</span>
          <span>${ch.shortTitle}${doneMark}</span>
        </button>
      </li>
    `;
  }).join('');

  chapterListEl.querySelectorAll('[data-sidebar-ch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(`notes/${btn.getAttribute('data-sidebar-ch')}`);
    });
  });
}

function updateSidebarStats() {
  const progress = loadProgress();
  const totalDrill = getAllDrillQuestions().length;
  const correctDrill = Object.values(progress.drillHistory).filter((x) => x.isCorrect).length;
  statSummaryEl.textContent = `Đã ôn ${progress.readChapters.length}/8 chương · Đúng ${correctDrill}/${totalDrill} câu · ${progress.examHistory.length} lượt thi`;
}

function parseHash() {
  const raw = (window.location.hash || '#overview').replace(/^#/, '');
  const [route = 'overview', param = ''] = raw.split('/');
  return { route, param };
}

function navigate(path, opts = {}) {
  const clean = path.replace(/^#/, '');
  closeMobileSidebar();
  if (window.location.hash !== `#${clean}`) {
    window.location.hash = `#${clean}`;
    return;
  }
  if (opts.force) {
    renderCurrentRoute(opts.keepScroll);
  }
}

function renderCurrentRoute(keepScroll = false) {
  const { route, param } = parseHash();

  if (route !== 'exam') {
    stopExamTimer();
  }

  document.querySelectorAll('.nav-link[data-route]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-route') === route);
  });

  renderSidebarChapters(route, param);
  updateSidebarStats();

  const onProgressChange = () => {
    const cur = parseHash();
    renderSidebarChapters(cur.route, cur.param);
    updateSidebarStats();
  };

  switch (route) {
    case 'notes':
      renderNotes(viewRoot, param || 1, navigate, onProgressChange);
      break;
    case 'formulas':
      renderFormulas(viewRoot, param, navigate);
      break;
    case 'drill':
      renderDrill(viewRoot, param, navigate, onProgressChange);
      break;
    case 'exam':
      renderExam(viewRoot, navigate, onProgressChange);
      break;
    case 'video':
      renderVideo(viewRoot, param, navigate);
      break;
    case 'overview':
    default:
      renderOverview(viewRoot, navigate);
      break;
  }

  renderMath(viewRoot);
  currentHash = window.location.hash;

  if (!keepScroll) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function init() {
  document.querySelectorAll('.nav-link[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(btn.getAttribute('data-route'));
    });
  });

  menuToggle?.addEventListener('click', () => {
    if (sidebar.classList.contains('is-open')) {
      closeMobileSidebar();
    } else {
      openMobileSidebar();
    }
  });

  backdrop?.addEventListener('click', closeMobileSidebar);

  applyTheme(getCurrentTheme(), false);
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });

  resetBtn?.addEventListener('click', () => {
    if (window.confirm('Xóa toàn bộ tiến độ đọc chương, lịch sử luyện tập và điểm thi thử đã lưu trên trình duyệt này?')) {
      resetAllProgress();
      renderCurrentRoute(true);
    }
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash !== currentHash) {
      renderCurrentRoute(false);
    }
  });

  if (!window.location.hash) {
    window.location.hash = '#overview';
  } else {
    renderCurrentRoute(false);
  }
}

init();
