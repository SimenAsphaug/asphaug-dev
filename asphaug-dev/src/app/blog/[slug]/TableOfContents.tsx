'use client';

import { useEffect, useState } from 'react';

interface Heading {
  level: number;
  text: string;
  id: string;
}

interface TableOfContentsProps {
  headings: Heading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0% -35% 0%',
        threshold: 0
      }
    );

    // Observe all headings
    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  // Find the current parent section (H2) based on active heading
  const getCurrentParentId = () => {
    const activeIndex = headings.findIndex(h => h.id === activeId);
    if (activeIndex === -1) return null;

    const activeHeading = headings[activeIndex];
    
    // If current is H2, return its id
    if (activeHeading.level === 2) return activeHeading.id;
    
    // If current is H3 or H4, find the parent H2
    for (let i = activeIndex - 1; i >= 0; i--) {
      if (headings[i].level === 2) {
        return headings[i].id;
      }
    }
    
    return null;
  };

  const currentParentId = getCurrentParentId();

  if (headings.length === 0) {
    return null;
  }

  // Helper function to check if a subsection should be visible
  const shouldShowSubsection = (heading: Heading, index: number) => {
    if (heading.level === 2) return true; // Always show H2s
    
    // For H3 and H4, find their parent H2
    for (let i = index - 1; i >= 0; i--) {
      if (headings[i].level === 2) {
        return headings[i].id === currentParentId;
      }
    }
    
    return false;
  };

  return (
    <aside className="hidden pt-20 lg:col-span-3 lg:block">
      <nav aria-labelledby="contents" className="sticky top-8">
        <h2 id="contents" className="font-mono text-sm font-bold">Contents</h2>
        <ul className="mt-4 border-l border-rule">
          {headings.map((heading, index) => {
            if (!shouldShowSubsection(heading, index)) return null;
            const active = activeId === heading.id;

            return (
              <li key={index}>
                <a
                  href={`#${heading.id}`}
                  aria-current={active ? 'location' : undefined}
                  className={`-ml-px block border-l-2 py-1.5 text-sm transition-colors hover:text-accent ${
                    heading.level > 2 ? 'pl-8' : 'pl-4'
                  } ${active ? 'border-accent text-accent' : 'border-transparent text-muted'}`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
