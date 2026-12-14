/**
 * Accessible client-side filtering for card grids.
 *
 * Markup contract:
 *   <div data-filter-root>
 *     <div data-filter-group="sector">  <button data-filter-value="all" aria-pressed="true"> …
 *     <p data-filter-status aria-live="polite"></p>
 *     <div> <article data-filter-item data-sector="…" data-outcome="…"> … </div>
 *     <div data-filter-empty hidden>…</div>
 *   </div>
 *
 * Filter state is mirrored in the URL query string (e.g. ?sector=marketing) so
 * filtered views can be shared and survive reloads. Without JavaScript every
 * item stays visible.
 */
export function initFilters(root: HTMLElement) {
  const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-filter-group]'));
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-filter-item]'));
  const status = root.querySelector<HTMLElement>('[data-filter-status]');
  const empty = root.querySelector<HTMLElement>('[data-filter-empty]');
  const noun = root.dataset.filterNoun ?? 'items';
  const state: Record<string, string> = {};

  const params = new URLSearchParams(location.search);
  for (const g of groups) {
    const key = g.dataset.filterGroup!;
    const fromUrl = params.get(key);
    const valid = g.querySelector(`[data-filter-value="${CSS.escape(fromUrl ?? '')}"]`);
    state[key] = fromUrl && valid ? fromUrl : 'all';
  }

  const apply = (updateUrl: boolean) => {
    let shown = 0;
    for (const item of items) {
      const match = Object.entries(state).every(
        ([key, val]) => val === 'all' || item.dataset[key] === val,
      );
      item.hidden = !match;
      if (match) shown++;
    }
    for (const g of groups) {
      const key = g.dataset.filterGroup!;
      g.querySelectorAll<HTMLButtonElement>('[data-filter-value]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.filterValue === state[key])),
      );
    }
    if (status) status.textContent = `Showing ${shown} of ${items.length} ${noun}`;
    if (empty) empty.hidden = shown !== 0;

    if (updateUrl) {
      const q = new URLSearchParams();
      for (const [k, v] of Object.entries(state)) if (v !== 'all') q.set(k, v);
      const qs = q.toString();
      history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
    }
  };

  for (const g of groups) {
    g.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter-value]');
      if (!btn) return;
      state[g.dataset.filterGroup!] = btn.dataset.filterValue!;
      apply(true);
    });
  }

  root.querySelector<HTMLButtonElement>('[data-filter-reset]')?.addEventListener('click', () => {
    for (const k of Object.keys(state)) state[k] = 'all';
    apply(true);
  });

  root.classList.add('is-enhanced');
  apply(false);
}
