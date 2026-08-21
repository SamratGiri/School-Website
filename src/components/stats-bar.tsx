import { FadeIn } from "@/components/fade-in";

const stats = [
  { value: "25+", label: "Years of Excellence" },
  { value: "1000+", label: "Students" },
  { value: "50+", label: "Teachers" },
  { value: "95%", label: "Academic Success" },
];

export function StatsBar() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.08}>
              <div className="text-center">
                <span
                  aria-hidden="true"
                  className="mx-auto block h-1 w-10 rounded-full bg-gold"
                />
                <p className="mt-4 text-display-hero-mobile font-bold text-white md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-body-md text-white/80">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}