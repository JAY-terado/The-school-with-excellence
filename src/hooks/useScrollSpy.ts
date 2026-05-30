import { useEffect, useState } from 'react';

export function useScrollSpy(ids: string[], offset = 120) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      // Find the current section
      let currentActive = activeId;
      
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;

        const { top, height } = element.getBoundingClientRect();
        const absoluteTop = top + window.scrollY;

        // Check if the scroll position is within the bounds of this section
        if (scrollPosition >= absoluteTop && scrollPosition < absoluteTop + height) {
          currentActive = id;
          break;
        }
      }

      if (currentActive !== activeId) {
        setActiveId(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call
    setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [ids, offset, activeId]);

  return activeId;
}
