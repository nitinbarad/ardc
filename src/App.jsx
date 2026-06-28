import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  Car,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Menu,
  Youtube,
} from "lucide-react";
import { Brand } from "./components/Brand.jsx";
import { Button } from "./components/Button.jsx";
import { TrackMap } from "./components/TrackMap.jsx";
import { WebGLBackground } from "./components/WebGLBackground.jsx";
import { useCountUp } from "./hooks/useCountUp.js";
import {
  benefits,
  contactItems,
  eventCards,
  footerLinks,
  heritageTimeline,
  navItems,
  tiers,
} from "./data/homepage.js";

gsap.registerPlugin(ScrollTrigger);

const navHref = {
  Membership: "#membership",
  Events: "#events",
  Experiences: "#experiences",
  Competition: "#events",
  Officials: "#officials",
  About: "#heritage",
  Contact: "#contact",
};

export default function App() {
  const rootRef = useRef(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    });

    let raf = 0;
    const animate = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const magneticCleanups = [];
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 110,
        opacity: 0,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.14,
        delay: 0.12,
      });

      gsap.from(".hero__copy, .hero__actions, .hero__scroll", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.6,
      });

      gsap.utils.toArray(".reveal").forEach((node) => {
        gsap.from(node, {
          y: 42,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 82%",
          },
        });
      });

      gsap.utils.toArray("[data-parallax]").forEach((node) => {
        gsap.to(node, {
          yPercent: Number(node.dataset.parallax) || -10,
          ease: "none",
          scrollTrigger: {
            trigger: node.closest("section") || node,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      const heritageScene = root.querySelector(".heritage-scroll-scene");
      if (heritageScene) {
        const heritageSteps = gsap.utils.toArray("[data-heritage-step]", heritageScene);
        const heritageCards = gsap.utils.toArray("[data-heritage-card]", heritageScene);
        const heritageYears = gsap.utils.toArray("[data-heritage-year-item]", heritageScene);
        const heritageCursor = heritageScene.querySelector(".heritage-timeline__cursor");

        const updateHeritageState = (progress) => {
          const maxIndex = heritageSteps.length - 1;
          const activeIndex = Math.min(maxIndex, Math.floor(progress * heritageSteps.length));
          const stepProgress = maxIndex > 0 ? activeIndex / maxIndex : 0;
          const activeStep = heritageSteps[activeIndex];

          heritageScene.style.setProperty("--heritage-progress", progress.toFixed(3));
          heritageScene.style.setProperty("--heritage-step", `${(stepProgress * 100).toFixed(2)}%`);

          if (activeStep && heritageCursor) {
            const cursorY = activeStep.offsetTop + activeStep.offsetHeight / 2;
            heritageScene.style.setProperty("--heritage-cursor-y", `${cursorY.toFixed(1)}px`);
          }

          heritageSteps.forEach((step, index) => {
            step.classList.toggle("is-active", index === activeIndex);
            step.classList.toggle("is-past", index < activeIndex);
          });

          heritageCards.forEach((card, index) => {
            card.classList.toggle("is-active", index === activeIndex);
            card.classList.toggle("is-before", index < activeIndex);
            card.classList.toggle("is-after", index > activeIndex);
          });

          heritageYears.forEach((year, index) => {
            year.classList.toggle("is-active", index === activeIndex);
            year.classList.toggle("is-past", index < activeIndex);
          });
        };

        updateHeritageState(0);

        gsap.from(".heritage-copy > *", {
          y: 46,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: heritageScene,
            start: "top 72%",
          },
        });

        gsap.set(heritageCards, { transformPerspective: 1200 });
        gsap.set(".heritage-track__red", { strokeDashoffset: 860 });
        gsap.set(".heritage-track__white", { strokeDashoffset: 260 });

        const media = gsap.matchMedia();
        magneticCleanups.push(() => media.revert());

        media.add("(min-width: 1021px)", () => {
          const heritageTimelineAnimation = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: heritageScene,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 4.2)}`,
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: ({ progress }) => updateHeritageState(progress),
              onRefresh: ({ progress }) => updateHeritageState(progress),
            },
          });

          heritageTimelineAnimation
            .to(".heritage-progress__track b", { scaleY: 1 }, 0)
            .to(".heritage-track__red", { strokeDashoffset: 0 }, 0)
            .to(".heritage-track__white", { strokeDashoffset: -160 }, 0)
            .to(".heritage-track", { xPercent: -4, yPercent: 3 }, 0)
            .to(".year-outline", { xPercent: -3, yPercent: 2, scale: 1.035 }, 0)
            .to(".heritage__link", { color: "#ffffff", filter: "drop-shadow(0 0 18px rgba(225, 9, 20, 0.55))" }, 0.84);

          return () => {
            heritageTimelineAnimation.kill();
          };
        });

        media.add("(max-width: 1020px)", () => {
          const mobileTrigger = ScrollTrigger.create({
            trigger: heritageScene,
            start: "top 72%",
            end: "bottom 24%",
            scrub: 0.6,
            onUpdate: ({ progress }) => updateHeritageState(progress),
            onRefresh: ({ progress }) => updateHeritageState(progress),
          });

          gsap.to(".heritage-track__red", {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: heritageScene,
              start: "top 72%",
              end: "bottom 24%",
              scrub: 0.6,
            },
          });

          return () => {
            mobileTrigger.kill();
          };
        });
      }

      gsap.to(".track-map__line", {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".track",
          start: "top 70%",
          end: "bottom 58%",
          scrub: true,
        },
      });

      gsap.utils.toArray(".magnetic").forEach((button) => {
        const strength = 18;
        const onMove = (event) => {
          const rect = button.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength;
          const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
          gsap.to(button, { x, y, duration: 0.28, ease: "power3.out" });
        };
        const onLeave = () => gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" });
        button.addEventListener("mousemove", onMove);
        button.addEventListener("mouseleave", onLeave);
        magneticCleanups.push(() => {
          button.removeEventListener("mousemove", onMove);
          button.removeEventListener("mouseleave", onLeave);
        });
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      magneticCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} id="top" className="site-shell">
      <Header mobileNavOpen={mobileNavOpen} onToggle={() => setMobileNavOpen((open) => !open)} />
      <main>
        <Hero />
        <Heritage />
        <Benefits />
        <MembershipTiers />
        <Events />
        <Track />
        <Community />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Header({ mobileNavOpen, onToggle }) {
  return (
    <header className="site-header">
      <Brand />
      <nav className={`site-nav ${mobileNavOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item} href={navHref[item]}>
            {item}
          </a>
        ))}
      </nav>
      <button
        className="nav-toggle"
        type="button"
        onClick={onToggle}
        aria-label="Toggle navigation"
        aria-expanded={mobileNavOpen}
      >
        <Menu size={24} />
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img src="/assets/hero-circuit.png" alt="" />
      </div>
      <WebGLBackground />
      <div className="speed-lines" aria-hidden="true" />
      <div className="container hero__inner">
        <h1 id="hero-title" className="hero__title split-title">
          <span data-hero-line>
            Driving the <br className="hero__mobile-break" />
            Future of
          </span>
          <span data-hero-line>
            Australian <br className="hero__mobile-break" />
            Motorsport
          </span>
        </h1>
        <p className="hero__copy">
          ARDC Membership connects you to the heart of Australian motorsport. With a proud heritage and
          a strong future, we support our community at every level of the sport and deliver unforgettable
          member experiences at Sydney Motorsport Park and beyond.
        </p>
        <div className="hero__actions" aria-label="Primary actions">
          <Button href="#membership" variant="primary">
            Become a Member
          </Button>
          <Button href="#events" variant="ghost">
            Explore Events
          </Button>
        </div>
        <a className="hero__scroll" href="#heritage" aria-label="Scroll to heritage section">
          <span />
          <strong>Discover More</strong>
          <ChevronDown size={22} />
        </a>
      </div>
      <div className="hero__preview" aria-hidden="true">
        <span>Since 1952</span>
        <span>Membership</span>
        <span>Sydney Motorsport Park</span>
      </div>
    </section>
  );
}

function Heritage() {
  const { ref, value } = useCountUp(70);

  return (
    <section className="section heritage heritage-scroll-scene" id="heritage" aria-labelledby="heritage-title">
      <div className="heritage__pin">
        <aside className="heritage-progress" aria-hidden="true">
          <strong>02</strong>
          <span>/ 09</span>
          <i className="heritage-progress__track">
            <b />
          </i>
          <em>Scroll</em>
          <small />
        </aside>
        <div className="container heritage__grid">
          <div className="heritage__copy heritage-copy">
            <h2 id="heritage-title" className="display-heading">
              Since 1952<span className="heritage__dot">.</span>
            </h2>
            <h3 ref={ref} className="heritage__stat">
              {value}+ Years of Motorsport Heritage
            </h3>
            <p className="lead">Home of passionate drivers, riders, officials, and motorsport fans</p>
            <div className="rule" />
            <p>
              The Australian Racing Drivers' Club has been at the heart of Australian motorsport since
              1952. For more than seven decades, ARDC has helped shape unforgettable moments on track and
              created opportunities for generations of motorsport enthusiasts.
            </p>
            <p>
              From club-level competition to national events, ARDC is proud to call Sydney Motorsport Park
              home. It is where the story began, and where the next chapter keeps building.
            </p>
            <a className="heritage__link magnetic" href="#membership">
              <span>Our Story Continues</span>
              <ArrowRight aria-hidden="true" size={19} />
            </a>
          </div>
          <ol className="heritage-timeline" aria-label="Motorsport heritage timeline">
            <span className="heritage-timeline__cursor" aria-hidden="true" />
            {heritageTimeline.map(({ id, year, title }) => (
              <li key={id} data-heritage-step>
                <strong>{year}</strong>
                <span>{title}</span>
              </li>
            ))}
          </ol>
          <div className="heritage__visual">
            <div className="year-outline" aria-hidden="true">
              {heritageTimeline.map(({ id, year }) => (
                <span className="year-outline__item" data-heritage-year-item key={id}>
                  {year}
                </span>
              ))}
            </div>
            <div className="heritage-track" aria-hidden="true">
              <svg viewBox="0 0 840 620" preserveAspectRatio="none">
                <path
                  className="heritage-track__blur"
                  d="M34 414 C178 244 304 344 394 198 C470 78 602 128 806 62"
                />
                <path
                  className="heritage-track__white"
                  d="M42 470 C192 306 318 400 410 250 C498 112 612 194 824 118"
                />
                <path
                  className="heritage-track__red"
                  d="M90 548 C236 386 390 454 472 314 C548 184 634 244 824 184"
                />
              </svg>
            </div>
            <div className="heritage-frames" aria-label="ARDC heritage image timeline">
              {heritageTimeline.map(({ id, image, imageLabel, title }, index) => (
                <figure className="heritage-frame" key={id} data-heritage-card>
                  <img src={image} alt={`${title} archival motorsport scene`} loading={index === 0 ? "eager" : "lazy"} />
                  <figcaption>
                    <strong>{imageLabel}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const renderBenefitTitle = (title) => {
    const [first, ...rest] = title.split(" ");
    return rest.length ? (
      <>
        {first}
        <br />
        {rest.join(" ")}
      </>
    ) : (
      title
    );
  };

  return (
    <section className="section benefits" id="membership" aria-labelledby="benefits-title">
      <div className="container benefits__layout">
        <div className="section-copy benefits__intro reveal">
          <h2 id="benefits-title" className="display-heading">
            Member
            <br />
            Benefits
          </h2>
          <p className="lead">Privileges no other motorsport club in Australia can offer.</p>
          <TelemetryPanel />
        </div>
        <div className="benefit-orbit" aria-label="Membership benefits">
          <svg className="benefits__trackline" viewBox="0 0 920 700" aria-hidden="true">
            <path className="benefits__trackline-soft" d="M30 650 C175 520 140 374 346 338 C548 304 510 92 736 104 C890 112 940 244 824 344 C712 440 516 386 438 520 C376 626 248 636 30 650" />
            <path className="benefits__trackline-red" d="M46 638 C188 518 168 414 354 386 C548 356 548 164 720 160 C858 156 902 252 792 336 C684 418 506 382 430 512 C368 616 244 626 46 638" />
          </svg>
          {benefits.map(({ title, text, media }, index) => (
            <article className={`benefit-card benefit-card--${index + 1} reveal`} key={title} aria-label={text}>
              <div className="benefit-card__media" aria-hidden="true">
                <img src={media} alt="" loading="lazy" />
              </div>
              <div className="benefit-card__shade" />
              <h3>{renderBenefitTitle(title)}</h3>
              <span className="card-arrow" aria-hidden="true">
                <ArrowRight size={20} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TelemetryPanel() {
  return (
    <div className="telemetry-card" aria-label="Telemetry motif">
      <div className="telemetry-card__metrics">
        <span>Best lap</span>
        <strong>01:24.592</strong>
        <span>Sector 2</span>
        <strong>-0.247</strong>
      </div>
      <i aria-hidden="true" />
      <svg viewBox="0 0 210 116" aria-hidden="true">
        <path d="M22 80 C42 64 38 38 62 31 C94 20 112 36 122 52 C132 70 158 60 170 44 C180 31 196 40 194 58 C190 84 144 80 120 86 C92 94 62 102 36 96 C24 93 14 88 22 80Z" />
        <path className="telemetry-card__racing-line" d="M26 82 C50 70 58 44 80 40 C110 34 126 58 146 62 C166 66 176 50 190 58" />
        <circle cx="64" cy="31" r="4" />
        <circle cx="122" cy="52" r="4" />
        <circle cx="170" cy="44" r="4" />
        <circle cx="120" cy="86" r="4" />
      </svg>
    </div>
  );
}

function MembershipTiers() {
  const [mode, setMode] = useState("car");

  return (
    <section className="section tiers" aria-labelledby="tiers-title">
      <div className="container">
        <div className="tiers__top reveal">
          <h2 id="tiers-title" className="display-heading">
            Choose Your Membership
          </h2>
          <div className="segmented-control" aria-label="Membership type">
            <button className={mode === "car" ? "is-active" : ""} type="button" onClick={() => setMode("car")}>
              <Car size={25} />
              <span>Car Membership</span>
            </button>
            <button className={mode === "bike" ? "is-active" : ""} type="button" onClick={() => setMode("bike")}>
              <Bike size={25} />
              <span>Bike Membership</span>
            </button>
          </div>
        </div>
        <div className="tier-grid">
          {tiers.map(({ name, cta, Icon, points, featured, media }) => (
            <article
              className={`tier-card reveal ${featured ? "tier-card--featured" : ""}`}
              key={name}
              style={{ "--tier-media": `url(${media})` }}
            >
              <div className="tier-card__mark">
                <Icon size={40} aria-hidden="true" />
              </div>
              <h3>{name}</h3>
              <p>
                {mode === "car"
                  ? "A membership pathway for drivers and motorsport fans who want to get closer to the circuit."
                  : "A membership pathway for riders and fans who want ARDC access with two-wheel energy."}
              </p>
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Button variant={featured ? "primary" : "ghost"} href="#contact">
                {cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  const railRef = useRef(null);
  const [active, setActive] = useState(0);

  const move = (direction) => {
    const next = Math.max(0, Math.min(eventCards.length - 1, active + direction));
    setActive(next);
    railRef.current?.children[next]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section className="section events" id="events" aria-labelledby="events-title">
      <SectionRail index="05" />
      <div className="container events__grid">
        <div className="section-copy reveal">
          <h2 id="events-title" className="display-heading">
            Events &
            <br />
            Experiences
          </h2>
          <div className="rule" />
          <p className="lead">
            From track days to elite competition, ARDC creates unforgettable experiences that accelerate
            passion, performance and community.
          </p>
          <Button href="#events" variant="primary">
            Explore Events
          </Button>
          <div className="rail-controls" aria-label="Event rail controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous event">
              <ArrowLeft size={24} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next event">
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
        <div className="event-rail" ref={railRef} aria-label="Events and experiences list">
          {eventCards.map(({ title, description, media }, index) => (
            <article
              className={`event-card reveal ${index === active ? "is-active" : ""}`}
              key={title}
              style={{ "--event-index": index }}
            >
              <img src={media} alt="" loading="lazy" />
              <div className="event-card__body">
                <h3>{title}</h3>
                <p>{description}</p>
                <span>
                  <ArrowRight size={20} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Track() {
  return (
    <section className="section track" id="experiences" aria-labelledby="track-title">
      <div className="container track__grid">
        <div className="section-copy reveal">
          <h2 id="track-title" className="display-heading">
            Sydney
            <br />
            Motorsport Park
          </h2>
          <h3>The Track Experience</h3>
          <p className="lead">
            ARDC's Sydney offices sit on Turn 1, right where the action begins.
          </p>
          <p>
            This iconic circuit is home to member experiences, competition and community, on track and
            beyond.
          </p>
          <Button href="#events" variant="ghost">
            Explore the Track
          </Button>
        </div>
        <TrackMap />
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="section community" id="officials" aria-labelledby="community-title">
      <SectionRail index="07" />
      <div className="container community__grid">
        <div className="section-copy reveal">
          <h2 id="community-title" className="display-heading">
            Built by the Motorsport Community
          </h2>
          <p className="lead">
            Our members, race officials, drivers, riders and fans bring passion, skill and commitment to
            every event. Together, we keep motorsport alive, safe and unforgettable.
          </p>
          <Button href="#contact" variant="primary">
            Join the ARDC Community
          </Button>
        </div>
        <div className="community-collage reveal" data-parallax="-6">
          <figure className="community-frame community-frame--one">
            <img src="/assets/community-trackside.png" alt="ARDC motorsport community trackside" loading="lazy" />
          </figure>
          <figure className="community-frame community-frame--two">
            <img src="/assets/events-pitlane.png" alt="Race event atmosphere at the circuit" loading="lazy" />
          </figure>
          <figure className="community-frame community-frame--three">
            <img src="/assets/heritage-garage.png" alt="Motorsport heritage and preparation detail" loading="lazy" />
          </figure>
          <figure className="community-frame community-frame--four" aria-hidden="true">
            <img src="/assets/hero-circuit.png" alt="" loading="lazy" />
          </figure>
          <figure className="community-frame community-frame--five" aria-hidden="true">
            <img src="/assets/community-trackside.png" alt="" loading="lazy" />
          </figure>
          <figure className="community-frame community-frame--six" aria-hidden="true">
            <img src="/assets/events-pitlane.png" alt="" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section final-cta" id="contact" aria-labelledby="final-title">
      <div className="final-cta__media" aria-hidden="true">
        <img src="/assets/hero-circuit.png" alt="" loading="lazy" />
      </div>
      <div className="container final-cta__inner reveal">
        <h2 id="final-title" className="display-heading">
          Your Motorsport Journey Starts Here
        </h2>
        <p className="lead">
          Join ARDC and become part of Australia's most passionate motorsport community. From exclusive
          member benefits and unforgettable events to once-in-a-lifetime experiences at Sydney Motorsport
          Park, this is where your journey belongs.
        </p>
        <div className="hero__actions">
          <Button href="#membership" variant="primary">
            Join ARDC Today
          </Button>
          <Button href="#events" variant="ghost">
            View Upcoming Events
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Brand compact />
          <div className="footer__socials" aria-label="Social links">
            <a href="#top" aria-label="Facebook">
              <Facebook size={23} />
            </a>
            <a href="#top" aria-label="Instagram">
              <Instagram size={23} />
            </a>
            <a href="#top" aria-label="YouTube">
              <Youtube size={23} />
            </a>
            <a href="#top" aria-label="LinkedIn">
              <Linkedin size={23} />
            </a>
          </div>
        </div>
        <div className="footer__links">
          <h2>Quick Links</h2>
          {footerLinks.map((link) => (
            <a key={link} href={navHref[link] || "#top"}>
              {link}
              <ArrowRight size={17} />
            </a>
          ))}
        </div>
        <div className="footer__contact">
          <h2>ARDC Offices at Sydney Motorsport Park</h2>
          {contactItems.map(({ Icon, text }) => (
            <p key={text}>
              <Icon size={24} />
              <span>{text}</span>
            </p>
          ))}
        </div>
      </div>
      <div className="container footer__bottom">
        <span>&copy; 2026 ARDC | All rights reserved</span>
        <a href="#top">Membership FAQ and Ts&Cs</a>
        <a href="#top">SMSP Terms & Conditions</a>
        <a href="#top">Privacy Policy</a>
      </div>
    </footer>
  );
}

function SectionRail({ index }) {
  return (
    <aside className="section-rail" aria-hidden="true">
      <strong>{index}</strong>
      <span>/ 09</span>
      <i />
    </aside>
  );
}
