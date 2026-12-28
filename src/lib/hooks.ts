import { useEffect, useRef, useState } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    el.querySelectorAll('.reveal').forEach((n) => io.observe(n));
    if (el.classList.contains('reveal')) io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

export function useCountdown(target: number) {
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()));

  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);

  const s = Math.floor(left / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function flyToCart(fromEl: HTMLElement | null, cartEl: HTMLElement | null) {
  if (!fromEl || !cartEl) return;
  const from = fromEl.getBoundingClientRect();
  const to = cartEl.getBoundingClientRect();
  const dot = document.createElement('div');
  dot.className = 'fly-dot';
  dot.style.left = `${from.left + from.width / 2 - 9}px`;
  dot.style.top = `${from.top + from.height / 2 - 9}px`;
  document.body.appendChild(dot);
  requestAnimationFrame(() => {
    dot.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${
      to.top + to.height / 2 - (from.top + from.height / 2)
    }px) scale(0.4)`;
    dot.style.opacity = '0';
  });
  setTimeout(() => dot.remove(), 750);
}
