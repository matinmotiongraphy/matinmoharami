const colors = [
  { name: "Midnight", hex: "#080E21", cls: "bg-midnight" },
  { name: "Slate Navy", hex: "#1E293B", cls: "bg-navy" },
  { name: "Steel Slate", hex: "#334155", cls: "bg-steel" },
  { name: "Electric Yellow", hex: "#FFCC00", cls: "bg-electric" },
];

export default function DesignPreview() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl space-y-14">
        <section>
          <p className="mb-4 text-sm text-electric">Colors</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {colors.map((c) => (
              <div key={c.name}>
                <div className={`${c.cls} h-24 rounded-2xl border border-white/10`} />
                <p className="mt-2 text-sm">{c.name}</p>
                <p className="text-xs text-white/50">{c.hex}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <p className="text-sm text-electric">Typography</p>
          <h1 dir="rtl" lang="fa" className="font-plasma text-5xl">
            سلام، به پورتفولیو من خوش آمدید
          </h1>
          <h1 lang="en" className="font-display text-4xl">
            Welcome to my Portfolio
          </h1>
          <p lang="en" className="max-w-xl text-white/70">
            Body text in Space Grotesk. Motion Graphics, Editing, AI Studio,
            Design, Filmmaking, Photography.
          </p>
          <p dir="rtl" lang="fa" className="font-fa max-w-xl text-white/70">
            متن معمولی فارسی با فونت وزیرمتن. موشن گرافیک، ادیت، هوش مصنوعی،
            طراحی، فیلم‌سازی و عکاسی.
          </p>
        </section>

        <section className="space-y-4">
          <p className="text-sm text-electric">Buttons and cards</p>
          <div className="flex flex-wrap gap-4">
            <button className="font-display rounded-full bg-electric px-7 py-3 text-sm text-midnight transition hover:brightness-110">
              View Work
            </button>
            <button className="font-display rounded-full border border-white/20 px-7 py-3 text-sm transition hover:border-electric hover:text-electric">
              Contact
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {["Motion", "Editing", "AI Studio"].map((t) => (
              <div
                key={t}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-electric/60"
              >
                <h3 className="font-display text-lg">{t}</h3>
                <p className="mt-2 text-sm text-white/60">Placeholder card</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}