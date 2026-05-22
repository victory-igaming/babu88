import Image from "next/image";

const articles = [
  {
    title: "IPL Betting Strategy",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop",
    details:
      "Master advanced IPL betting strategies, live odds tracking, and match prediction analysis.",
  },
  {
    title: "Live Casino Guide",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    details:
      "Explore real dealer games, blackjack techniques, roulette systems, and casino winning tips.",
  },
  {
    title: "Cricket Match Preview",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1200&auto=format&fit=crop",
    details:
      "Get pre-match insights, player form analysis, pitch reports, and winning predictions.",
  },
];

const posts = [
  {
    title: "How to Read Cricket Odds",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop",
    details:
      "Learn professional cricket betting strategies, match odds analysis, and smart prediction techniques.",
    category: "Cricket",
  },
  {
    title: "Best Live Casino Tips",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    details:
      "Discover winning roulette, blackjack, and baccarat tips from experienced casino players.",
    category: "Casino",
  },
  {
    title: "Responsible Gaming Guide",
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1200&auto=format&fit=crop",
    details:
      "Play responsibly with smart bankroll management and safe online gaming habits.",
    category: "Guide",
  },
  {
    title: "Mobile Betting Experience",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    details:
      "Explore ultra-fast mobile betting apps with live sports and real-time casino gameplay.",
    category: "Mobile",
  },
];

const features = [
  {
    tag: "Feature 1",
    title: "REAL PLAYERS, REAL FUN",
    icon: "🎮",
    points: [
      "Join competitive real-player rooms",
      "Voice chat enabled",
      "Win real coin rewards",
    ],
  },
  {
    tag: "Feature 2",
    title: "CHALLENGE YOUR GAME",
    icon: "💬",
    points: [
      "Private strategy app",
      "Bragging rights guaranteed",
      "Fast skill-based matches",
    ],
  },
  {
    tag: "Feature 3",
    title: "SEAMLESS GAMEPLAY",
    icon: "📱",
    points: [
      "Optimized for all networks",
      "PNG-certified fair play",
      "Stunning modern ludo visuals",
    ],
  },
  {
    tag: "Feature 4",
    title: "PLAY ACROSS INDIA",
    icon: "🏆",
    points: [
      "Local rules support",
      "Pan-India leaderboards",
      "Compete with regional masters",
    ],
  },
];

const steps = [
  {
    title: "REGISTER / LOGIN",
    detail: "Quick registration and sign-in setup.",
    bonus: "🪙 1000 Bonus",
  },
  {
    title: "GET FREE COINS",
    detail: "Claim your first user welcome bonus.",
    bonus: "🪙 2000 Bonus",
  },
   {
    title: "EXPLORE AND JOIN ROOMS",
    detail: "Move through the main lobby interface.",
    bonus: "🪙 1000 Bonus",
  },
  {
    title: "START THE GAME",
    detail: "Choose your mode and match with players.",
    bonus: "🪙 1000 Cost / Entry",
  },
];

const prosList = [
  "Fast mobile experience",
  "Cricket & casino updates",
  "Easy blog layout",
];
const consList = [
  "Requires responsible play",
  "Odds can change quickly",
  "Not for minors",
];
const categories = [
    "🏏 Cricket", 
    "🎰 Casino", 
    "📡 Live Sports", 
    "🧠 Strategy",
];

export default function Home() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#050505] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-yellow-400/20 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <h1 className="text-2xl font-black tracking-wide">
            BABU<span className="text-yellow-400">88</span>
          </h1>

          <nav className="hidden gap-8 text-sm font-semibold text-white/80 md:flex">
            <a href="#home" className="hover:text-yellow-400">
              Home
            </a>
            <a href="#featured" className="hover:text-yellow-400">
              Features
            </a>
            <a href="#blog" className="hover:text-yellow-400">
              Blog
            </a>
            <a href="#guide" className="hover:text-yellow-400">
              Guide
            </a>
          </nav>

          <a
            href="https://indno1.com/?popup=download" 
            className="rounded-full bg-yellow-400 px-5 py-2 font-bold text-black shadow-[0_0_25px_rgba(250,204,21,.5)]"
            title="BABU88 App Download"
          >
            Download
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden px-5 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,.18),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
            Premium Sports & Casino Blog
          </p>

          <h1 className="mx-auto max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Play Smart. Read Better. Win Bigger.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Latest cricket updates, live casino insights, strategy guides, and
            premium gaming content from BaBu88.
          </p>
        </div>
      </section>

      {/* Featured Articles */}
      <section id="featured" className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="mb-8 text-3xl font-black">Featured Articles</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl border border-yellow-400/30 bg-white/5 shadow-xl backdrop-blur-xl transition hover:-translate-y-2"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <h3 className="text-2xl font-black">{item.title}</h3>

                <p className="mt-3 text-sm leading-6 text-white/60">
                  {item.details}
                </p>
<a 
              href="https://indno1.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-xs block"
              title={ `${item.title} Read Article` }
            >
                <button className="mt-5 rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-black">
                  Read Article
                </button></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Blog */}
      <section id="blog" className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="mb-8 text-3xl font-black">Main Blog</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <div
              key={post.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition hover:border-yellow-400/50"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-bold text-yellow-400">
                  {post.category}
                </span>

                <h3 className="mt-4 text-2xl font-black">{post.title}</h3>

                <p className="mt-3 text-white/60">{post.details}</p>
<a 
              href="https://indno1.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-xs block"
              title={ `${post.title} Read More` }
            >
                <button className="mt-5 rounded-full border border-yellow-400/30 px-5 py-2 text-sm font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-black">
                  Read More
                </button></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guide / Feature Layout */}
      <section id="guide" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-16">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="grid items-center gap-8 md:grid-cols-2"
            >
              <div className={i % 2 === 0 ? "md:order-1" : "md:order-2"}>
                <div className="rounded-3xl border border-yellow-400/10 bg-gradient-to-br from-white/10 to-yellow-400/5 p-7 shadow-2xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/10 text-2xl text-yellow-400">
                    {feature.icon}
                  </div>

                  <ul className="space-y-3 text-sm text-white/70">
                    {feature.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-yellow-400">›</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
                <p className="mb-3 text-xs font-black text-yellow-400">
                  {feature.tag}
                </p>
                <h2 className="max-w-sm text-3xl font-black leading-tight md:text-4xl">
                  {feature.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/60">
                  Experience modern real-time multiplayer gameplay with seamless
                  matchmaking, optimized servers, and social interactions
                  designed for Indian players.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pros & Cons */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-2">
        <div className="rounded-3xl border border-green-400/30 bg-green-400/10 p-8">
          <h2 className="mb-5 text-3xl font-black">Pros</h2>
          {prosList.map((text) => (
            <p key={text} className="mb-3 text-white/80">
              ✅ {text}
            </p>
          ))}
        </div>

        <div className="rounded-3xl border border-red-400/30 bg-red-400/10 p-8">
          <h2 className="mb-5 text-3xl font-black">Cons</h2>
          {consList.map((text) => (
            <p key={text} className="mb-3 text-white/80">
              ❌ {text}
            </p>
          ))}
        </div>
      </section>

      {/* Mobile App Section */}
      <section
        id="download"
        className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2"
      >
        <div>
          <h2 className="text-4xl font-black">Premium Mobile Experience</h2>
          <p className="mt-5 text-white/70">
            Explore a luxury mobile-first betting blog design with glowing
            yellow accents, sharp typography, and casino-style visuals.
          </p>
        </div>

        <div className="mx-auto h-[520px] w-[260px] rounded-[3rem] border-8 border-zinc-800 bg-black p-4 shadow-[0_0_60px_rgba(250,204,21,.35)]">
          <div className="mb-4 flex items-center justify-between rounded-2xl bg-yellow-400 px-4 py-3 text-black">
            <span className="font-black">BABU88</span>

            <div className="rounded-xl bg-black/10 px-3 py-1 text-xs font-bold">
              LIVE
            </div>
          </div>

          <div className="space-y-3">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-2xl border border-white/5 bg-zinc-900 p-4"
              >
                <div>
                  <p className="font-semibold text-sm">{step.title}</p>
                  <p className="text-xs text-zinc-500">{step.detail}</p>
                </div>

                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="mb-8 text-3xl font-black">Blog Categories</h2>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat}
              className="rounded-3xl border border-yellow-400/30 bg-white/5 p-8 text-center text-xl font-bold"
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
          <p className="text-white/50">© 2026 BaBu88. All rights reserved.</p>
          <div className="text-sm text-white/50">
            Visa • Mastercard • UPI • Crypto
          </div>
        </div>
      </footer>
    </main>
  );
}
