import { Search, Megaphone, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const processSteps = [
  {
    title: "Research & Strategy",
    description: "Understand the market, audience, and goals. Build a clear roadmap.",
    icon: Search,
  },
  {
    title: "Execution & Marketing",
    description: "Launch campaigns, create content, and drive traffic with precision.",
    icon: Megaphone,
  },
  {
    title: "Optimization & Growth",
    description: "Analyze results, refine tactics, and scale what works.",
    icon: TrendingUp,
  },
];

export function ProcessSection() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">How it works</p>
          <h2 className="display-lg mt-5">Our Proven Process for Digital Growth</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-foreground/70">
            A thoughtful strategy, focused execution, and continuous improvement—built around your goals.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {processSteps.map(({ title, description, icon: Icon }, index) => (
            <Reveal as="li" key={title} delay={index * 100} className="h-full">
              <article className="group h-full rounded-3xl border border-ink-foreground/15 bg-ink-foreground/[0.04] p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-ink-foreground/[0.07] hover:shadow-deep motion-reduce:transform-none motion-reduce:transition-none md:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="mt-10 text-2xl font-bold tracking-tight md:text-3xl">{title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-foreground/70 md:text-lg">
                  {description}
                </p>
                <div className="mt-8 h-1 w-12 rounded-full bg-accent transition-all duration-300 group-hover:w-20" />
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
