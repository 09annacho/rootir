import { ARTICLES_DB } from '../data/articles.js';
import { escapeHtml, matchArticles } from './matcher.js';

/* =====================================================================
   2. STATE & LOCALSTORAGE PERSISTENCE
   ===================================================================== */
const STORAGE_KEY = 'self_archive_prototype_v1';

let state = {
  likedIds: [],
  savedIds: ['digital-stress'], // pre-seed 1 item so Archive isn't completely blank on first click
  notes: {}, // { articleId: "personal reflection text" }
  highlights: [
    {
      id: 'seed-h1',
      text: 'Take a 5-minute low-stimulation transition right after getting home.',
      source: 'Digital Stress'
    }
  ],
  memories: [
    {
      id: 'seed-m1',
      date: 'Sample entry',
      input: 'Came home around 4pm feeling a vague heaviness and scrolled without looking for anything.',
      articleId: 'digital-stress',
      naming: 'Digital Stress'
    }
  ]
};

// Ephemeral UI state
let currentInputText = '';
let matchedArticles = [];
let selectedArticleId = 'digital-stress';
let currentTopicFilter = 'All';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
    }
  } catch (e) {
    console.warn('Could not load localStorage state', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save localStorage state', e);
  }
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

/* =====================================================================
   3. NAVIGATION & HELPERS
   ===================================================================== */
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2100);
}

function openArchive(tab) {
  switchArchiveTab(tab || 'articles');
  goTo('screen-archive');
}

/* =====================================================================
   4. SCREEN 2: CHECK-IN & DETERMINISTIC MATCHER
   ===================================================================== */
function useSampleChip(btn, text) {
  document.querySelectorAll('#sample-chips .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('feeling-input').value = text;
}

function submitCheckIn() {
  const input = document.getElementById('feeling-input').value.trim();
  currentInputText = input || 'Feeling a vague heaviness after school and not quite sure why.';
  matchedArticles = matchArticles(currentInputText);
  selectedArticleId = matchedArticles[0].id;
  document.getElementById('clarify-drawer').classList.remove('open');
  renderMatchedArticles();
  goTo('screen-articles');
}

/* =====================================================================
   5. SCREEN 3: MATCHED ARTICLE LIST
   ===================================================================== */
function renderMatchedArticles() {
  const list = document.getElementById('matched-articles-list');
  list.innerHTML = matchedArticles.map(art => {
    const isLiked = state.likedIds.includes(art.id);
    const isSaved = state.savedIds.includes(art.id);
    const isSelected = selectedArticleId === art.id;
    return `
      <article class="article-card ${isSelected ? 'selected' : ''}" onclick="selectArticle('${art.id}')">
        <div class="article-meta">
          <span class="tag">${art.topic}</span>
          <span>${art.readTime}</span>
        </div>
        <div class="article-title">${art.title}</div>
        <p class="article-teaser">${art.teaser}</p>
        <div class="article-actions" onclick="event.stopPropagation()">
          <button class="icon-btn bordered ${isLiked ? 'active-heart' : ''}" onclick="toggleLike('${art.id}')" title="Relate to">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            ${isLiked ? 'Related' : 'Relate'}
          </button>
          <button class="icon-btn bordered ${isSaved ? 'active-save' : ''}" onclick="toggleSave('${art.id}')" title="Save to Archive">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            ${isSaved ? 'Saved' : 'Save'}
          </button>
          <button class="icon-btn bordered" style="margin-left: auto;" onclick="openArticleModal('${art.id}')" title="Read detail">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            Read
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function selectArticle(id) {
  selectedArticleId = id;
  renderMatchedArticles();
}

function toggleLike(id) {
  if (state.likedIds.includes(id)) {
    state.likedIds = state.likedIds.filter(x => x !== id);
  } else {
    state.likedIds.push(id);
    showToast('Marked as relatable');
  }
  saveState();
  renderMatchedArticles();
}

function toggleSave(id) {
  if (state.savedIds.includes(id)) {
    state.savedIds = state.savedIds.filter(x => x !== id);
    showToast('Removed from Archive');
  } else {
    state.savedIds.push(id);
    showToast('Saved to Archive');
  }
  saveState();
  renderMatchedArticles();
}

function toggleClarifyDrawer() {
  document.getElementById('clarify-drawer').classList.toggle('open');
}

function reMatchWithClarification() {
  const extra = document.getElementById('clarify-input').value.trim();
  if (!extra) return;
  currentInputText = currentInputText + ' ' + extra;
  document.getElementById('clarify-input').value = '';
  matchedArticles = matchArticles(currentInputText);
  selectedArticleId = matchedArticles[0].id;
  document.getElementById('clarify-drawer').classList.remove('open');
  renderMatchedArticles();
  showToast('Matches updated');
}

function openSelectedDetail() {
  renderDetailScreen(selectedArticleId);
  goTo('screen-detail');
}

/* =====================================================================
   6. SCREEN 4: PSYCHOLOGICAL REASONING & ACTIONS
   ===================================================================== */
function renderDetailScreen(articleId) {
  const art = ARTICLES_DB.find(a => a.id === articleId) || ARTICLES_DB[0];
  selectedArticleId = art.id;

  // SVG Donut Chart Calculation (radius = 22, circumference = ~138.23)
  const r = 22;
  const c = 2 * Math.PI * r;
  const dash = (art.demoStat.percent / 100) * c;

  const actionsHtml = art.actions.map((act, idx) => {
    const isHighlighted = state.highlights.some(h => h.text === act);
    return `
      <div class="action-item ${isHighlighted ? 'highlighted' : ''}" id="action-row-${idx}">
        <div class="action-text">${act}</div>
        <button class="highlight-btn" onclick="toggleHighlight('${art.id}', ${idx})">
          ${isHighlighted ? 'Remembered' : 'Highlight'}
        </button>
      </div>
    `;
  }).join('');

  document.getElementById('detail-content').innerHTML = `
    <div class="card">
      <span class="tag">${art.topic}</span>
      <div class="naming-title">${art.tag}</div>
      <p class="explanation-text">${art.reasoning}</p>
    </div>

    <div class="stats-widget">
      <svg width="58" height="58" viewBox="0 0 58 58" style="flex-shrink: 0;">
        <circle cx="29" cy="29" r="${r}" fill="none" stroke="#D1DAE2" stroke-width="7"/>
        <circle cx="29" cy="29" r="${r}" fill="none" stroke="#5B6B7C" stroke-width="7"
          stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}"
          transform="rotate(-90 29 29)" stroke-linecap="butt"/>
        <text x="29" y="33" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2B2A27">${art.demoStat.percent}%</text>
      </svg>
      <div class="stats-copy">
        <strong>~${art.demoStat.percent}%</strong> ${art.demoStat.label}
        <span class="stats-note">Sample placeholder data for prototype</span>
      </div>
    </div>

    <div class="card">
      <div class="eyebrow">Supporting Studies</div>
      ${art.studies.map(s => `
        <div class="study-item">
          <strong>${s.title}</strong>
          ${s.note}
        </div>
      `).join('')}
    </div>

    <div class="card">
      <div class="eyebrow">Actions &amp; Mindset Shifts</div>
      <p style="font-size: 12px; color: var(--ink-muted); margin-top: 2px;">Highlight any line to keep it in your Memories tab.</p>
      ${actionsHtml}
    </div>
  `;
}

function toggleHighlight(articleId, actionIdx) {
  const art = ARTICLES_DB.find(a => a.id === articleId);
  if (!art) return;
  const text = art.actions[actionIdx];
  const existingIdx = state.highlights.findIndex(h => h.text === text);

  if (existingIdx >= 0) {
    state.highlights.splice(existingIdx, 1);
    showToast('Highlight removed');
  } else {
    state.highlights.unshift({
      id: 'h-' + Date.now(),
      text,
      source: art.tag
    });
    showToast('Added to Highlights');
  }
  saveState();
  renderDetailScreen(articleId);
}

function saveCurrentInteraction() {
  const art = ARTICLES_DB.find(a => a.id === selectedArticleId) || ARTICLES_DB[0];
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  state.memories.unshift({
    id: 'm-' + Date.now(),
    date: today,
    input: currentInputText || 'Daily reflection check-in.',
    articleId: art.id,
    naming: art.tag
  });
  if (!state.savedIds.includes(art.id)) {
    state.savedIds.push(art.id);
  }
  saveState();
  showToast('Saved to your Journal');
}

/* =====================================================================
   7. SCREEN 5: ARCHIVE (ARTICLES & MEMORIES)
   ===================================================================== */
function switchArchiveTab(tab) {
  const isArticles = tab === 'articles';
  document.getElementById('tab-btn-articles').classList.toggle('active', isArticles);
  document.getElementById('tab-btn-memories').classList.toggle('active', !isArticles);
  document.getElementById('archive-articles-panel').style.display = isArticles ? 'block' : 'none';
  document.getElementById('archive-memories-panel').style.display = isArticles ? 'none' : 'block';

  if (isArticles) {
    renderArchiveArticles();
  } else {
    renderArchiveMemories();
  }
}

function setTopicFilter(topic) {
  currentTopicFilter = topic;
  renderArchiveArticles();
}

function renderArchiveArticles() {
  const topics = ['All', 'Digital Stress', 'Circadian', 'Hypervigilance', 'Overwhelm'];
  document.getElementById('topic-filters').innerHTML = topics.map(t => `
    <button class="chip ${currentTopicFilter === t ? 'active' : ''}" onclick="setTopicFilter('${t}')" style="white-space: nowrap;">${t}</button>
  `).join('');

  const combinedIds = Array.from(new Set([...state.savedIds, ...state.likedIds]));
  const items = ARTICLES_DB.filter(a => {
    const matchesSaved = combinedIds.includes(a.id);
    const matchesTopic = currentTopicFilter === 'All' || a.topic === currentTopicFilter;
    return matchesSaved && matchesTopic;
  });

  const listEl = document.getElementById('archive-articles-list');
  if (items.length === 0) {
    listEl.innerHTML = `<div class="empty-state">No saved articles in this topic yet.<br/>Bookmark or relate to an article after a check-in.</div>`;
    return;
  }

  listEl.innerHTML = items.map(art => {
    const noteVal = state.notes[art.id] || '';
    return `
      <div class="article-card" style="margin-bottom: 10px;">
        <div class="article-meta">
          <span class="tag">${art.topic}</span>
          <span>${art.readTime}</span>
        </div>
        <div class="article-title">${art.title}</div>
        <p class="article-teaser" style="margin-bottom: 10px;">${art.teaser}</p>
        <div class="article-actions">
          <button class="icon-btn bordered" onclick="toggleNoteBox('${art.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
            Notes
          </button>
          <button class="icon-btn bordered" style="margin-left: auto;" onclick="openArticleModal('${art.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            Detail
          </button>
        </div>
        <div class="note-box" id="note-box-${art.id}">
          <textarea class="note-input" id="note-input-${art.id}" placeholder="Write a personal reflection or your own example...">${escapeHtml(noteVal)}</textarea>
          <button class="btn btn-primary btn-sm" onclick="saveReflectionNote('${art.id}')">Save note</button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleNoteBox(articleId) {
  const box = document.getElementById('note-box-' + articleId);
  if (box) box.classList.toggle('open');
}

function saveReflectionNote(articleId) {
  const val = document.getElementById('note-input-' + articleId).value;
  state.notes[articleId] = val;
  saveState();
  showToast('Reflection note saved');
}

function renderArchiveMemories() {
  const interEl = document.getElementById('archive-interactions-list');
  if (state.memories.length === 0) {
    interEl.innerHTML = `<div class="empty-state">No saved interactions yet.</div>`;
  } else {
    interEl.innerHTML = state.memories.map(m => `
      <div class="memory-entry">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span class="tag">${m.naming}</span>
          <span style="font-size: 11px; color: var(--ink-muted);">${m.date}</span>
        </div>
        <p style="font-size: 13px; color: var(--ink-secondary); line-height: 1.5;">"${escapeHtml(m.input)}"</p>
      </div>
    `).join('');
  }

  const hiEl = document.getElementById('archive-highlights-list');
  if (state.highlights.length === 0) {
    hiEl.innerHTML = `<div class="empty-state">No highlighted phrases yet.<br/>Tap "Highlight" on any action step in Screen 4.</div>`;
  } else {
    hiEl.innerHTML = state.highlights.map(h => `
      <div class="highlight-chip-card">
        <div>
          <div style="margin-bottom: 3px;">${escapeHtml(h.text)}</div>
          <span style="font-size: 10.5px; color: var(--ink-muted);">${h.source}</span>
        </div>
        <button class="icon-btn" style="padding: 2px 6px; font-size: 11px;" onclick="removeHighlight('${h.id}')" title="Remove">&times;</button>
      </div>
    `).join('');
  }
}

function removeHighlight(id) {
  state.highlights = state.highlights.filter(h => h.id !== id);
  saveState();
  renderArchiveMemories();
}

/* =====================================================================
   8. MODAL POP-UP (+)
   ===================================================================== */
function openArticleModal(articleId) {
  const art = ARTICLES_DB.find(a => a.id === articleId);
  if (!art) return;
  document.getElementById('modal-tag').textContent = art.topic + ' · ' + art.readTime;
  document.getElementById('modal-title').textContent = art.title;
  document.getElementById('modal-body').innerHTML = `
    ${art.popupBody}
    <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border); display: flex; gap: 8px;">
      <button class="btn btn-sage btn-sm" style="flex: 1;" onclick="closeModal(); renderDetailScreen('${art.id}'); goTo('screen-detail');">See reasoning &amp; actions</button>
    </div>
  `;
  document.getElementById('article-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('article-modal').classList.remove('open');
}

function closeModalOnBackdrop(e) {
  if (e.target.id === 'article-modal') closeModal();
}

// Expose handlers used by inline onclick attributes in HTML and templates
Object.assign(window, {
  resetDemoData,
  goTo,
  openArchive,
  useSampleChip,
  submitCheckIn,
  selectArticle,
  toggleLike,
  toggleSave,
  toggleClarifyDrawer,
  reMatchWithClarification,
  openSelectedDetail,
  renderDetailScreen,
  toggleHighlight,
  saveCurrentInteraction,
  switchArchiveTab,
  setTopicFilter,
  toggleNoteBox,
  saveReflectionNote,
  removeHighlight,
  openArticleModal,
  closeModal,
  closeModalOnBackdrop
});

// Boot
loadState();
