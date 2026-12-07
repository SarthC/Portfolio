/**
 * Global Scroll-Triggered Typewriter & Progressive Reveal
 *
 * - Immediately triggers for elements already in or above the viewport on load.
 * - Uses IntersectionObserver + scroll fallback so no element can ever stay hidden.
 * - Excludes <nav>, <canvas>, <button>, <a>, <svg>, and .fixed modal overlays.
 */

const TEXT_SELECTOR = 'main h1, main h2, main h3, main h4, main p, main li, main .section-eyebrow, footer p';
const BOX_SELECTOR = 'main img:not(.no-reveal)';

function isExcluded(el: Element): boolean {
  return Boolean(
    el.closest('nav, .fixed, button, a, svg, canvas, .no-typewriter')
  );
}

function getTextNodes(root: Element): { node: Text; fullText: string }[] {
  const nodes: { node: Text; fullText: string }[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const parentEl = textNode.parentElement;
    if (
      parentEl &&
      !parentEl.closest('button, a, svg, script, style') &&
      textNode.nodeValue &&
      textNode.nodeValue.trim().length > 0
    ) {
      nodes.push({ node: textNode, fullText: textNode.nodeValue });
    }
    current = walker.nextNode();
  }
  return nodes;
}

function typeElement(el: HTMLElement) {
  if (el.dataset.typed === 'true' || el.dataset.typing === 'true') return;

  const entries = getTextNodes(el);
  if (entries.length === 0) {
    el.dataset.typed = 'true';
    el.style.opacity = '1';
    return;
  }

  const measuredHeight = el.getBoundingClientRect().height;
  if (measuredHeight > 0) {
    el.style.minHeight = `${measuredHeight}px`;
  }

  el.dataset.typing = 'true';
  el.classList.add('is-typing');
  el.style.opacity = '1';

  const totalChars = entries.reduce((sum, e) => sum + e.fullText.length, 0);
  const targetFrames = Math.min(48, Math.max(16, Math.round(totalChars / 4)));
  const charsPerFrame = Math.max(1, Math.ceil(totalChars / targetFrames));

  for (const entry of entries) {
    entry.node.nodeValue = '';
  }

  let revealed = 0;

  const step = () => {
    revealed = Math.min(totalChars, revealed + charsPerFrame);
    let remaining = revealed;

    for (const entry of entries) {
      const len = entry.fullText.length;
      if (remaining >= len) {
        entry.node.nodeValue = entry.fullText;
        remaining -= len;
      } else if (remaining > 0) {
        entry.node.nodeValue = entry.fullText.slice(0, remaining);
        remaining = 0;
      } else {
        entry.node.nodeValue = '';
      }
    }

    if (revealed < totalChars) {
      requestAnimationFrame(step);
    } else {
      el.classList.remove('is-typing');
      delete el.dataset.typing;
      el.dataset.typed = 'true';
      el.style.minHeight = '';
    }
  };

  requestAnimationFrame(step);
}

function isInOrAboveViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.top <= window.innerHeight * 0.96;
}

export function initScrollTypewriter(): () => void {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return () => {};

  const pendingTexts = new Set<HTMLElement>();
  const pendingBoxes = new Set<HTMLElement>();

  const revealVisible = () => {
    pendingTexts.forEach((el) => {
      if (!el.isConnected) {
        pendingTexts.delete(el);
        return;
      }
      if (isInOrAboveViewport(el)) {
        pendingTexts.delete(el);
        textObserver.unobserve(el);
        typeElement(el);
      }
    });

    pendingBoxes.forEach((el) => {
      if (!el.isConnected) {
        pendingBoxes.delete(el);
        return;
      }
      if (isInOrAboveViewport(el)) {
        pendingBoxes.delete(el);
        boxObserver.unobserve(el);
        el.classList.add('reveal-visible');
      }
    });
  };

  const textObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          pendingTexts.delete(el);
          textObserver.unobserve(el);
          typeElement(el);
        }
      });
    },
    { threshold: 0 }
  );

  const boxObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          pendingBoxes.delete(el);
          boxObserver.unobserve(el);
          el.classList.add('reveal-visible');
        }
      });
    },
    { threshold: 0 }
  );

  const registerElements = (scope: ParentNode) => {
    scope.querySelectorAll(TEXT_SELECTOR).forEach((node) => {
      const el = node as HTMLElement;
      if (
        el.dataset.scrollRegistered === 'true' ||
        el.dataset.typed === 'true' ||
        isExcluded(el)
      ) {
        return;
      }
      if (el.querySelector('h1, h2, h3, h4, p, li')) return;

      el.dataset.scrollRegistered = 'true';

      if (isInOrAboveViewport(el)) {
        typeElement(el);
      } else {
        pendingTexts.add(el);
        textObserver.observe(el);
      }
    });

    scope.querySelectorAll(BOX_SELECTOR).forEach((node) => {
      const el = node as HTMLElement;
      if (el.dataset.boxRegistered === 'true' || isExcluded(el)) return;
      el.dataset.boxRegistered = 'true';
      el.classList.add('reveal-element');

      if (isInOrAboveViewport(el)) {
        requestAnimationFrame(() => el.classList.add('reveal-visible'));
      } else {
        pendingBoxes.add(el);
        boxObserver.observe(el);
      }
    });
  };

  registerElements(document);

  document.addEventListener('scroll', revealVisible, { passive: true, capture: true });
  window.addEventListener('resize', revealVisible, { passive: true });

  const mainEl = document.querySelector('main');
  let mutationObserver: MutationObserver | null = null;
  if (mainEl) {
    mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((added) => {
          if (added instanceof HTMLElement && !added.closest('.fixed')) {
            registerElements(added);
          }
        });
      }
    });
    mutationObserver.observe(mainEl, { childList: true, subtree: true });
  }

  return () => {
    textObserver.disconnect();
    boxObserver.disconnect();
    mutationObserver?.disconnect();
    document.removeEventListener('scroll', revealVisible, { capture: true });
    window.removeEventListener('resize', revealVisible);
  };
}
