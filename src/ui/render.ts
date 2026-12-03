import {
  filterTitles,
  getCollectionStats,
  getOwnedPlatforms,
  resolveActiveCopy,
  type CatalogFilter,
} from '../domain/catalog';
import { PLATFORM_META, type Copy, type Photo, type Title } from '../domain/types';
import { resolveMediaUrl } from '../routing/hashRoute';
import { getThemeDefinition, THEMES, type ThemeId } from '../theme/themes';
import { createFallbackCover } from './fallbackCover';

export interface MuseumUiState extends CatalogFilter {
  selectedSlug: string | null;
  selectedCopyBySlug: Record<string, string>;
  selectedPhotoByCopy: Record<string, number>;
  flippedBySlug: Record<string, boolean>;
  activeTheme: ThemeId;
  themeMenuOpen: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveCopyPhotos(title: Title, copy: Copy): Photo[] {
  if (copy.photos && copy.photos.length > 0) {
    return copy.photos.map((photo) => ({
      src: resolveMediaUrl(photo.src),
      caption: photo.caption,
    }));
  }
  return [
    {
      src: createFallbackCover({
        title: title.name,
        platform: copy.platform,
        ownership: copy.ownership,
      }),
      caption: `${copy.platform} (${copy.ownership === 'physical' ? 'Physical' : 'Digital License'})`,
    },
  ];
}

function clampPhotoIndex(photos: Photo[], desired: number | undefined): number {
  const index = desired ?? 0;
  return Math.max(0, Math.min(index, photos.length - 1));
}

export function renderMuseum(titles: readonly Title[], state: MuseumUiState): string {
  const stats = getCollectionStats(titles);
  const platforms = getOwnedPlatforms(titles);
  const filtered = filterTitles(titles, state);

  const selectedTitle = state.selectedSlug
    ? (titles.find((t) => t.slug === state.selectedSlug) ?? null)
    : null;

  return `
    <div class="museum-shell ${selectedTitle ? 'has-selection' : ''}">
      <header class="museum-header">
        <div class="header-inner">
          <div class="brand-block">
            <div class="retro-stripe" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <div>
              <h1 class="brand-title">RETRO VIBES</h1>
              <p class="brand-stats">${stats.physicalCopies} PHYSICAL · ${stats.digitalLicenses} DIGITAL</p>
            </div>
          </div>

          ${renderThemePicker(state.activeTheme, state.themeMenuOpen)}

          <label class="search-wrap">
            <span class="sr-only">Search games</span>
            <input
              type="search"
              class="search-input"
              placeholder="Search games..."
              value="${escapeHtml(state.query)}"
              data-action="search"
            />
          </label>
        </div>

        <div class="wing-bar">
          <div class="wing-bar-inner">
            <div class="wing-scroll" role="tablist" aria-label="Platforms">
              <button
                type="button"
                role="tab"
                aria-selected="${state.platform === 'ALL'}"
                class="wing-chip ${state.platform === 'ALL' ? 'is-active' : ''}"
                data-action="set-platform"
                data-value="ALL"
              >
                All <em>${stats.totalTitles}</em>
              </button>
              ${platforms
                .map((platform) => {
                  const meta = PLATFORM_META[platform];
                  const count = stats.titlesByPlatform[platform] ?? 0;
                  return `
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${state.platform === platform}"
                      class="wing-chip ${state.platform === platform ? 'is-active' : ''}"
                      style="--plat-accent: ${meta.accent}"
                      data-action="set-platform"
                      data-value="${escapeHtml(platform)}"
                    >
                      <i class="wing-dot"></i>${escapeHtml(meta.shortName)} <em>${count}</em>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="ownership-row">
              <div class="ownership-group" role="group" aria-label="Ownership filter">
                ${(['ALL', 'physical', 'digital'] as const)
                  .map(
                    (ownership) => `
                  <button
                    type="button"
                    class="ownership-btn ${state.ownership === ownership ? 'is-active' : ''}"
                    data-action="set-ownership"
                    data-value="${ownership}"
                  >
                    ${ownership === 'ALL' ? 'All Formats' : ownership === 'physical' ? '● Physical' : '◇ Digital'}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <span class="shown-count">${filtered.length} shown</span>
            </div>
          </div>
        </div>
      </header>

      <main class="museum-main" aria-label="Game collection">
        <div class="collection-meta">
          <span>MY SHELF (${filtered.length})</span>
          <span class="collection-hint">Solid = Physical · Dashed = Digital</span>
        </div>

        ${
          filtered.length === 0
            ? `<div class="empty-state">No titles match this filter.</div>`
            : `
          <div class="collection-grid">
            ${filtered
              .map((title) => {
                const activeCopy = resolveActiveCopy(title, {
                  selectedCopyId: state.selectedCopyBySlug[title.slug],
                  platform: state.platform,
                  ownership: state.ownership,
                });
                const meta = PLATFORM_META[activeCopy.platform];
                const cover = resolveCopyPhotos(title, activeCopy)[0];
                const hasPhysical = title.copies.some((copy) => copy.ownership === 'physical');
                const compactCopyLine = title.copies
                  .map(
                    (copy) =>
                      `${escapeHtml(PLATFORM_META[copy.platform].shortName)} ${copy.ownership === 'physical' ? '●' : '◇'}`
                  )
                  .join(' · ');

                return `
                  <button
                    type="button"
                    class="shelf-item ${hasPhysical ? 'is-physical' : 'is-digital-only'}"
                    style="--plat-accent: ${meta.accent}"
                    data-action="open-title"
                    data-slug="${escapeHtml(title.slug)}"
                  >
                    <div class="item-cover">
                      <img src="${cover.src}" alt="${escapeHtml(title.name)}" loading="lazy" />
                      ${title.releaseYear ? `<span class="item-cover-year">${title.releaseYear}</span>` : ''}
                    </div>

                    <div class="item-body">
                      <div class="item-row-main">
                        <strong class="item-title">${escapeHtml(title.name)}</strong>
                        <span class="item-compact-copies">${compactCopyLine}</span>
                      </div>
                      ${title.releaseYear ? `<span class="item-compact-year">${title.releaseYear}</span>` : ''}

                      <div class="item-badges">
                        ${title.copies
                          .map((copy) => {
                            const cm = PLATFORM_META[copy.platform];
                            return `<i class="copy-badge copy-badge-${copy.ownership}" style="--plat-accent:${cm.accent}">${escapeHtml(cm.shortName)} · ${copy.ownership === 'physical' ? 'PHYS' : 'DIGI'}</i>`;
                          })
                          .join('')}
                      </div>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        `
        }
      </main>

      ${selectedTitle ? renderDetailOverlay(selectedTitle, state) : ''}
    </div>
  `;
}

function renderThemePicker(activeTheme: ThemeId, isOpen: boolean): string {
  const active = getThemeDefinition(activeTheme);
  return `
    <div class="theme-picker" data-theme-picker="true">
      <button
        type="button"
        class="theme-trigger"
        aria-haspopup="listbox"
        aria-expanded="${isOpen}"
        aria-label="Theme: ${escapeHtml(active.name)}"
        data-action="toggle-theme-menu"
      >
        <span class="theme-swatches" aria-hidden="true">
          ${active.swatches.map((color) => `<span style="background:${color}"></span>`).join('')}
        </span>
        <span>${escapeHtml(active.shortName)}</span>
        <span class="theme-chevron" aria-hidden="true">${isOpen ? '▴' : '▾'}</span>
      </button>

      ${
        isOpen
          ? `
        <div class="theme-popover" role="listbox" aria-label="Choose theme">
          ${THEMES.map((theme) => {
            const isSelected = theme.id === activeTheme;
            return `
              <button
                type="button"
                role="option"
                aria-selected="${isSelected}"
                class="theme-option ${isSelected ? 'is-active' : ''}"
                data-action="select-theme"
                data-value="${theme.id}"
              >
                <span class="theme-swatches" aria-hidden="true">
                  ${theme.swatches.map((color) => `<span style="background:${color}"></span>`).join('')}
                </span>
                <span class="theme-option-copy">
                  <span class="theme-option-name">${escapeHtml(theme.name)}</span>
                  <span class="theme-option-tagline">${escapeHtml(theme.tagline)}</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      `
          : ''
      }
    </div>
  `;
}

function renderDetailOverlay(title: Title, state: MuseumUiState): string {
  const activeCopy = resolveActiveCopy(title, {
    selectedCopyId: state.selectedCopyBySlug[title.slug],
    platform: state.platform,
    ownership: state.ownership,
  });
  const photos = resolveCopyPhotos(title, activeCopy);
  const photoIndex = clampPhotoIndex(photos, state.selectedPhotoByCopy[activeCopy.id]);
  const activePhoto = photos[photoIndex];
  const meta = PLATFORM_META[activeCopy.platform];
  const isFlipped = Boolean(state.flippedBySlug[title.slug]);

  return `
    <div class="detail-backdrop" data-action="go-back">
      <div
        class="detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="${escapeHtml(title.name)}"
        data-stop-propagation="true"
      >
        <div class="detail-topbar">
          <button type="button" class="back-btn" data-action="go-back">
            ← Back
          </button>
          <span class="detail-topbar-meta">
            ${escapeHtml(meta.shortName)}${title.releaseYear ? ` · ${title.releaseYear}` : ''}
          </span>
        </div>

        <article class="detail-card ${isFlipped ? 'is-flipped' : ''}">
          <div class="detail-top">
            <div>
              <span class="detail-eyebrow">#title/${escapeHtml(title.slug)}${title.releaseYear ? ` · ${title.releaseYear}` : ''}</span>
              <h2 class="detail-title">${escapeHtml(title.name)}</h2>
            </div>

            <button
              type="button"
              class="layout-flip-btn"
              data-action="flip-layout"
              data-slug="${escapeHtml(title.slug)}"
            >
              ⇄ ${isFlipped ? 'Text Left' : 'Photo Left'}
            </button>
          </div>

          <div class="copy-tabs" role="tablist" aria-label="Owned copies">
            ${title.copies
              .map((copy) => {
                const m = PLATFORM_META[copy.platform];
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${copy.id === activeCopy.id}"
                    class="copy-tab ${copy.id === activeCopy.id ? 'is-active' : ''}"
                    style="--plat-accent: ${m.accent}"
                    data-action="select-copy"
                    data-slug="${escapeHtml(title.slug)}"
                    data-copy-id="${escapeHtml(copy.id)}"
                  >
                    <strong>${escapeHtml(copy.platform)}</strong>
                    <span>${copy.ownership === 'physical' ? 'PHYSICAL COPY' : 'DIGITAL LICENSE'}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="detail-split">
            <div class="detail-media">
              <div class="photo-frame">
                <img src="${activePhoto.src}" alt="${escapeHtml(activePhoto.caption ?? title.name)}" />
              </div>
              ${
                activePhoto.caption
                  ? `<p class="photo-caption">${escapeHtml(activePhoto.caption)}</p>`
                  : ''
              }
              ${
                photos.length > 1
                  ? `
                <div class="photo-thumbs">
                  ${photos
                    .map(
                      (photo, index) => `
                    <button
                      type="button"
                      class="photo-thumb ${index === photoIndex ? 'is-active' : ''}"
                      data-action="select-photo"
                      data-copy-id="${escapeHtml(activeCopy.id)}"
                      data-index="${index}"
                    >
                      <img src="${photo.src}" alt="${escapeHtml(photo.caption ?? `Photo ${index + 1}`)}" />
                    </button>
                  `
                    )
                    .join('')}
                </div>
              `
                  : ''
              }
            </div>

            <div class="detail-info">
              <div class="ownership-plaque ownership-plaque-${activeCopy.ownership}" style="--plat-accent: ${meta.accent}">
                <div class="plaque-badge">
                  ${activeCopy.ownership === 'physical' ? '● PHYSICAL ARTIFACT' : '◇ DIGITAL LICENSE ONLY'}
                </div>
                ${activeCopy.note ? `<p class="plaque-note">${escapeHtml(activeCopy.note)}</p>` : ''}
              </div>

              ${
                title.description
                  ? `
                <div class="detail-section">
                  <h3>ABOUT THE GAME</h3>
                  <p>${escapeHtml(title.description)}</p>
                </div>
              `
                  : ''
              }

              ${
                title.thoughts
                  ? `
                <div class="detail-section thoughts-box">
                  <h3>MY FEELINGS</h3>
                  <p>“${escapeHtml(title.thoughts)}”</p>
                </div>
              `
                  : ''
              }
            </div>
          </div>
        </article>
      </div>
    </div>
  `;
}
