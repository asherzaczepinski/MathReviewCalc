"use client";

import { useEffect, useRef, useState } from "react";

export type TocGroup = { title?: string; href?: string; items: { id: string; num?: string; label: string }[] };

// Sticky side index that highlights the section you're currently reading.
// With `collapse`, only the group you're in lists its items, so the index fits on screen.
export function Toc({ groups, collapse = false }: { groups: TocGroup[]; collapse?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ids = groups.flatMap((g) => g.items.map((i) => i.id));
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      // At the very bottom, the last section wins even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [groups]);

  // Keep the highlighted entry visible inside the (separately scrolling) index.
  useEffect(() => {
    const box = ref.current;
    const link = box?.querySelector<HTMLElement>(`a[data-id="${active}"]`);
    if (!box || !link) return;
    const top = link.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 40 || top > box.scrollTop + box.clientHeight - 60)
      box.scrollTop = top - box.clientHeight / 3;
  }, [active]);

  return (
    <aside className="toc" ref={ref}>
      {groups.map((g, gi) => (
        <div key={gi} className={`toc-group ${collapse ? "collapsible" : ""}`}>
          {g.title && (
            <p className="mini">{g.href ? <a href={g.href}>{g.title}</a> : g.title}</p>
          )}
          <ol hidden={collapse && !g.items.some((i) => i.id === active)}>
            {g.items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} data-id={i.id} className={active === i.id ? "on" : ""}>
                  {i.num && <span>{i.num}</span>} {i.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </aside>
  );
}
