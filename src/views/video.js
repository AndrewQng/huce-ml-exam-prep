import { LECTURE_VIDEOS, getVideoById } from '../data/videos.js?v=20261220d';
import { escapeHtml } from '../utils/math.js';

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];
let savedSpeed = 1;
let autoPlayNext = true;

export function renderVideo(root, selectedId, navigate) {
  const current = getVideoById(selectedId || 'ch0');
  const currentIdx = LECTURE_VIDEOS.findIndex((v) => v.id === current.id);
  const prevVideo = currentIdx > 0 ? LECTURE_VIDEOS[currentIdx - 1] : null;
  const nextVideo = currentIdx < LECTURE_VIDEOS.length - 1 ? LECTURE_VIDEOS[currentIdx + 1] : null;

  const speedBtnsHtml = SPEED_OPTIONS.map(
    (sp) => `
      <button
        type="button"
        class="btn btn-sm ${savedSpeed === sp ? 'btn-primary' : ''}"
        data-video-speed="${sp}"
      >
        ${sp}x
      </button>
    `
  ).join('');

  const playlistHtml = LECTURE_VIDEOS.map((v, idx) => {
    const isActive = v.id === current.id;
    return `
      <li>
        <button
          type="button"
          class="video-playlist-item ${isActive ? 'is-active' : ''}"
          data-video-pick="${v.id}"
        >
          <span class="video-playlist-idx">${String(idx).padStart(2, '0')}</span>
          <span class="video-playlist-text">
            <span class="video-playlist-title">${escapeHtml(v.code)}: ${escapeHtml(v.title)}</span>
            <span class="video-playlist-meta">${escapeHtml(v.slideRef)}</span>
          </span>
          <span class="video-playlist-dur">${escapeHtml(v.duration)}</span>
        </button>
      </li>
    `;
  }).join('');

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">VIDEO BÀI GIẢNG FULL HD · 21 PHÚT 36 GIÂY · GIỌNG ĐỌC CHẬM</div>
      <h2 class="page-title">Video bài giảng 8 chương Học máy</h2>
      <p class="page-lead">
        Trọn bộ 10 video giảng chậm có giọng đọc tiếng Việt, phụ đề đồng bộ từ khóa và đồ họa minh họa từng công thức. Bật tự động chuyển chương để nghe liền mạch từ đầu tới cuối.
      </p>
    </header>

    <div class="video-layout">
      <section class="panel" style="margin-bottom: 0;">
        <div class="panel-header">
          <div>
            <span class="tag tag-accent">${escapeHtml(current.code)}</span>
            <span class="tag" style="margin-left: 6px;">${escapeHtml(current.duration)}</span>
            <span class="tag" style="margin-left: 6px;">${escapeHtml(current.slideRef)}</span>
          </div>
          <a class="btn btn-sm" href="${current.src}" download="HUCE-ML-${current.id}.mp4">Tải MP4 phần này</a>
        </div>

        <h3 class="video-current-title">${escapeHtml(current.title)}</h3>
        <p class="note-para" style="margin-bottom: 14px;">${escapeHtml(current.summary)}</p>

        <div class="video-stage">
          <video
            id="lecture-video-player"
            class="lecture-video-el"
            controls
            playsinline
            preload="metadata"
            src="${current.src}"
          >
            Trình duyệt của bạn không hỗ trợ phát video HTML5.
          </video>
        </div>

        <div class="toolbar-row" style="margin-top: 14px; margin-bottom: 0;">
          <div class="toolbar-group">
            <span class="toolbar-label">Tốc độ:</span>
            ${speedBtnsHtml}
          </div>
          <div class="toolbar-group">
            <label class="video-autonext-label">
              <input id="chk-auto-next" type="checkbox" ${autoPlayNext ? 'checked' : ''} />
              <span>Tự phát chương kế tiếp</span>
            </label>
          </div>
        </div>

        <div class="chapter-pager" style="margin-top: 16px;">
          <div>
            ${
              prevVideo
                ? `<button type="button" class="btn btn-sm" data-video-pick="${prevVideo.id}">← ${escapeHtml(prevVideo.code)}</button>`
                : ''
            }
          </div>
          <div class="btn-row">
            ${
              current.chapterId >= 1 && current.chapterId <= 8
                ? `<button type="button" class="btn btn-sm" data-open-notes="${current.chapterId}">Đọc tài liệu ${escapeHtml(current.code)}</button>`
                : ''
            }
            ${
              nextVideo
                ? `<button type="button" class="btn btn-sm btn-primary" data-video-pick="${nextVideo.id}">Tiếp: ${escapeHtml(nextVideo.code)} →</button>`
                : `<button type="button" class="btn btn-sm btn-primary" id="btn-video-to-exam">Hoàn tất · Vào thi thử →</button>`
            }
          </div>
        </div>
      </section>

      <aside class="panel panel-surface" style="margin-bottom: 0; padding: 14px;">
        <div class="panel-header" style="margin-bottom: 10px; padding-bottom: 8px;">
          <h3 class="panel-title" style="font-size: 0.95rem;">Danh sách phát (10 phần)</h3>
          <span class="tag">21:36</span>
        </div>
        <ol class="video-playlist">
          ${playlistHtml}
        </ol>
      </aside>
    </div>
  `;

  const videoEl = root.querySelector('#lecture-video-player');
  if (videoEl) {
    videoEl.playbackRate = savedSpeed;
    videoEl.addEventListener('ended', () => {
      if (autoPlayNext && nextVideo) {
        window.__huceAutoPlayVideo = true;
        navigate(`video/${nextVideo.id}`);
      }
    });
    if (window.__huceAutoPlayVideo) {
      window.__huceAutoPlayVideo = false;
      videoEl.play().catch(() => {});
    }
  }

  root.querySelectorAll('[data-video-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      savedSpeed = Number(btn.getAttribute('data-video-speed')) || 1;
      if (videoEl) videoEl.playbackRate = savedSpeed;
      root.querySelectorAll('[data-video-speed]').forEach((b) => {
        b.classList.toggle('btn-primary', Number(b.getAttribute('data-video-speed')) === savedSpeed);
      });
    });
  });

  root.querySelector('#chk-auto-next')?.addEventListener('change', (e) => {
    autoPlayNext = Boolean(e.target.checked);
  });

  root.querySelectorAll('[data-video-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(`video/${btn.getAttribute('data-video-pick')}`);
    });
  });

  root.querySelectorAll('[data-open-notes]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(`notes/${btn.getAttribute('data-open-notes')}`);
    });
  });

  root.querySelector('#btn-video-to-exam')?.addEventListener('click', () => {
    navigate('exam');
  });
}
