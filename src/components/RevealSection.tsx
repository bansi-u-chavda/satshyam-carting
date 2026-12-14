import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  immediate?: boolean;
}

export function RevealSection({
  children,
  id,
  className = '',
  immediate = false,
}: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || visible) {
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, visible]);

  return (
    <section
      ref={ref}
      id={id}
      className={`scroll-mt-16 sm:scroll-mt-20 reveal-block ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}
