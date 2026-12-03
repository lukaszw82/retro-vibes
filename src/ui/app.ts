import type { Ownership, Platform, Title } from '../domain/types';
import { formatTitleHash, parseTitleHash } from '../routing/hashRoute';
import { applyTheme, isThemeId, loadInitialTheme } from '../theme/themes';
import { renderMuseum, type MuseumUiState } from './render';

interface HistoryState {
  fromShelf?: boolean;
  slug?: string;
}

export function mountMuseumApp(root: HTMLElement, titles: readonly Title[]): void {
  const initialTheme = loadInitialTheme();
  applyTheme(initialTheme, false);

  const state: MuseumUiState = {
    platform: 'ALL',
    ownership: 'ALL',
    query: '',
    selectedSlug: parseTitleHash(window.location.hash),
    selectedCopyBySlug: {},
    selectedPhotoByCopy: {},
    flippedBySlug: {},
    activeTheme: initialTheme,
    themeMenuOpen: false,
  };

  function syncBodyLock(): void {
    const hasValidSelection = Boolean(
      state.selectedSlug && titles.some((t) => t.slug === state.selectedSlug)
    );
    document.body.classList.toggle('has-open-detail', hasValidSelection);
  }

  function render(): void {
    const active = document.activeElement as HTMLInputElement | null;
    const isSearchFocused = active?.dataset.action === 'search';
    const selStart = isSearchFocused ? active.selectionStart : null;
    const selEnd = isSearchFocused ? active.selectionEnd : null;

    root.innerHTML = renderMuseum(titles, state);
    syncBodyLock();

    if (isSearchFocused) {
      const nextSearch = root.querySelector<HTMLInputElement>('[data-action="search"]');
      if (nextSearch) {
        nextSearch.focus();
        if (selStart !== null && selEnd !== null) {
          nextSearch.setSelectionRange(selStart, selEnd);
        }
      }
    }
  }

  function openTitle(slug: string): void {
    const hash = formatTitleHash(slug);
    if (!state.selectedSlug) {
      window.history.pushState({ fromShelf: true, slug } satisfies HistoryState, '', hash);
    } else {
      window.history.replaceState(window.history.state, '', hash);
    }

    state.selectedSlug = slug;
    render();
  }

  function closeToShelf(): void {
    const historyState = window.history.state as HistoryState | null;
    if (historyState?.fromShelf) {
      window.history.back();
      return;
    }

    const baseUrl = `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, '', baseUrl);
    state.selectedSlug = null;
    render();
  }

  root.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const actionEl = target.closest<HTMLElement>('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    if (
      action === 'go-back' &&
      target.closest('[data-stop-propagation="true"]') &&
      actionEl !== target
    ) {
      return;
    }

    switch (action) {
      case 'set-platform':
        state.platform = (actionEl.dataset.value as Platform | 'ALL') ?? 'ALL';
        render();
        break;
      case 'set-ownership':
        state.ownership = (actionEl.dataset.value as Ownership | 'ALL') ?? 'ALL';
        render();
        break;
      case 'open-title': {
        const slug = actionEl.dataset.slug;
        if (slug) openTitle(slug);
        break;
      }
      case 'go-back':
        closeToShelf();
        break;
      case 'select-copy': {
        const slug = actionEl.dataset.slug;
        const copyId = actionEl.dataset.copyId;
        if (slug && copyId) {
          state.selectedCopyBySlug[slug] = copyId;
          render();
        }
        break;
      }
      case 'select-photo': {
        const copyId = actionEl.dataset.copyId;
        const index = Number(actionEl.dataset.index ?? 0);
        if (copyId && !Number.isNaN(index)) {
          state.selectedPhotoByCopy[copyId] = index;
          render();
        }
        break;
      }
      case 'flip-layout': {
        const slug = actionEl.dataset.slug;
        if (slug) {
          state.flippedBySlug[slug] = !state.flippedBySlug[slug];
          render();
        }
        break;
      }
      case 'toggle-theme-menu':
        state.themeMenuOpen = !state.themeMenuOpen;
        render();
        break;
      case 'select-theme': {
        const value = actionEl.dataset.value;
        if (isThemeId(value)) {
          state.activeTheme = value;
          state.themeMenuOpen = false;
          applyTheme(value, true);
          render();
        }
        break;
      }
    }
  });

  document.addEventListener('click', (event) => {
    if (!state.themeMenuOpen) return;
    const target = event.target as HTMLElement;
    if (!target.closest('[data-theme-picker="true"]')) {
      state.themeMenuOpen = false;
      render();
    }
  });

  root.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.dataset.action === 'search') {
      state.query = target.value;
      render();
    }
  });

  window.addEventListener('popstate', () => {
    state.selectedSlug = parseTitleHash(window.location.hash);
    render();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (state.themeMenuOpen) {
        state.themeMenuOpen = false;
        render();
        return;
      }
      if (state.selectedSlug) {
        closeToShelf();
      }
    }
  });

  render();
}
