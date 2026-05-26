import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  Cat,
  CirclePlay,
  Clapperboard,
  ClipboardCheck,
  Coffee,
  CookingPot,
  Crown,
  Dog,
  Dumbbell,
  Feather,
  Film,
  Flower2,
  Gamepad2,
  Goal,
  GraduationCap,
  Heart,
  Martini,
  Megaphone,
  Menu,
  Moon,
  NotebookPen,
  Paintbrush,
  Palette,
  PawPrint,
  Sparkles,
  Sprout,
  Star,
  Soup,
  Trophy,
  Tv,
  X,
} from 'lucide-react';
import 'lenis/dist/lenis.css';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const avatarImages = {
  full: '/Lizzie_cutout.png',
  face: '/Lizzie_side_cutout.png',
};

const navLinks = [
  { label: 'SKILLS', href: '#skills' },
  { label: 'DREAMS', href: '#dreams' },
  { label: 'LOVES', href: '#loves' },
  { label: 'FILMS', href: '#films' },
  { label: 'NOTE', href: '#note' },
];

const skills = [
  {
    label: 'Journaling',
    tile: 'Journal',
    icon: NotebookPen,
    note: 'Private pages, public-level emotional intelligence.',
  },
  {
    label: 'Writer',
    icon: Feather,
    note: 'Turns tiny feelings into actual scenes and sentences.',
  },
  {
    label: 'Certification',
    tile: 'Certs',
    icon: Trophy,
    note: 'Learns, collects proof, then pretends it was casual.',
  },
  {
    label: 'Shoot',
    icon: Camera,
    note: 'Frames moments like they are already part of a film.',
  },
  {
    label: 'Direct',
    icon: Clapperboard,
    note: 'Knows the vibe, the shot, and the drama level required.',
  },
  {
    label: 'Content Creator',
    tile: 'Creator',
    icon: Megaphone,
    note: 'Can make ordinary life look like a main-character edit.',
  },
  {
    label: 'Manage',
    icon: ClipboardCheck,
    note: 'Chaos around me; still somehow I keep the plan alive.',
  },
  {
    label: 'Painting',
    icon: Palette,
    note: 'My softest skill and probably the most honest one.',
  },
];

const dreamLog = [
  {
    title: 'Make short films',
    kicker: 'Scene 01',
    icon: Film,
    body: 'Start small, shoot messy, learn fast, and let the first few films be experiments instead of pressure.',
  },
  {
    title: 'Build a profitable business',
    kicker: 'Plot twist',
    icon: BriefcaseBusiness,
    body: 'The idea may feel impossible now. That is normal. Profitable things usually begin as delusional notes.',
  },
  {
    title: 'Study more',
    kicker: 'Arc upgrade',
    icon: GraduationCap,
    body: 'More learning, more choices, more power over the life I refuse to shrink into.',
  },
  {
    title: 'Stay independent',
    kicker: 'No cage',
    icon: Crown,
    body: 'Not a background character. Not trapped by expectations. Definitely not built for a small life.',
  },
  {
    title: 'Zero nonsense love',
    kicker: 'Future clause',
    icon: Heart,
    body: 'Future husband must survive dramatic tea sessions, strong opinions, and very serious pink-coded judgement.',
  },
];

const loveItems = [
  ['Tea', Coffee],
  ['Butter chicken', Soup],
  ['Pink', Heart],
  ['Cats', Cat],
  ['Dogs', Dog],
  ['Animals', PawPrint],
  ['Boots', Star],
  ['Cowboys', Crown],
  ['Pirates', Sparkles],
  ['Art crafts', Paintbrush],
  ['Planting', Sprout],
  ['Sports', Dumbbell],
  ['Football', Goal],
  ['Badminton', Feather],
  ['TV marathons', Tv],
  ['Sleeping', Moon],
  ['Horse riding', Sparkles],
  ['Go kart', CirclePlay],
  ['Games', Gamepad2],
  ['Cooking experiments', CookingPot],
  ['Making drinks', Martini],
];

const filmIdeas = [
  {
    title: 'Pink Room Monologue',
    format: 'Short film / 03 min',
    logline: 'I record a confession to my future self before deleting it, then record the honest version.',
  },
  {
    title: 'The Cat Knows',
    format: 'Comedy scene / 02 min',
    logline: 'A cat silently judges every bad decision in the room and somehow becomes the main narrator.',
  },
  {
    title: 'Business Maybe',
    format: 'Pilot idea / 05 min',
    logline: 'I write a business idea I do not believe in yet, then accidentally start taking it seriously.',
  },
];

const palette = ['#b266ff', '#d8b2ff', '#ffb2ff', '#fbd8fb', '#ff66ff'];

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total <= 0 ? 0 : window.scrollY / total);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return progress;
}

function useLenisScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.05,
      smoothWheel: true,
      anchors: {
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      },
    });

    const updateScrollTrigger = () => ScrollTrigger.update();
    const runLenis = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', updateScrollTrigger);
    gsap.ticker.add(runLenis);
    gsap.ticker.lagSmoothing(0);

    const scrollToCurrentHash = () => {
      if (!window.location.hash) return;
      lenis.scrollTo(window.location.hash, { immediate: true, force: true });
      ScrollTrigger.refresh();
      ScrollTrigger.update();
    };

    requestAnimationFrame(scrollToCurrentHash);
    const hashTimer = window.setTimeout(scrollToCurrentHash, 250);
    window.addEventListener('hashchange', scrollToCurrentHash);

    return () => {
      window.clearTimeout(hashTimer);
      window.removeEventListener('hashchange', scrollToCurrentHash);
      lenis.off('scroll', updateScrollTrigger);
      gsap.ticker.remove(runLenis);
      lenis.destroy();
    };
  }, []);
}

function useScrollAnimations(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 72, rotate: -1.5 },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          },
        );
      });

      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.065,
            scrollTrigger: {
              trigger: group,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          },
        );
      });

      gsap.utils.toArray('[data-float]').forEach((element) => {
        gsap.to(element, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.utils.toArray('[data-track]').forEach((element) => {
        gsap.fromTo(
          element,
          { xPercent: 5 },
          {
            xPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });

      gsap.fromTo(
        '[data-hero-title]',
        { yPercent: 0 },
        {
          yPercent: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        '[data-hero-avatar]',
        { yPercent: 0, rotate: -2 },
        {
          yPercent: 13,
          rotate: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
      });
    }, scope);

    const refreshOnLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshOnLoad);

    return () => {
      window.removeEventListener('load', refreshOnLoad);
      ctx.revert();
    };
  }, [scopeRef]);
}

function CustomCursor() {
  useEffect(() => {
    const move = (event) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <>
      <div className="custom-cursor" aria-hidden="true" />
      <div className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed right-4 top-1/2 z-[70] hidden h-48 w-px -translate-y-1/2 bg-[#120018]/15 lg:block">
      <div
        className="absolute left-0 top-0 h-full w-full origin-top bg-[#ff66ff]"
        style={{ transform: `scaleY(${progress})` }}
      />
    </div>
  );
}

function SiteTexture() {
  return (
    <div className="site-texture" aria-hidden="true">
      <span className="site-coordinate site-coordinate-left">LIZZIE / CREATIVE FILE 01</span>
      <span className="site-coordinate site-coordinate-right">FERNANDES ARCHIVE</span>
    </div>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute left-0 top-0 z-50 w-full px-5 py-5 sm:px-8 lg:px-12">
      <nav className="flex items-center justify-between text-[#120018]">
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] sm:text-sm"
          aria-label="Lizzie Fernandes home"
        >
          <span className="nav-avatar-mark" aria-hidden="true">
            <img src={avatarImages.face} alt="" draggable="false" />
          </span>
          Lizzie Fernandes
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-black uppercase tracking-[0.22em] text-[#120018]/65 transition hover:text-[#ff66ff]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#note"
            className="hidden items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[#120018] sm:inline-flex"
          >
            My Note
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#120018]/40 transition hover:border-[#ff66ff] hover:bg-[#ff66ff] hover:text-white">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#120018]/35 text-[#120018] transition hover:bg-[#120018] hover:text-white lg:hidden"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mt-5 border-y border-[#120018]/15 bg-[#fbd8fb]/85 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-2 py-2 font-display text-4xl uppercase leading-none tracking-[0.02em] text-[#120018]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Marquee({ items, dark = false }) {
  return (
    <div className={`marquee ${dark ? 'marquee-dark' : ''}`} aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function SectionIntro({ eyebrow, title, body, side }) {
  return (
    <div data-reveal className="section-intro mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[14rem_1fr] lg:px-12">
      <div className="section-intro-meta">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#120018]/45">{eyebrow}</p>
        {side && (
          <p className="mt-8 hidden max-w-[11rem] text-[10px] font-black uppercase leading-5 tracking-[0.22em] text-[#120018]/38 lg:block">
            {side}
          </p>
        )}
      </div>
      <div>
        <h2 className="max-w-[9ch] font-display text-6xl uppercase leading-[0.86] tracking-[0.02em] text-[#120018] sm:text-7xl md:text-8xl lg:text-[7.6rem] xl:text-[9rem]">
          {title}
        </h2>
        {body && (
          <p className="mt-6 max-w-xl text-sm font-extrabold uppercase leading-7 tracking-[0.12em] text-[#120018]/58 lg:ml-[18%]">
            {body}
          </p>
        )}
      </div>
    </div>
  );
}

function PixelAvatar() {
  return (
    <div data-hero-avatar className="avatar-stage">
      <div className="avatar-halo" aria-hidden="true" />
      <img
        src={avatarImages.full}
        alt="Pixel-style avatar in a pink top and baggy jeans"
        className="avatar-image"
        draggable="false"
      />
      <div className="sticker sticker-cat">
        <PawPrint className="h-4 w-4" aria-hidden="true" />
        Lizzie mode
      </div>
      <div className="sticker sticker-secret">Secretly pink</div>
    </div>
  );
}

function CuteFloaters() {
  return (
    <div className="cute-floaters" aria-hidden="true">
      <span className="floaty-sticker floaty-one">
        <Heart className="h-5 w-5" />
      </span>
      <span className="floaty-sticker floaty-two">
        <PawPrint className="h-5 w-5" />
      </span>
      <span className="floaty-sticker floaty-three">
        <Sparkles className="h-5 w-5" />
      </span>
      <span className="floaty-sticker floaty-four">
        <Flower2 className="h-5 w-5" />
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate min-h-screen overflow-hidden text-[#120018]">
      <Navigation />
      <CuteFloaters />

      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="absolute left-[9%] top-[18%] hidden rotate-[-10deg] text-[10px] font-black uppercase leading-5 tracking-[0.22em] text-[#120018]/45 md:block">
        Nobody was supposed to know
        <br />
        pink is my color.
      </div>

      <main className="relative z-10 grid min-h-screen items-center gap-6 px-5 pb-10 pt-28 sm:px-8 sm:pb-16 lg:grid-cols-[1.06fr_0.94fr] lg:px-12 lg:pt-20">
        <div className="relative">
          <div data-reveal className="hero-tags mb-7 flex flex-wrap gap-2 sm:gap-3">
            {['writer', 'director', 'creator', 'manager'].map((item) => (
              <span key={item} className="rounded-full border border-[#120018]/20 bg-white/30 px-3 py-2 text-[9px] font-black uppercase tracking-[0.16em] sm:px-4 sm:text-[10px] sm:tracking-[0.2em]">
                {item}
              </span>
            ))}
          </div>

          <h1
            data-hero-title
            className="hero-title font-display uppercase leading-[0.78] tracking-[0.01em] text-[#120018]"
          >
            <span className="block">Lizzie</span>
            <span className="block text-[#ff66ff] sm:pl-[0.08em]">Fernandes</span>
          </h1>

          <div data-reveal className="mt-7 grid max-w-2xl gap-5 border-l border-[#120018]/25 pl-4 sm:mt-8 sm:pl-5 md:grid-cols-[1fr_auto] md:items-end">
            <p className="hero-copy text-[13px] font-extrabold uppercase leading-6 tracking-[0.04em] text-[#120018]/68 sm:text-sm sm:leading-7 sm:tracking-[0.12em]">
              I journal, write, shoot, direct, create content, manage chaos, paint when words
              are not enough, and keep all my big plans inside pink little files.
            </p>
            <a
              href="#skills"
              className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[#120018]"
            >
              Enter diary
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#120018] text-white">
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <PixelAvatar />
      </main>

      <div className="hero-bottom-strip">
        {['tea', 'films', 'painting', 'football', 'badminton', 'cats', 'business someday', 'butter chicken'].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState(0);
  const active = skills[activeSkill];
  const ActiveIcon = active.icon;

  return (
    <section id="skills" className="relative overflow-hidden bg-[#fbd8fb] py-24 text-[#120018] sm:py-32">
      <SectionIntro
        eyebrow="// 01 skill shelf"
        title="I Can Make A Scene"
        body="Not in the bad way. In the writer, shooter, director, content creator, notebook-full-of-ideas way."
        side="Tap the cards. My personality has departments."
      />

      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-12">
        <div data-stagger className="grid min-w-0 gap-3 sm:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            const active = activeSkill === index;
            return (
              <div key={skill.label} data-stagger-item className="skill-tile-shell">
                <button
                  type="button"
                  onClick={() => setActiveSkill(index)}
                  onFocus={() => setActiveSkill(index)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setActiveSkill(index);
                  }}
                  className={`skill-tile group text-left ${active ? 'skill-tile-active' : ''}`}
                >
                  <span className="mb-9 flex items-center justify-between">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em]">0{index + 1}</span>
                  </span>
                  <span className="skill-tile-label block font-display uppercase leading-[0.92] tracking-[0.02em]">
                    {skill.tile ?? skill.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <aside data-reveal className="skill-feature min-w-0">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#120018]/45">
                Current file / {active.label}
              </p>
              <h3 className="skill-feature-title mt-6 font-display uppercase leading-[0.82] tracking-[0.02em]">
                {active.tile ?? active.label}
              </h3>
            </div>
            <ActiveIcon className="h-12 w-12 text-[#ff66ff]" aria-hidden="true" />
          </div>
          <p className="mt-10 max-w-xl text-sm font-extrabold uppercase leading-7 tracking-[0.12em] text-[#120018]/65">
            {active.note}
          </p>
          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {['soft skill', 'main character', 'in progress'].map((tag) => (
              <span key={tag} className="border border-[#120018]/18 bg-white/35 px-4 py-4 text-xs font-black uppercase tracking-[0.16em]">
                {tag}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function DreamsSection() {
  return (
    <section id="dreams" className="relative overflow-hidden bg-[#120018] py-24 text-[#fbd8fb] sm:py-32">
      <Marquee dark items={['STUDY MORE', 'MAKE FILMS', 'OWN THE FUTURE', 'NO SMALL LIFE']} />
      <div className="mx-auto mt-16 grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:px-12">
        <div data-reveal className="dream-manifesto">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#ffb2ff]/60">// 02 future manifesto</p>
          <div>
            <h2 className="mt-8 max-w-[7ch] font-display text-6xl uppercase leading-[0.86] tracking-[0.02em] text-white sm:text-7xl lg:text-[5.8rem] xl:text-[6.4rem]">
              Not Made For A Small Life
            </h2>
            <p className="mt-7 max-w-sm text-sm font-extrabold uppercase leading-7 tracking-[0.12em] text-[#fbd8fb]/65">
              My future is not fully planned, which is kind of the point. This page gives the chaos a map.
            </p>
          </div>

          <div className="dream-identity-card" aria-hidden="true">
            <img src={avatarImages.face} alt="" />
            <div>
              <p>Lizzie file</p>
              <span>Films / study / business / freedom</span>
            </div>
          </div>

          <div className="dream-pill-grid">
            {['short films', 'more study', 'profitable idea', 'own choices'].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div data-stagger className="dream-stack">
          {dreamLog.map((dream, index) => {
            const Icon = dream.icon;
            return (
              <article key={dream.title} data-stagger-item className="dream-card">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-[#ffb2ff]/60">
                      {dream.kicker}
                    </p>
                    <h3 className="mt-5 font-display text-5xl uppercase leading-[0.9] text-white sm:text-6xl lg:text-[5.5rem]">
                      {dream.title}
                    </h3>
                  </div>
                  <Icon className="h-8 w-8 text-[#ff66ff]" aria-hidden="true" />
                </div>
                <p className="mt-6 max-w-2xl text-sm font-bold uppercase leading-7 tracking-[0.12em] text-[#fbd8fb]/70">
                  {dream.body}
                </p>
                <span className="mt-8 block font-mono text-[10px] uppercase tracking-[0.24em] text-[#ffb2ff]/45">
                  dream log / 0{index + 1}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LovesSection() {
  return (
    <section id="loves" className="relative bg-[#ffb2ff] py-24 text-[#120018] sm:py-32">
      <SectionIntro
        eyebrow="// 03 love inventory"
        title="Tiny Obsessions, Big Personality"
        body="Tea, cats, boots, pirates, painting, plants, football, badminton, games I say I suck at, cooking I say I suck at, and pink that apparently no one knows about."
        side="This is the personal part. Keep it messy."
      />

      <div data-stagger className="love-grid mx-auto mt-14 grid max-w-7xl gap-3 px-5 sm:px-8 md:grid-cols-3 lg:grid-cols-4 lg:px-12">
        {loveItems.map(([item, Icon], index) => (
          <article key={item} data-stagger-item className={`love-chip ${index % 5 === 0 ? 'love-chip-large' : ''}`}>
            <div className="flex items-start justify-between gap-4">
              <Icon className="h-6 w-6 text-[#ff66ff]" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#120018]/38">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-8 font-display text-4xl uppercase leading-none tracking-[0.02em] sm:text-5xl">
              {item}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function FilmsSection() {
  return (
    <section id="films" className="relative overflow-hidden bg-[#d8b2ff] py-24 text-[#120018] sm:py-32">
      <div className="film-strip" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>

      <SectionIntro
        eyebrow="// 04 film lab"
        title="Short Films As A Try"
        body="No pressure to be perfect. Just scenes, shots, tiny scripts, failed takes, better takes, and proof that I started."
        side="First films are allowed to be beautifully imperfect."
      />

      <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div data-reveal data-float className="lg:col-span-5">
          <div className="director-card">
            <img src={avatarImages.face} alt="" className="director-image" />
            <div className="absolute left-5 top-5 rounded-full bg-[#ff66ff] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white">
              Director mode
            </div>
          </div>
        </div>

        <div data-stagger className="grid gap-4 lg:col-span-7">
          {filmIdeas.map((idea, index) => (
            <article key={idea.title} data-stagger-item className="scene-card">
              <div className="flex items-start justify-between gap-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#120018]/42">{idea.format}</p>
                <CirclePlay className="h-7 w-7 text-[#ff66ff]" aria-hidden="true" />
              </div>
              <h3 className="mt-8 font-display text-5xl uppercase leading-[0.9] tracking-[0.02em] sm:text-6xl lg:text-[5.4rem]">
                {idea.title}
              </h3>
              <p className="mt-5 max-w-2xl text-sm font-extrabold uppercase leading-7 tracking-[0.12em] text-[#120018]/62">
                {idea.logline}
              </p>
              <span className="mt-8 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#120018]/38">
                scene draft / {String(index + 1).padStart(2, '0')}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PaletteSection() {
  return (
    <section className="bg-[#fbd8fb] py-20 text-[#120018]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[14rem_1fr] lg:px-12">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#120018]/45">My colors</p>
        <div data-stagger className="grid gap-3 sm:grid-cols-5">
          {palette.map((color) => (
            <div key={color} data-stagger-item className="palette-swatch" style={{ backgroundColor: color }}>
              <span>{color}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoteSection() {
  return (
    <section id="note" className="relative overflow-hidden bg-[#120018] text-[#fbd8fb]">
      <Marquee dark items={['FOR THE GIRL WHO WANTS MORE', 'MORE STORIES', 'MORE LIFE']} />
      <div className="mx-auto grid min-h-screen max-w-7xl content-between gap-16 px-5 py-20 sm:px-8 lg:px-12">
        <div data-reveal className="grid gap-10 lg:grid-cols-[1fr_0.86fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#ffb2ff]/55">// 05 final note</p>
            <h2 data-track className="mt-8 max-w-5xl font-display text-6xl uppercase leading-[0.86] tracking-[0.02em] text-white sm:text-7xl md:text-8xl lg:text-[8rem] xl:text-[9.5rem]">
              Dear Future Main Character
            </h2>
          </div>

          <div className="note-card lg:mt-28">
            <Cat className="mb-8 h-9 w-9 text-[#ff66ff]" aria-hidden="true" />
            <p className="text-sm font-extrabold uppercase leading-7 tracking-[0.12em] text-[#fbd8fb]/78">
              Study more. Paint more. Make the short film. Build the business when it stops sounding impossible.
              Stay funny, stay soft, stay impossible to reduce. Built from my chaos, organized by my best friend.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {['tea first', 'cats always', 'pink secretly', 'zero nonsense'].map((item) => (
                <span key={item} className="rounded-full border border-[#ffb2ff]/30 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#ffb2ff]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div data-reveal className="grid gap-8 border-t border-[#ffb2ff]/20 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-sm font-bold uppercase leading-7 tracking-[0.12em] text-[#fbd8fb]/65">
            This is not just a resume. It is proof that my world already has a style, a voice,
            and a future with room for every strange thing I love.
          </p>
          <a
            href="#home"
            className="group flex min-h-40 w-full max-w-sm items-end justify-between border border-[#ffb2ff]/35 bg-[#ff66ff]/10 p-5 font-display text-5xl uppercase leading-none tracking-[0.02em] text-white transition hover:bg-[#ff66ff] sm:text-6xl lg:w-80"
          >
            Back To Top
            <ArrowUpRight className="h-8 w-8 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const appRef = useRef(null);

  useLenisScroll();
  useScrollAnimations(appRef);

  return (
    <div ref={appRef}>
      <SiteTexture />
      <CustomCursor />
      <ScrollProgress />
      <Hero />
      <SkillsSection />
      <DreamsSection />
      <LovesSection />
      <FilmsSection />
      <PaletteSection />
      <NoteSection />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
