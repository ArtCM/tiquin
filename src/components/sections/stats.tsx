import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { stats } from "@/config/site";
import { cn } from "@/lib/utils";

/** Bloco de dados (números da operação). */
export function Stats({ tone = "glass" }: { tone?: "glass" | "light" | "dark" }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat, i) => (
        // O Reveal cuida só da entrada; o hover fica no card interno (para as transições não brigarem)
        <Reveal key={stat.label} delay={i * 100} className="flex">
          <dl
            className={cn(
              "flex flex-1 flex-col rounded-[1.75rem] p-5 sm:p-7",
              // Hover simples: card sobe um pouco e a borda acende em amarelo
              "transition-all duration-300 ease-out hover:-translate-y-1.5 motion-reduce:hover:translate-y-0",
              tone === "glass" &&
                "bg-white/10 ring-1 ring-white/15 backdrop-blur-md hover:bg-white/15 hover:shadow-xl hover:ring-amarelo/50 hover:shadow-black/30",
              tone === "light" &&
                "bg-card ring-1 ring-grafite/5 hover:shadow-xl hover:ring-amarelo/60 hover:shadow-grafite/10",
              tone === "dark" &&
                "bg-grafite text-creme hover:shadow-xl hover:ring-1 hover:ring-amarelo/50 hover:shadow-grafite/30"
            )}
          >
            <dt
              className={cn(
                "text-sm font-semibold",
                tone === "light" ? "text-muted-foreground" : "text-creme/70"
              )}
            >
              {stat.label}
            </dt>
            <dd className="font-heading order-first mb-1 text-4xl font-extrabold sm:text-5xl">
              <span className={tone === "light" ? "text-grafite" : "text-amarelo"}>
                {stat.text ?? <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />}
              </span>
            </dd>
          </dl>
        </Reveal>
      ))}
    </div>
  );
}
