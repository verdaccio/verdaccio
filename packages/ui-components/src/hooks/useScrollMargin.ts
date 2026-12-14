import type { RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';

/** Distance from the top of the document to `ref`, kept current across layout shifts. */
export function useScrollMargin(ref: RefObject<HTMLElement | null>): number {
  const [scrollMargin, setScrollMargin] = useState(0);

  // no dependency list: content above the list can change height at any render
  useLayoutEffect(() => {
    if (ref.current) {
      const next = Math.round(ref.current.getBoundingClientRect().top + window.scrollY);
      setScrollMargin((current) => (current === next ? current : next));
    }
  });

  return scrollMargin;
}
