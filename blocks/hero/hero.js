import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Decorates the hero block.
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const [imageRow, contentRow] = rows;

  // 1. Extract and optimize the hero image (eager load for above-the-fold LCP)
  const picture = imageRow?.querySelector('picture');
  const img = picture?.querySelector('img');
  let optimizedPicture = null;

  if (img) {
    optimizedPicture = createOptimizedPicture(
      img.src,
      img.alt || 'Hero banner',
      true, // eager = true since hero is above the fold
      [{ media: '(min-width: 600px)', width: '2000' }, { width: '750' }],
    );
  }

  // 2. Extract text content and CTAs
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'hero-content';

  if (contentRow) {
    const innerContent = contentRow.querySelector('div');
    if (innerContent) {
      contentWrapper.append(...innerContent.childNodes);
    }
  }

  // Add semantic classes to heading and CTA links
  const heading = contentWrapper.querySelector('h1, h2');
  if (heading) heading.classList.add('hero-title');

  contentWrapper.querySelectorAll('a').forEach((link) => {
    link.classList.add('button', 'hero-cta');
  });

  // 3. Rebuild clean block DOM
  block.textContent = '';

  if (optimizedPicture) {
    const mediaWrapper = document.createElement('div');
    mediaWrapper.className = 'hero-media';
    mediaWrapper.append(optimizedPicture);
    block.append(mediaWrapper);
  }

  block.append(contentWrapper);
}
