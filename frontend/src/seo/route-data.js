// How the browser gets a page's data without downloading every other page's.
// The build writes each page's route into its HTML (first visit) and into a data.json
// next to it (fetched on an in-site click).
import { normalizePath } from './head.js';

export const loadRoute = import.meta.env.DEV
  ? async (path) => (await import('./meta.js')).resolveRoute(path)
  : async (path) => {
      const res = await fetch(`${path}data.json`);
      if (!res.ok) throw new Error(`${path}: ${res.status}`);
      return res.json();
    };

// The path is the address the visitor is on: a 404 page is served at any address.
export const routeFromHtml = () => {
  const el = document.getElementById('page-data');
  return el && { ...JSON.parse(el.textContent), path: normalizePath(window.location.pathname) };
};
