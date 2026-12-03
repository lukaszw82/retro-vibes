import type { Ownership, Platform, Title } from '../domain/types';
import { formatTitleHash, parseTitleHash } from '../routing/hashRoute';
import { renderMuseum, type MuseumUiState } from './render';

interface HistoryState {
  fromShelf?: boolean;
  slug?: string;
}

const MOBILE_BREAKPOINT_PX = 960;

export function mountMuseumApp(root: HTMLElement, titles: readonly Title[]): void {
  const state: MuseumUiState = {
    platform: 'ALL',
    ownership: 'ALL',
    query: '',
    selectedSlug: parseTitleHash(window.location.hash),
    selectedCopyBySlug: {},
    selectedPhotoByCopy: {},
    flippedBySlug: {},
  };

  let savedShelfScrollY = 0;

  function render(): void {
    const active = document.activeElement as HTMLInputElement | null;
    const isSearchFocused = active?.dataset.action === 'search';
    const selStart = isSearchFocused ? active.selectionStart : null;
    const selEnd = isSearchFocused ? active.selectionEnd : null;

    root.innerHTML = renderMuseum(titles, state);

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
    const isMobile = window.innerWidth < MOBILE_BREAKPOINT_PX;
    if (!state.selectedSlug) {
      savedShelfScrollY = window.scrollY;
    }

    const hash = formatTitleHash(slug);
    if (isMobile && !state.selectedSlug) {
      window.history.pushState({ fromShelf: true, slug } satisfies HistoryState, '', hash);
    } else {
      window.history.replaceState(window.history.state, '', hash);
    }

    state.selectedSlug = slug;
    render();

    if (isMobile) {
      window.scrollTo(0, 0);
    }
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

    if (window.innerWidth < MOBILE_BREAKPOINT_PX) {
      window.scrollTo(0, savedShelfScrollY);
    }
  }

  root.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const actionEl = target.closest<HTMLElement>('[data-action]');
    if (!actionEl) return;

    switch (actionEl.dataset.action) {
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
    const nextSlug = parseTitleHash(window.location.hash);
    const wasSelected = Boolean(state.selectedSlug);
    state.selectedSlug = nextSlug;
    render();
    if (wasSelected && !nextSlug && window.innerWidth < MOBILE_BREAKPOINT_PX) {
      window.scrollTo(0, savedShelfScrollY);
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.selectedSlug && window.innerWidth < MOBILE_BREAKPOINT_PX) {
      closeToShelf();
    }
  });

  render();
}
