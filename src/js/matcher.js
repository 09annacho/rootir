import { ARTICLES_DB } from '../data/articles.js';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function matchArticles(text, articles = ARTICLES_DB) {
  const lower = String(text).toLowerCase();
  const scored = articles.map(article => {
    let score = 0;
    article.keywords.forEach(kw => {
      if (lower.includes(kw)) score += 1;
    });
    return { article, score };
  });

  scored.sort((a, b) => b.score - a.score);
  // Always return top 3 articles so the wireframe carousel feels full
  return scored.slice(0, 3).map(s => s.article);
}
