import RelatedPosts from "@/app/components/blog/RelatedPosts";
import SunoCta from "@/app/components/blog/SunoCta";
import BlogJsonLd from "@/app/components/blog/BlogJsonLd";
import BlogHeader from "@/app/components/blog/BlogHeader";
import InteractiveChecklist from "./InteractiveChecklist";
import ReadingProgress from "@/app/components/blog/ReadingProgress";

export const metadata = {
  title: "How to Use Suno AI in 2026: Prompts, Custom Mode & Personas",
  alternates: {
    canonical: "https://www.slstudio.pro/blog/suno-guide-2026",
    languages: {
      en: "https://www.slstudio.pro/blog/suno-guide-2026",
      ru: "https://www.slstudio.pro/blog/suno-guide-2026-ru",
      pl: "https://www.slstudio.pro/pl/blog/suno-guide-2026",
      "x-default": "https://www.slstudio.pro/blog/suno-guide-2026",
    },
  },
  description:
    "Stop gambling with Generate. How producers actually use Suno — prompt structure, brackets, Custom Mode, Personas, and the v5.5 features that changed the workflow.",
  openGraph: {
    title: "How to Use Suno AI in 2026: Prompts, Custom Mode & Personas",
    description:
      "Stop gambling with Generate. How producers actually use Suno — prompt structure, brackets, Custom Mode, Personas, and the v5.5 features that changed the workflow.",
    type: "article",
    url: "https://www.slstudio.pro/blog/suno-guide-2026",
    siteName: "SL Studio",
    images: ["/images/blog-suno-cover.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Use Suno AI in 2026: Prompts, Custom Mode & Personas",
    description:
      "Stop gambling with Generate. How producers actually use Suno — prompt structure, brackets, Custom Mode, Personas, and the v5.5 features that changed the workflow.",
  },
  keywords: [
    "suno ai guide 2026",
    "how to use suno ai",
    "suno ai prompts",
    "suno ai genres tags",
    "suno ai professional workflow",
  ],
  other: {
    "article:published_time": "2026-04-10",
  },
};

// ─── Pro Tip block ───────────────────────────────────────────────────────────
function ProTip({ children }) {
  return (
    <div
      className="rounded-xl p-5 flex gap-3 items-start"
      style={{
        background: "rgba(201,168,76,0.07)",
        border: "1px solid rgba(201,168,76,0.25)",
      }}
    >
      <span
        className="text-base flex-shrink-0 font-bold"
        style={{ color: "#C9A84C" }}
      >
        ★
      </span>
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1.5"
          style={{ color: "#C9A84C" }}
        >
          Pro Tip
        </p>
        <p className="text-white/70 text-base leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

// ─── Table of Contents ───────────────────────────────────────────────────────
const TOC = [
  { id: "before-we-start", label: "Before We Start" },
  { id: "studio-not-magic", label: "Think of Suno as a Studio" },
  { id: "interface", label: "The Interface — Three Workspaces" },
  { id: "simple-vs-custom", label: "Simple vs Custom Mode" },
  { id: "writing-prompts", label: "Writing a Prompt Suno Understands" },
  { id: "brackets", label: "Brackets Are Everything" },
  { id: "song-structure", label: "Song Structure" },
  { id: "sweet-spot", label: "The Sweet Spot — Settings" },
  { id: "stop-generating", label: "Stop Pressing Generate" },
  { id: "extend-cover-upload", label: "Extend, Cover & Upload" },
  { id: "personas", label: "Personas" },
  { id: "demo-machine", label: "Suno Is a Demo Machine" },
  { id: "v55-update", label: "What's New in v5.5" },
  { id: "field-notes", label: "Field Notes from the Community" },
  { id: "checklist", label: "Pre-Generation Checklist" },
  { id: "faq", label: "FAQ: Instrumental & No Vocals" },
];

// ─── FAQ: instrumental / no vocals ───────────────────────────────────────────
const faqItems = [
  {
    q: "How do I force Suno to make an instrumental track — no vocals at all?",
    a: "Use all three levers at once: switch on the Instrumental toggle in Custom Mode, add the word “instrumental” to your style description (for example: “jazz rock fusion, smooth and sophisticated, instrumental”), and leave the lyrics field empty. If you want to control the arrangement, fill the lyrics field only with bracketed structure tags like [Intro], [Instrumental], [Guitar Solo], [Outro] — brackets are commands, not lyrics.",
  },
  {
    q: "Why does Suno still add vocals when my prompt says “instrumental”?",
    a: "Almost always because there is text outside square brackets. Suno treats anything outside brackets as lyrics to be performed out loud — even the words “no vocals”. Remove all unbracketed text from the lyrics field, keep “instrumental” in the style description, and the vocals disappear.",
  },
  {
    q: "How do I make longer instrumental tracks in Suno?",
    a: "Generate a strong base first, then use Extend to grow the track section by section instead of hoping for one long generation. Inside the lyrics field, chain instrumental structure tags — [Intro], [Instrumental], [Guitar Solo], [Outro] — so every extended section stays vocal-free.",
  },
  {
    q: "How do I get spoken word or narration instead of singing?",
    a: "Describe the vocal delivery explicitly in the style prompt — “spoken word, narration, no singing”. If you leave the vocal undescribed, Suno decides for you. Reinforce it with bracketed production notes like [spoken word] placed before the lines you want narrated.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

function TableOfContents() {
  return (
    <div
      className="rounded-2xl p-6"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <p className="text-white font-semibold text-base mb-4">Contents</p>
      <ol className="flex flex-col gap-2">
        {TOC.map((item, i) => (
          <li key={item.id} className="flex items-baseline gap-2.5">
            <span
              className="text-xs flex-shrink-0 w-5 text-right"
              style={{ color: "rgba(201,168,76,0.5)" }}
            >
              {i + 1}.
            </span>
            <a
              href={`#${item.id}`}
              className="text-sm text-white/65 hover:text-white transition leading-snug"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function SunoGuidePage() {
  return (
    <div id="top" className="mt-16 mb-20">
      <BlogJsonLd slug="suno-guide-2026" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ReadingProgress />
      <div className="max-w-[680px] mx-auto">
        <BlogHeader
          topic="Tutorials"
          date="April 10, 2026"
          title="Suno AI: Complete Guide for Musicians — Genres, Tags & Prompts 2026"
          description="If your workflow is still 'open Suno, type something, hit Generate, hope' — you are gambling, not producing. This guide turns that chaos into a workflow."
        />

        <div className="blog-prose flex flex-col gap-14 text-white/70 text-[16px] leading-relaxed">
          {/* Intro callout */}
          <div
            className="rounded-2xl p-6 flex gap-4 items-start"
            style={{
              background: "rgba(201,168,76,0.07)",
              border: "1px solid rgba(201,168,76,0.25)",
            }}
          >
            <span className="text-2xl flex-shrink-0">🎯</span>
            <div>
              <p className="text-white font-semibold mb-2">
                Who this guide is for
              </p>
              <p className="text-white/65 text-base leading-relaxed">
                Musicians, producers, and curious creators who want{" "}
                <strong className="text-white">predictable results</strong>{" "}
                instead of random noise. The goal is simple: stop gambling and
                start building tracks on purpose.
              </p>
            </div>
          </div>

          {/* Table of Contents */}
          <div className="[@media(min-width:1280px)]:hidden">
            <TableOfContents />
          </div>

          {/* ── THE CORE IDEA ── */}
          <div
            className="rounded-2xl p-8 flex flex-col gap-3 text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(201,168,76,0.04) 100%)",
              border: "1px solid rgba(201,168,76,0.3)",
            }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "rgba(201,168,76,0.6)" }}
            >
              The Core Idea
            </p>
            <p className="text-2xl md:text-3xl font-semibold text-white leading-snug">
              Suno is not a hit generator.
              <br />
              Suno is an idea development tool.
            </p>
            <p className="text-white/65 text-base max-w-md mx-auto mt-1">
              Once that clicks, almost every good workflow decision in Suno
              starts making sense.
            </p>
          </div>

          {/* ── Before We Start ── */}
          <div id="before-we-start" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                ⚡
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Before We Start
              </h2>
            </div>
            <p>
              If your current workflow is: open Suno → type something → hit
              Generate → hope for the best — you are not really using the tool
              yet. You are playing a slot machine with audio. It pays out just
              often enough to keep you clicking without actually improving.
            </p>
            <p>
              <strong className="text-white">
                Suno does not make music for you.
              </strong>{" "}
              It amplifies what you already bring to the table — ideas, taste,
              and direction. The better your decisions, the better the output.
            </p>
            <p>
              This guide is here to make that process more deliberate:
              interface, logic, settings, workflow, and the habits that separate
              usable material from random noise.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-1.webp"
                alt="Working with Suno: It's a Skill, Not Just AI Knowledge"
                className="w-full object-cover"
              />
            </div>
          </div>

          <SunoCta lang="en" />

          {/* ── Part 1 ── */}
          <div id="studio-not-magic" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                1
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Think of Suno as a Studio, Not a Magic Box
              </h2>
            </div>
            <p>
              Here is what nobody tells you when you first open Suno: it looks
              complicated, but it is still just a workspace. The same way a DAW
              looked intimidating on day one, Suno only feels chaotic until you
              understand its logic.
            </p>
            <p>
              <strong className="text-white">
                It is a digital environment. You are still in control.
              </strong>{" "}
              It only stops feeling that way once you stop treating the first
              result like a final answer.
            </p>
            <p>
              The biggest beginner mistake is trying to skip the learning curve:
              massive prompt on day one, maximum settings, and the expectation
              of a release-ready track. That is like sitting at a grand piano
              for the first time and opening with Rachmaninoff. You get noise —
              sometimes impressive noise, but still noise.
            </p>
            <p>
              Like any serious tool, Suno gets useful once you understand how it
              thinks, what it reacts to, and where its limits actually are.
            </p>
            <div
              className="rounded-xl p-4 flex gap-3 items-start"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span className="text-lg flex-shrink-0">💡</span>
              <p className="text-white/65 text-base">
                Start with the basics. Understand the tool. Then go deep. The
                shortcut is always longer than the actual path — especially with
                creative software.
              </p>
            </div>
          </div>

          {/* ── Part 2 ── */}
          <div id="interface" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                2
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                The Interface — Your Three Workspaces
              </h2>
            </div>
            <p>
              Suno has three work areas worth learning first. Once these are
              clear, the whole interface stops feeling slippery.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-2.webp"
                alt="Create & Library"
                className="w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div
                className="rounded-xl p-5 flex gap-4 items-start"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <span className="text-xl flex-shrink-0">🎙️</span>
                <div>
                  <p className="text-white font-semibold text-base mb-2">
                    Create — Your Main Stage
                  </p>
                  <p className="text-white/65 text-base leading-relaxed">
                    This is where tracks are born — ideas, demos, experiments.
                    Everything starts here. Think of it as the recording booth.
                    You do not need it to be perfect when you walk in. You just
                    need a direction.
                  </p>
                </div>
              </div>
              <div
                className="rounded-xl p-5 flex gap-4 items-start"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <span className="text-xl flex-shrink-0">📚</span>
                <div>
                  <p className="text-white font-semibold text-base mb-2">
                    Library — Your Personal Archive
                  </p>
                  <p className="text-white/65 text-base leading-relaxed">
                    Every track you have ever generated lives here. You can
                    like, dislike, and build playlists. Here is the crucial
                    thing many people miss:{" "}
                    <strong className="text-white">
                      these are not social likes
                    </strong>
                    . Nobody sees them but you. They are a filtering system —
                    and a very important one.
                  </p>
                  <div className="mt-3 flex flex-col gap-1">
                    <p className="text-white/65 text-sm">
                      👍 Like → track stays visible and easy to find
                    </p>
                    <p className="text-white/65 text-sm">
                      👎 Dislike → track hides (but does not delete — still
                      there if you need it)
                    </p>
                  </div>
                  <p className="text-white/65 text-base mt-3">
                    Use this ruthlessly. Your Library will fill up fast. A good
                    filtering habit now saves hours of scrolling later. Think of
                    it like keeping your Downloads folder clean — the kind of
                    thing you ignore until it becomes a catastrophe.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-3.webp"
                alt="Workspace"
                className="w-full object-cover"
              />
            </div>
            <div
              className="rounded-xl p-5 flex gap-4 items-start"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderLeft: "3px solid #C9A84C",
              }}
            >
              <span className="text-xl flex-shrink-0">📁</span>
              <div>
                <p className="text-white font-semibold text-base mb-2">
                  Workspace — Your Project Folder System
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  If you are making one type of music casually, you can skip
                  this. But the moment you have multiple genres, client
                  projects, YouTube channel ideas, or album concepts running
                  simultaneously — Workspace is what keeps you sane.
                </p>
                <p className="text-white/65 text-base mt-2">
                  Think of it less as keeping things tidy and more as keeping
                  your brain organised. When you know where everything is and
                  why it exists, your results become more consistent. And
                  consistency is where quality lives. A musician who cannot find
                  their best idea is the same as a musician who never had it.
                </p>
              </div>
            </div>
          </div>

          {/* ── Part 3 ── */}
          <div id="simple-vs-custom" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                3
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Simple Mode vs Custom Mode — Where Almost Everyone Gets It Wrong
              </h2>
            </div>
            <p>
              The moment you open Suno, you see two modes. And almost everyone
              immediately clicks into{" "}
              <strong className="text-white">Custom Mode</strong> because it
              seems more powerful. More options, more control, more
              professional-looking interface.
            </p>
            <p>This is a trap.</p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-4.webp"
                alt="Simple vs Custom Mode"
                className="w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  ✅ Simple Mode — Use This First
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  The fast entry point. One idea, one line, no overthinking. It
                  exists for exactly the moment when you do not yet know what
                  you want. Use it to test whether a genre idea even works. To
                  catch a mood quickly. To check if an idea has any potential
                  before investing time in it.
                </p>
                <p className="text-sm" style={{ color: "#C9A84C" }}>
                  Think of it like a musician noodling a melody before
                  committing to an arrangement. You do not write the final take
                  first.
                </p>
              </div>
              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  ⚙️ Custom Mode — Use This After
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  For when you already know your direction — genre, mood, vocal
                  feel, rough structure — and you want to control the details.
                  The problem is that most people skip the exploration phase and
                  demand Custom Mode precision before they have figured out what
                  they want.
                </p>
                <p className="text-white/65 text-base mt-1">
                  More options means more ways to be precisely wrong.
                </p>
              </div>
            </div>
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p className="text-white/80 text-base italic leading-relaxed">
                "Custom Mode does not automatically make things better. It just
                makes your mistakes more expensive and more specific."
              </p>
            </div>
            <p>
              Use Simple Mode first. The exploration phase is where you figure
              out what you actually want. Skipping it does not save time — it
              just moves the confusion into a more complicated interface.
            </p>
            <ProTip>
              Spend your first 5–10 generations in Simple Mode for every new
              project. Once one of them feels right — that is when you open
              Custom Mode. Not before.
            </ProTip>
          </div>

          {/* ── Part 4 ── */}
          <div id="writing-prompts" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                4
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Writing a Prompt That Suno Actually Understands
              </h2>
            </div>
            <p>A prompt is not a description. It is an instruction.</p>
            <p>
              Suno does not read between the lines. It works with exactly what
              you give it. If the prompt is contradictory, it improvises — and
              that is rarely the version you hoped for.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-5.webp"
                alt="Structure Your Prompt"
                className="w-full object-cover"
              />
            </div>
            <p>
              The most common mistake is what we will call the{" "}
              <strong className="text-white">salad prompt</strong>: genre, mood,
              another genre, an era, an instrument, an emotion, some vibes,
              maybe a reference — all thrown together with no hierarchy. Suno
              does not know what you care about most, so it starts guessing. And
              when AI guesses, you get something technically impressive that
              sounds like nobody's music in particular.
            </p>
            <div
              className="rounded-xl p-5 flex flex-col gap-3"
              style={{
                background: "rgba(201,168,76,0.07)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <p className="text-white font-semibold text-base">
                ✅ The Working Formula
              </p>
              <div
                className="rounded-lg p-3 font-mono text-sm text-center"
                style={{ background: "rgba(0,0,0,0.3)", color: "#C9A84C" }}
              >
                GENRE & MOOD → VOCALS → KEY INSTRUMENTS → MIX & FEEL
              </div>
              <p className="text-white/65 text-base leading-relaxed">
                You define the territory first, then the character, then the
                specific elements. This order matters because Suno prioritises
                from the top down. If you say "soft jazz" first and then "heavy
                drums" three lines later, the system has a conflict and resolves
                it however it wants — which is never how you wanted it.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-white/75 text-xs uppercase tracking-widest">
                Practical Examples That Actually Work
              </p>
              {[
                {
                  label: "Blues Rock",
                  prompt:
                    "Blues rock, raw and emotional, male vocal gritty and soulful,\nelectric guitar, hammond organ, live drums",
                },
                {
                  label: "Funk",
                  prompt:
                    "Funk, groovy and tight, male vocal rhythmic and punchy,\nslap bass, rhythm guitar, brass section",
                },
                {
                  label: "Jazz Rock Fusion",
                  prompt:
                    "Jazz rock fusion, smooth and sophisticated, instrumental,\nelectric piano, fretless bass, brushed drums, saxophone",
                },
              ].map((ex, i) => (
                <div key={i} className="rounded-xl overflow-hidden">
                  <div
                    className="px-4 py-2 text-xs font-medium"
                    style={{
                      background: "rgba(201,168,76,0.1)",
                      color: "#C9A84C",
                    }}
                  >
                    {ex.label}
                  </div>
                  <div
                    className="p-4 font-mono text-sm text-white/70 whitespace-pre-line"
                    style={{
                      background: "rgba(0,0,0,0.25)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderTop: "none",
                    }}
                  >
                    {ex.prompt}
                  </div>
                </div>
              ))}
            </div>
            <p>
              Notice what is <em>not</em> in these prompts: five adjectives per
              word, Wikipedia-style genre histories, and a list of every
              instrument known to humanity. Keep it clean. The simpler your
              source material, the easier it is to work with later.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-6.webp"
                alt="Suno Prioritizes Structure, Not Just Words"
                className="w-full object-cover"
              />
            </div>
            <div
              className="rounded-xl p-4 flex gap-3 items-start"
              style={{
                background: "rgba(255,100,100,0.05)",
                border: "1px solid rgba(255,100,100,0.15)",
              }}
            >
              <span className="text-lg flex-shrink-0">🚨</span>
              <div>
                <p className="text-white font-semibold text-base mb-1">
                  Always describe the vocal
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Even briefly. Gender, delivery style, emotional intensity. If
                  you leave it blank, you are handing that decision to Suno —
                  and you might get a soprano operatic performance over your
                  doom metal track. Technically impressive. Contextually
                  catastrophic. And yes, this has happened to everyone at least
                  once.
                </p>
              </div>
            </div>
            <div
              className="rounded-xl p-4 flex gap-3 items-start"
              style={{
                background: "rgba(201,168,76,0.05)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <span className="text-lg flex-shrink-0">🆕</span>
              <div>
                <p className="text-white font-semibold text-base mb-1">
                  July 2026: the lyrics editor got rebuilt
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Suno redesigned the web lyrics workspace, and it is worth a
                  detour. Three additions matter in practice: Lyricist (feed it
                  a few of your own lyrics and it saves your writing voice as a
                  reusable profile — think Persona, but for words instead of
                  vocals), natural-language editing (highlight a line and type
                  “make this darker” or “tighten this to a 4-count bar” — it
                  rewrites in place), and rhyme suggestions on any highlighted
                  word. None of this changes how the audio generates — but it
                  moves a chunk of the rewriting work to before you spend
                  credits, which is exactly where you want it.
                </p>
              </div>
            </div>
            <ProTip>
              Don't list every instrument you want to hear. Mention only the two
              or three instruments that define the track's identity. The rest
              Suno will figure out — and it usually does it well when it has
              room to breathe.
            </ProTip>
          </div>

          {/* ── Part 5 ── */}
          <div id="brackets" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                5
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Brackets Are Everything
              </h2>
            </div>
            <p>
              This one rule will save you enormous frustration. Write it down.
              Tattoo it somewhere. Put it on your monitor.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-7.webp"
                alt="Brackets Are Instructions"
                className="w-full object-cover"
              />
            </div>
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <p className="text-white font-semibold mb-2 text-center">
                The One Rule That Saves Everything
              </p>
              <p className="text-center text-white/80 text-base leading-relaxed">
                Everything inside{" "}
                <strong className="text-white">[square brackets]</strong> = a
                command to Suno.
                <br />
                Everything outside = lyrics to be performed out loud.
                <br />
                <br />
                That is it. That is the whole rule.
              </p>
            </div>
            <p>
              If you write{" "}
              <code
                className="text-sm px-2 py-0.5 rounded"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "#C9A84C",
                }}
              >
                energetic guitar solo
              </code>{" "}
              in your lyrics without brackets, Suno will cheerfully{" "}
              <em>sing those words</em>. Out loud. On your track. You will have
              a vocalist going "energetic guitar solooo" over your breakdown.
              Not what you wanted. Not a bug. That is exactly what you asked
              for.
            </p>
            <p>Structural tags go in brackets:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                "[Intro]",
                "[Verse]",
                "[Pre-Chorus]",
                "[Chorus]",
                "[Bridge]",
                "[Guitar Solo]",
                "[Instrumental]",
                "[Outro]",
              ].map((tag, i) => (
                <div
                  key={i}
                  className="rounded-lg px-3 py-2.5 text-center font-mono text-sm"
                  style={{
                    background: "rgba(201,168,76,0.08)",
                    color: "#C9A84C",
                    border: "1px solid rgba(201,168,76,0.2)",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
            <p>
              You can also use stylistic production notes inside brackets
              anywhere in the song —{" "}
              <code
                className="text-xs px-1.5 py-0.5 rounded"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#C9A84C",
                }}
              >
                [quiet, building tension]
              </code>
              ,{" "}
              <code
                className="text-xs px-1.5 py-0.5 rounded"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#C9A84C",
                }}
              >
                [full band entry]
              </code>
              , or{" "}
              <code
                className="text-xs px-1.5 py-0.5 rounded"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#C9A84C",
                }}
              >
                [emotional, slow down]
              </code>
              . Suno reads these as production notes, not lyrics.
            </p>
            <div
              className="rounded-xl p-4 flex gap-3 items-start"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderLeft: "3px solid #C9A84C",
              }}
            >
              <span className="text-xl flex-shrink-0">💡</span>
              <div>
                <p className="text-white font-semibold text-base mb-1">
                  Start with an instrumental intro
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Give your track space to breathe before the vocal comes in. It
                  creates anticipation, sounds more professional, and gives you
                  clean, vocal-free material to work with when you get to the
                  DAW.
                </p>
              </div>
            </div>
          </div>

          {/* ── Part 6 ── */}
          <div id="song-structure" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                6
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Song Structure — Why It Matters, and What It Looks Like
              </h2>
            </div>
            <p>
              If you do not give Suno a structure, it will invent one. Sometimes
              that works out beautifully. Often it does not — especially if you
              need the track to be a specific length, or if you are planning to
              edit it in a DAW afterward.
            </p>
            <p>
              The underlying logic here is important: every song is built from{" "}
              <strong className="text-white">
                repeating and contrasting sections
              </strong>
              . Verses build the story, choruses deliver the emotional payload,
              bridges shift the perspective, and instrumental sections control
              the energy flow. When you understand this, you stop thinking of a
              song as "a bunch of parts" and start thinking of it as a designed
              emotional experience.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-8.webp"
                alt="Song Structure visual"
                className="w-full object-cover"
              />
            </div>
            <p>
              Understanding the theory is one thing — seeing it mapped to real
              production formats is another. Here is how these structures
              actually look when you translate them into Suno-ready templates:
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-9.webp"
                alt="Music Production: Song Structure"
                className="w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  🎵 Classic Pop Structure
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Intro → Verse → Chorus → Verse → Chorus → Bridge → Final
                  Chorus → Instrumental Outro. Full development. This is the
                  architecture of a thousand hits for a reason — it works. Every
                  section earns its place by doing something specific to the
                  listener's emotional journey.
                </p>
              </div>
              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  📱 Modern Streaming Structure
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Leaner, faster, no patience for slow builds. Get to the chorus
                  in the first 30 seconds. Streaming data shows most people
                  decide whether to stay within the intro — which means your
                  intro is actually your chorus.
                </p>
              </div>
            </div>
            <div
              className="rounded-xl p-4 flex gap-3 items-start"
              style={{
                background: "rgba(201,168,76,0.07)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <span className="text-lg flex-shrink-0">💡</span>
              <div>
                <p className="text-white font-semibold text-base mb-1">
                  Pro tip worth remembering
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Start with an instrumental intro. Give your track space to
                  breathe before the vocal comes in. It creates anticipation,
                  sounds more professional, and gives you clean material to work
                  with in the DAW.
                </p>
              </div>
            </div>
          </div>

          {/* ── Part 7 ── */}
          <div id="sweet-spot" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                7
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                The Sweet Spot — Weirdness & Style Influence
              </h2>
            </div>
            <p>
              Two settings that most people either ignore entirely or crank to
              the extreme. Both are mistakes, and both will cost you credits.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-10.webp"
                alt="Find the Sweet Spot"
                className="w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  🎲 Weirdness — How Far Suno Deviates From Your Instructions
                </p>
                <div className="flex items-center gap-3 text-xs my-1">
                  <span className="text-white/75 text-xs w-24 text-right">
                    predictable
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: "55%",
                        background:
                          "linear-gradient(to right, rgba(100,200,100,0.6), rgba(201,168,76,0.9), rgba(255,80,80,0.6))",
                      }}
                    ></div>
                  </div>
                  <span className="text-white/75 text-xs w-24">chaotic</span>
                </div>
                <p className="text-white/65 text-base leading-relaxed">
                  <strong className="text-white">Low</strong> — predictable,
                  clean, close to what you asked for. Good for when you have a
                  clear direction and do not want surprises.
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  <strong className="text-white">Middle</strong> — the working
                  zone. A little weirdness creates interesting touches without
                  derailing the whole track. This is where most usable results
                  live.
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  <strong className="text-white">Maximum</strong> — broken,
                  chaotic, credit-burning. Occasionally produces something
                  genuinely surprising. More often produces something genuinely
                  unusable.
                </p>
              </div>
              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  🎨 Style Influence — How Strictly Suno Follows Your Defined
                  Style
                </p>
                <div className="flex items-center gap-3 text-xs my-1">
                  <span className="text-white/75 text-xs w-24 text-right">
                    style drift
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <div
                      className="h-full w-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(to right, rgba(255,80,80,0.5), rgba(201,168,76,0.9) 50%, rgba(255,80,80,0.5))",
                      }}
                    ></div>
                  </div>
                  <span className="text-white/75 text-xs w-24">robotic</span>
                </div>
                <p className="text-white/65 text-base leading-relaxed">
                  <strong className="text-white">Too low</strong> — style drifts
                  away mid-track. The beginning sounds like what you asked for;
                  the second half sounds like something else entirely.
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  <strong className="text-white">Too high</strong> — stiff and
                  mechanical. The result technically matches your description
                  but feels lifeless.
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  <strong className="text-white">Middle ground</strong> — give
                  the tool room to interpret while keeping it on the right
                  track.
                </p>
              </div>
            </div>
            <div
              className="rounded-xl p-4 flex gap-3"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="text-lg">🔑</span>
              <p className="text-white/65 text-base leading-relaxed">
                The underlying principle:{" "}
                <strong className="text-white">
                  the more chaos you introduce at the generation stage, the
                  harder it is to work with the output later.
                </strong>{" "}
                Generate clean, get creative in the DAW.
              </p>
            </div>
            <ProTip>
              High Weirdness usually creates more editing work later — not more
              creativity. Save the experimentation for after you have a solid,
              mixable base track. The DAW is where you add character; Suno is
              where you establish direction.
            </ProTip>
          </div>

          {/* ── Part 8 ── */}
          <div id="stop-generating" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                8
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Stop Pressing Generate Like It Owes You Something
              </h2>
            </div>
            <p>Here is the habit that kills progress fastest:</p>
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(255,80,80,0.05)",
                border: "1px solid rgba(255,80,80,0.15)",
              }}
            >
              <p className="text-white font-semibold text-base mb-2">
                🚫 The Loop That Goes Nowhere
              </p>
              <p className="text-white/65 font-mono text-base leading-relaxed">
                Generate → do not like it → close → generate again → repeat
                until frustrated → conclude that Suno is bad → open it again
                tomorrow anyway
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-11.webp"
                alt="Don't Start from Scratch Every Time"
                className="w-full object-cover"
              />
            </div>
            <p>
              Every time you throw away a generated track and start fresh, you
              are also throwing away the idea that shaped it. And sometimes that
              idea was good — the execution just was not there yet.
            </p>
            <p>
              This is one of the most important mindset shifts when working with
              generative AI: you are not searching for the perfect output. You
              are developing material. The first generation is a draft. The
              second is a refinement. The third might be the one.
            </p>
            <p>
              Suno works best when you{" "}
              <strong className="text-white">
                develop what you have found
              </strong>{" "}
              rather than constantly searching for something new. The goal is
              refinement, not lottery.
            </p>
          </div>

          {/* ── Part 9 ── */}
          <div id="extend-cover-upload" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                9
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Extend, Cover, Upload — Your Development Toolkit
              </h2>
            </div>
            <p>
              Three tools. Learn them, use them constantly. These are the
              features that separate casual Suno users from people who actually
              finish tracks.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-12.webp"
                alt="Extend · Cover · Upload"
                className="w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div
                className="rounded-xl p-5 flex gap-4 items-start"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <span className="text-xl flex-shrink-0">▶️</span>
                <div>
                  <p className="text-white font-semibold text-base mb-2">
                    Extend — Continue What Is Working
                  </p>
                  <p className="text-white/65 text-base leading-relaxed">
                    Extend continues an existing track while preserving its
                    character. It is not a new generation — it is a
                    continuation. The sound stays consistent, the vibe carries
                    through, and you get longer, more cohesive material to work
                    with. Every time you would generate a new track from scratch
                    because the existing one is too short, use Extend instead.
                  </p>
                </div>
              </div>
              <div
                className="rounded-xl p-5 flex gap-4 items-start"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <span className="text-xl flex-shrink-0">🔄</span>
                <div>
                  <p className="text-white font-semibold text-base mb-2">
                    Cover — A/B Test Your Track
                  </p>
                  <p className="text-white/65 text-base leading-relaxed">
                    Cover creates an alternative version of the same idea —
                    different delivery, different feel, same underlying DNA.
                    Think of it as giving the same script to a different actor
                    and seeing what happens. Use it when you like the structure
                    but something about the execution is not quite right.
                  </p>
                </div>
              </div>
              <div
                className="rounded-xl p-5 flex gap-4 items-start"
                style={{
                  background: "rgba(201,168,76,0.07)",
                  border: "1px solid rgba(201,168,76,0.25)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <span className="text-xl flex-shrink-0">⬆️</span>
                <div>
                  <p className="text-white font-semibold text-base mb-2">
                    Upload Audio — Where It Gets Genuinely Powerful
                  </p>
                  <p className="text-white/65 text-base leading-relaxed">
                    You can upload your own hummed melody, guitar riff, or
                    rhythm pattern — and Suno will develop it. This is the mode
                    where AI stops being a generator and becomes a collaborator.
                    Your melodic instinct, Suno's production capability. The
                    combination is where genuinely original music comes from.
                  </p>
                  <div
                    className="mt-3 rounded-lg p-3 text-sm"
                    style={{
                      background: "rgba(201,168,76,0.08)",
                      color: "#C9A84C",
                    }}
                  >
                    → This is the closest thing to actual co-writing with AI.
                    Use it.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Part 10 ── */}
          <div id="personas" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                10
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Personas — Locking In Your Sound
              </h2>
            </div>
            <p>
              Once you have found a sound you like — a particular character, a
              specific feel that works for your project — you can save it as a{" "}
              <strong className="text-white">Persona</strong>.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-13.webp"
                alt="Personas: Saving Your Sound"
                className="w-full object-cover"
              />
            </div>
            <p>
              A Persona is not a copy. It is a reference point — a saved sonic
              identity you can return to across multiple tracks without
              rebuilding the same foundation every time.
            </p>
            <p>
              In practice, that means album consistency becomes easier: same
              vocal character, same palette, same energy, but without starting
              every session from zero.
            </p>
            <div
              className="rounded-xl p-4 flex gap-3"
              style={{
                background: "rgba(201,168,76,0.07)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <span className="text-lg">🎯</span>
              <p className="text-white/65 text-base leading-relaxed">
                Personas are especially useful for{" "}
                <strong className="text-white">
                  album projects, YouTube channels, and client work
                </strong>{" "}
                — anywhere you need your music to have a recognizable, coherent
                sound across multiple pieces.
              </p>
            </div>
          </div>

          {/* ── Part 11 ── */}
          <div id="demo-machine" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                11
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Suno Is a Demo Machine. A Very Good One
              </h2>
            </div>
            <p>Let us be completely honest about something.</p>
            <p>
              No matter how good your Suno track sounds in the player, it is
              still a demo. A good demo — sometimes a great demo — but a demo.
              The final result, the one people actually listen to and remember,
              is born in post-production.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-14.webp"
                alt="Suno = Demo, Not a Release"
                className="w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-5 flex flex-col gap-2"
                style={{
                  background: "rgba(201,168,76,0.07)",
                  border: "1px solid rgba(201,168,76,0.25)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  🎵 Suno gives you
                </p>
                <ul className="flex flex-col gap-2 text-white/65 text-base">
                  <li>→ The idea and direction</li>
                  <li>→ The structure and arrangement</li>
                  <li>→ The character and vocal style</li>
                  <li>→ The emotional arc of the track</li>
                </ul>
              </div>
              <div
                className="rounded-xl p-5 flex flex-col gap-2"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-white font-semibold text-base">
                  🎚️ Your DAW gives you
                </p>
                <ul className="flex flex-col gap-2 text-white/65 text-base">
                  <li>→ The mix balance and separation</li>
                  <li>→ Spatial depth and dimension</li>
                  <li>→ Vocal treatment and clarity</li>
                  <li>→ The final competitive master</li>
                </ul>
              </div>
            </div>
            <p>
              Listeners do not care how a track was made. They only care how it
              sounds. A Suno-generated track with professional{" "}
              <a
                href="/mixing-mastering"
                style={{ color: "#C9A84C", textDecoration: "underline" }}
              >
                mixing and mastering
              </a>{" "}
              sounds better than a traditionally recorded track that was never
              properly mixed. The tools do not matter. The result does.
            </p>
            <p>
              Suno is a spectacular starting point. It is not the finish line.
              The next step after Suno is stems, balance, vocal treatment,
              arrangement detail — all the things that separate a demo from
              something that actually hits the way you intended.
            </p>
            <p>
              Stems are where that work starts, and pulling them out of a
              finished song is its own craft:{" "}
              <a
                href="/blog/suno-advanced-split-clean-instrumental"
                style={{ color: "#C9A84C", textDecoration: "underline" }}
              >
                building a cleaner instrumental with Advanced Split
              </a>{" "}
              covers the separation modes and how the parts go back together.
            </p>
          </div>

          {/* ── v5.5 Update ── */}
          <div id="v55-update" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                🆕
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                What's New in v5.5 — Voice, Style & Taste
              </h2>
            </div>

            <div
              className="rounded-xl p-4 flex gap-3 items-start"
              style={{
                background: "rgba(201,168,76,0.07)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <span className="text-lg flex-shrink-0">📅</span>
              <p className="text-white/65 text-base leading-relaxed">
                Suno v5.5 released March 26, 2026. This is not an audio engine
                update — it is a philosophy shift. Previous versions competed on
                sound quality. v5.5 competes on identity. Three new features:{" "}
                <strong className="text-white">
                  Voices, Custom Models, My Taste
                </strong>
                .
              </p>
            </div>

            {/* Voices */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-white">
                🎤 Voices — Your Voice in Your Tracks
              </h3>
              <p>
                The single most requested feature in Suno's history. You can now
                upload a recording of your own voice — and Suno will generate
                tracks using it. Not a random AI vocalist. You.
              </p>
              <p>
                For singers, this means demoing new songs without setting up a
                mic session — just hum an idea into Suno and hear yourself in a
                full production. For non-singers, it is a chance to hear your
                own voice in music for the first time, which is a genuinely
                surprising experience.
              </p>

              <div className="rounded-2xl overflow-hidden border border-white/5">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/images/suno-16.webp"
                  alt="Voices in Suno v5.5 — voice cloning"
                  className="w-full object-cover"
                />
              </div>

              <p>
                <strong className="text-white">How to activate:</strong>
              </p>
              <div className="flex flex-col gap-3">
                {[
                  {
                    step: "01",
                    title: "Record your voice",
                    desc: "Upload audio of yourself singing or speaking. WAV or MP3. 30–60 seconds of clean material is enough to build a solid voice model.",
                  },
                  {
                    step: "02",
                    title: "Verification",
                    desc: "Suno gives you a random phrase to read aloud. You record it and the system compares it against your uploaded audio to confirm it is actually your voice.",
                  },
                  {
                    step: "03",
                    title: "Voice appears in your panel",
                    desc: "Once verified, your voice shows up in your account. Select it when generating instead of a random AI vocalist. Only you can see and use it.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-4 flex gap-4 items-start"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span
                      className="text-2xl font-bold flex-shrink-0"
                      style={{ color: "rgba(201,168,76,0.25)" }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="text-white font-medium text-sm">
                        {item.title}
                      </p>
                      <p className="text-white/65 text-base mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <p className="text-white font-semibold text-base">
                  🎙️ Why recording quality matters more than you think
                </p>
                <p className="text-white/65 text-base leading-relaxed">
                  Suno trains the voice model on whatever audio you give it. If
                  your recording has air conditioning hum, room reverb,
                  background music, or street noise — all of that gets baked
                  into the model. The result: when the model generates your
                  voice in a track, it carries those artifacts with it. The
                  vocal sounds muddy, unstable, or artificially processed in
                  ways you cannot fix after the fact.
                </p>
                <p className="text-white/65 text-base leading-relaxed mt-1">
                  This is not a post-processing problem — it is a training data
                  problem. No algorithm can remove noise that is already part of
                  the model. The only fix is a clean source recording.
                </p>
                <p className="text-white/65 text-base leading-relaxed mt-1">
                  Optimal conditions: a quiet room, a decent microphone or
                  quality headset, close mic placement. Recording early in the
                  morning or late at night when street noise is minimal is not
                  overthinking it — it actually makes a difference. One good
                  voice recording made once is an investment. A noisy recording
                  is a limitation you carry into every track you make with it.
                </p>
              </div>

              <div
                className="rounded-xl p-4 flex gap-3 items-start"
                style={{
                  background: "rgba(255,100,80,0.06)",
                  border: "1px solid rgba(255,100,80,0.2)",
                }}
              >
                <span className="text-lg flex-shrink-0">⚠️</span>
                <div>
                  <p className="text-white font-semibold text-base mb-1">
                    Read this before activating
                  </p>
                  <p className="text-white/65 text-base leading-relaxed">
                    Activating Voices requires checking a consent box that
                    grants Suno permission to use your voice data to train their
                    models broadly — not just your private instance. This is not
                    optional. Without it, the feature does not activate. Decide
                    consciously. Pro and Premier accounts only.
                  </p>
                </div>
              </div>

              <div
                className="rounded-xl p-4 flex gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span className="text-lg">🔒</span>
                <p className="text-white/65 text-base leading-relaxed">
                  Your voice is private by default — only your account can use
                  it to generate songs. Voice sharing is listed as a future
                  feature but is not live yet.
                </p>
              </div>
            </div>

            {/* Custom Models */}
            <div className="flex flex-col gap-4 pt-2">
              <h3 className="text-lg font-semibold text-white">
                🎛️ Custom Models — Suno Trained on Your Music
              </h3>
              <p>
                Upload your own tracks made outside Suno and the model learns
                your style. After training, it generates music that sounds more
                like you — your genre preferences, your characteristic
                instrument choices, your sonic aesthetic — rather than a generic
                AI average.
              </p>
              <p>
                The logic is similar to DAW presets and templates, except
                instead of saving plugin settings you are curating a training
                set. The model picks up surface-level characteristics — timbre,
                genre markers, instrumental texture — reliably. Deeper
                compositional tendencies like arrangement restraint, timing, and
                dynamic contrast are harder to encode. The more distinctive your
                style, the more interesting the result.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div
                  className="rounded-xl p-4 flex flex-col gap-2"
                  style={{
                    background: "rgba(201,168,76,0.07)",
                    border: "1px solid rgba(201,168,76,0.25)",
                  }}
                >
                  <p className="text-white font-semibold text-xs uppercase tracking-widest">
                    Availability
                  </p>
                  <p className="text-white/65 text-base">
                    Up to 3 custom models per account. Pro and Premier only.
                  </p>
                </div>
                <div
                  className="rounded-xl p-4 flex flex-col gap-2"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p className="text-white font-semibold text-xs uppercase tracking-widest">
                    Best use case
                  </p>
                  <p className="text-white/65 text-base">
                    YouTube channel, album project, client work — anywhere you
                    need a consistent, recognizable sound across multiple
                    tracks.
                  </p>
                </div>
              </div>
            </div>

            {/* My Taste */}
            <div className="flex flex-col gap-4 pt-2">
              <h3 className="text-lg font-semibold text-white">
                ✨ My Taste — Suno That Learns You
              </h3>
              <p>
                Free for all users. Suno tracks what you generate, which genres
                and moods you choose, what you like and what you skip — and
                gradually builds a preference profile. When you hit the magic
                wand during generation, My Taste applies that accumulated
                context and nudges results toward what you typically enjoy,
                without any explicit instructions in the prompt.
              </p>
              <p>
                It works better the more consistently you use Suno — and the
                more honest you are in your Library filtering. Like blues rock
                and dislike pop → My Taste notices. Like everything
                indiscriminately → the system cannot figure out what you
                actually want and helps less. Filter your Library honestly. It
                feeds directly into this.
              </p>

              <div
                className="rounded-xl p-4 flex gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span className="text-lg">💡</span>
                <p className="text-white/65 text-base leading-relaxed">
                  My Taste is the easiest way to start getting more personalised
                  results from Suno immediately — no setup, no uploads, no
                  subscription tier required. It just needs time and consistent
                  use to build up.
                </p>
              </div>
            </div>

            <ProTip>
              v5.5 is an additive update. Everything that worked in v5 still
              works. Voices, Custom Models, and My Taste are layers on top of
              the same engine. Start with My Taste right now — it is free and
              starts working immediately. Come back to Voices and Custom Models
              once you have a quality voice recording and a musical catalog
              worth training on.
            </ProTip>
          </div>

          {/* ── Field notes ── */}
          <div id="field-notes" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                🔍
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                Field Notes from the Community
              </h2>
            </div>
            <p>
              Everything above comes from my own sessions. But I also spend a
              lot of time in r/SunoAI and the long-running forum threads —
              partly to steal good ideas, partly to check whether my habits
              still hold up as the model changes. Here are the community
              findings I have verified myself and now use. Consider this the
              “things people learn the hard way” section.
            </p>
            <div className="flex flex-col gap-4">
              {[
                {
                  title: "The [End] tag is not optional",
                  body: "The single highest-ROI tag you can add. Without [End] on its own line at the bottom of your lyrics, Suno loves to keep generating past the natural finish — fading out mid-verse or rambling instrumentally until the hard cutoff. One well-known community breakdown of “why did Suno ignore my tags?” posts put this fix at number one, and my own hit rate agrees: since I started closing every song with [Outro] followed by [End], awkward endings dropped to almost zero.",
                },
                {
                  title: "The Exclude Styles paradox",
                  body: "The most common complaint thread in the whole subreddit: you write “no piano” and Suno decides piano is the love of your life. Negation is genuinely weak in these models — naming a thing, even to ban it, still puts it on the table. What works better: describe what you DO want densely enough that there is no room left for the unwanted element, and keep the Exclude field for broad genre words rather than sentences. Excluding specific instruments works occasionally; excluding a mood almost never does.",
                },
                {
                  title:
                    "Keep the style prompt under ~100 words — and give it a BPM",
                  body: "Two findings that keep being rediscovered independently. Style prompts past roughly a hundred words start diluting themselves — the model averages everything and you get generic soup. And a concrete tempo (“75 BPM”, “138 BPM”) does more for usability than three adjectives: generic prompts produce random tempos, and a wrong tempo kills a track faster than a wrong instrument. Short, specific, numbered — then A/B test one variable at a time.",
                },
                {
                  title:
                    "Persona users: 25–30% audio influence, familiar instrumentation",
                  body: "The consistent-voice-across-an-album problem has a semi-reliable recipe from people who shipped full albums: keep Audio Influence around 25–30% (higher and the persona drags its old melody into the new song), write the style description strong enough to override the persona’s ‘memory’, and — the least obvious one — keep some of the instrumentation from the track the persona was created on. The voice was learned in that context, and it stays recognisably itself when the context stays familiar.",
                },
                {
                  title: "A v5.5 reality check",
                  body: "The community is genuinely split on v5.5 — pronunciation clearly improved, but a loud camp reports flatter, less organic output and, more importantly, changed behaviour of personas created on older models. My advice from watching those threads: before rendering anything long-form on v5.5, regenerate one old track and compare. New model versions silently affect old personas, and finding that out on track nine of an album is the expensive way. The most sensible pattern I keep seeing (and now use myself): a hybrid workflow — draft and explore on v5.5, then re-generate or cover the keeper on v5, which still sounds more organic for most genres. Use models for their strengths instead of waiting for one to be perfect.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5 flex flex-col gap-2"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderLeft: "3px solid #C9A84C",
                  }}
                >
                  <p className="text-white font-semibold text-sm">
                    {item.title}
                  </p>
                  <p className="text-white/65 text-sm">{item.body}</p>
                </div>
              ))}
            </div>
            <ProTip>
              Treat community lifehacks the way you treat plugin presets: a
              starting point, not gospel. Every Suno version quietly rebalances
              what works — the [End] tag survived four model versions, the
              JSON-formatting tricks did not. Verify on your own material before
              building a workflow around anything, including this article.
            </ProTip>
          </div>

          {/* ── Checklist ── */}
          <div id="checklist" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                ✓
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                The Pre-Generation Checklist
              </h2>
            </div>
            <p>
              Before you hit Generate, run through this. Every time. It takes
              thirty seconds and saves you from generating tracks you will
              immediately discard.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/5">
              <img
                loading="lazy"
                decoding="async"
                src="/images/suno-15.webp"
                alt="Checklist"
                className="w-full object-cover"
              />
            </div>
            <InteractiveChecklist />
          </div>

          {/* ── FAQ ── */}
          <div id="faq" className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "#C9A84C",
                }}
              >
                ?
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                FAQ: Instrumental Tracks & No Vocals
              </h2>
            </div>
            <p>
              The questions people ask most often about keeping Suno purely
              instrumental — answered with the same logic covered above: Custom
              Mode, the style prompt, and the bracket rule.
            </p>
            <div className="flex flex-col gap-3">
              {faqItems.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5 flex flex-col gap-2"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p className="text-white font-medium text-sm">{item.q}</p>
                  <p className="text-white/65 text-base leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Final thought ── */}
          <div className="flex flex-col gap-1">
            <div
              className="w-full h-px"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <div
              className="rounded-2xl p-8 flex flex-col gap-4 mt-4"
              style={{
                background: "rgba(201,168,76,0.07)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <h3 className="text-xl font-semibold text-white">
                Final Thought
              </h3>
              <p className="text-white/65 text-base leading-relaxed">
                Working with Suno is a skill. Not a prompt hack, not a secret
                formula — a skill. The kind that develops through regular
                practice, honest listening, and a willingness to understand the
                tool rather than fight with it.
              </p>
              <p className="text-white/65 text-base leading-relaxed">
                The musicians who get the most out of Suno are not the ones who
                found the magic prompt. They are the ones who understood the
                logic, built a workflow, and kept showing up. They treat it like
                a collaborator rather than a vending machine.
              </p>
              <p className="text-white/65 text-base leading-relaxed">
                Suno accelerates your learning curve. It does not replace the
                work. The work is still yours — and that is a good thing.
                Because the work is also where the music actually lives.
              </p>
              <p className="text-white font-semibold mt-2 text-lg">
                Now go make something.
              </p>
            </div>
          </div>

          {/* ── CTA ── */}
          <div
            className="rounded-2xl p-8 text-center flex flex-col items-center gap-4"
            style={{
              background: "rgba(201,168,76,0.07)",
              border: "1px solid rgba(201,168,76,0.25)",
            }}
          >
            <h3 className="text-xl font-semibold text-white">
              Not sure what your track needs?
            </h3>
            <p className="text-white/65 text-base max-w-md">
              Send it and hear a 60-second preview for €15 — an honest assessment
              and an exact price, no commitment.
            </p>
            <a
              href="/free-track-preview"
              className="inline-flex items-center gap-2 text-black font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition text-sm"
              style={{ backgroundColor: "#C9A84C" }}
            >
              Get a Preview · €15 →
            </a>
          </div>

          <SunoCta lang="en" />

          <RelatedPosts slug="suno-guide-2026" />
        </div>
      </div>
    </div>
  );
}
