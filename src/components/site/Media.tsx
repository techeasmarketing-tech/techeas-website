import { useEffect, useRef, useState } from "react";
import { IndianRupee, Megaphone, MessageCircle, PhoneCall } from "lucide-react";
import { images, traceFlow } from "@/lib/content";
import { Reveal } from "./Reveal";

type ImageRef = { src: string; alt: string };

// Unsplash links can be resized with &w=; your own images (e.g. "/images/team.jpg") are used as they are.
const sized = (src: string, w: number) =>
  src.includes("images.unsplash.com") ? `${src}&w=${w}` : src;
const srcSetFor = (src: string) =>
  src.includes("images.unsplash.com")
    ? [640, 1000, 1600].map((w) => `${sized(src, w)} ${w}w`).join(", ")
    : undefined;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Image slot. Pass positioning (relative / absolute) and size via className.
 * - hover: slow zoom
 * - parallax: image drifts slightly while scrolling (off under prefers-reduced-motion)
 */
export function Photo({
  image,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  parallax = false,
  decorative = false,
}: {
  image: ImageRef;
  className?: string;
  sizes?: string;
  parallax?: boolean;
  decorative?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const ly = layer.current;
    if (!parallax || !el || !ly || reducedMotion()) return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 .. 1
      ly.style.transform = `translate3d(0, ${(-t * 36).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      onScroll();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [parallax]);

  return (
    <div ref={wrap} className={`group overflow-hidden ${className}`}>
      <div
        ref={layer}
        className={
          parallax
            ? "absolute inset-x-0 -bottom-10 -top-10 will-change-transform"
            : "absolute inset-0"
        }
      >
        <img
          src={sized(image.src, 1000)}
          srcSet={srcSetFor(image.src)}
          sizes={sizes}
          alt={decorative ? "" : image.alt}
          aria-hidden={decorative || undefined}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </div>
  );
}

const flowIcons = { ad: Megaphone, enquiry: MessageCircle, call: PhoneCall, sale: IndianRupee };

/** "Follow every rupee" infographic: the connecting line draws itself as you scroll. */
export function TraceFlow() {
  const root = useRef<HTMLOListElement>(null);
  const segs = useRef<(HTMLSpanElement | null)[]>([]);
  const [lit, setLit] = useState(0);
  const n = traceFlow.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const setSegs = (fn: (i: number) => number) => {
      const horizontal = window.matchMedia("(min-width: 768px)").matches;
      segs.current.forEach((s, i) => {
        if (s) s.style.transform = horizontal ? `scaleX(${fn(i)})` : `scaleY(${fn(i)})`;
      });
    };
    if (reducedMotion()) {
      setSegs(() => 1);
      setLit(n);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.3)));
      setSegs((i) => Math.min(1, Math.max(0, p * (n - 1) - i)));
      setLit(p > 0 ? Math.min(n, Math.floor(p * (n - 1) + 0.001) + 1) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
      <Reveal>
        <h2 className="display-lg max-w-3xl">Follow every rupee from ad to sale</h2>
      </Reveal>
      <ol ref={root} className="mt-16 grid gap-6 md:grid-cols-4">
        {traceFlow.map((s, i) => {
          const Icon = flowIcons[s.icon];
          const on = i < lit;
          return (
            <li key={s.title} className="group relative flex gap-5 md:block">
              {i < n - 1 && (
                <>
                  <span
                    aria-hidden
                    className="absolute left-10 top-10 h-[calc(100%+1.5rem)] w-px bg-border md:h-px md:w-[calc(100%+1.5rem)]"
                  />
                  <span
                    aria-hidden
                    ref={(el) => {
                      segs.current[i] = el;
                    }}
                    style={{ transform: "scale(0)" }}
                    className="absolute left-10 top-10 h-[calc(100%+1.5rem)] w-px origin-top bg-accent will-change-transform md:h-px md:w-[calc(100%+1.5rem)] md:origin-left"
                  />
                </>
              )}
              <span
                className={`relative z-10 grid h-20 w-20 shrink-0 place-items-center rounded-2xl shadow-deep transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-3 motion-reduce:transition-none motion-reduce:group-hover:transform-none ${
                  on
                    ? i === n - 1
                      ? "bg-accent text-accent-foreground"
                      : "bg-primary text-primary-foreground"
                    : "border bg-card text-muted-foreground"
                }`}
              >
                <Icon className="h-8 w-8" aria-hidden />
              </span>
              <div className="md:mt-6">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Photo collage for the homepage: the large photo drifts slowly while scrolling, all zoom on hover. */
export function TeamGallery() {
  const card = "relative rounded-[2rem] shadow-deep";
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
      <Reveal>
        <p className="eyebrow text-accent">The people behind your numbers</p>
        <h2 className="display-lg mt-5 max-w-3xl">A team that works on your growth</h2>
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <Photo
            image={images.openOffice}
            parallax
            sizes="(min-width: 768px) 58vw, 100vw"
            className={`${card} aspect-[4/3] md:aspect-auto md:h-full`}
          />
        </Reveal>
        <div className="grid gap-5 md:col-span-5">
          <Reveal delay={120}>
            <Photo
              image={images.officeWorkers}
              sizes="(min-width: 768px) 42vw, 100vw"
              className={`${card} aspect-[16/10]`}
            />
          </Reveal>
          <Reveal delay={240}>
            <Photo
              image={images.teamDesk}
              sizes="(min-width: 768px) 42vw, 100vw"
              className={`${card} aspect-[16/10]`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}