"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeDollarSign,
  Boxes,
  BriefcaseBusiness,
  Building2,
  Code2,
  Cpu,
  Gift,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Mail,
  MessageCircle,
  Mic2,
  Network,
  Sparkles,
  Trophy,
  UsersRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import EcosystemNetwork from "@/components/home/EcosystemNetwork";
import PartnershipEnquiryForm from "@/components/home/PartnershipEnquiryForm";

const PANELS = [
  { id: "home", label: "Home", num: "01" },
  { id: "partner", label: "Partner", num: "02" },
  { id: "communities", label: "Communities", num: "03" },
  { id: "about", label: "About", num: "04" },
  { id: "team", label: "Team", num: "05" },
];

const SUPPORT_CATEGORIES = [
  {
    number: "01",
    title: "Monetary Sponsorship",
    icon: BadgeDollarSign,
    items: "Cash support · event & prize pool funding · track sponsorship · operations",
  },
  {
    number: "02",
    title: "Goodies & Merchandise",
    icon: Gift,
    items: "T-shirts · hoodies · swag kits · stickers · gift hampers",
  },
  {
    number: "03",
    title: "Technology Credits & Tools",
    icon: Code2,
    items: "Cloud · hosting · API credits · developer tools · SaaS",
  },
  {
    number: "04",
    title: "Prizes & Rewards",
    icon: Trophy,
    items: "Cash · gadgets · gift cards · subscriptions · exclusive rewards",
  },
  {
    number: "05",
    title: "Infrastructure & Event Support",
    icon: Boxes,
    items: "Venue · food · internet · event equipment · logistics",
  },
  {
    number: "06",
    title: "Knowledge & Industry Support",
    icon: Mic2,
    items: "Speakers · mentors · judges · technical workshops · career sessions",
  },
];

const COMPANY_BENEFITS = [
  {
    title: "Meet emerging builders",
    icon: UsersRound,
  },
  {
    title: "Introduce useful tools",
    icon: Wrench,
  },
  {
    title: "Support student-led innovation",
    icon: Lightbulb,
  },
  {
    title: "Build community connections",
    icon: Network,
  },
];

const COMMUNITY_TYPES = [
  {
    number: "01",
    title: "Communities",
    icon: Code2,
    description: "Share skills, projects and opportunities.",
  },
  {
    number: "02",
    title: "Hackathon Communities",
    icon: Trophy,
    description: "Build events and find support.",
  },
  {
    number: "03",
    title: "College Technical Societies",
    icon: GraduationCap,
    description: "Connect student initiatives.",
  },
  {
    number: "04",
    title: "Open Source Communities",
    icon: Cpu,
    description: "Connect maintainers and contributors.",
  },
  {
    number: "05",
    title: "Builder & Innovation Communities",
    icon: Sparkles,
    description: "Turn ideas into action.",
  },
];

const COMMUNITY_ACTIONS = [
  "Collaborate on events",
  "Discover support opportunities",
  "Connect with other communities",
  "Share opportunities",
  "Organise joint initiatives",
  "Build industry connections",
];

const PRINCIPLES = [
  {
    number: "01",
    title: "Connect",
    description: "Bring organisers, companies and communities into conversation.",
    icon: Handshake,
  },
  {
    number: "02",
    title: "Enable",
    description: "Help organisers explore sponsorship and event support.",
    icon: ArrowRight,
  },
  {
    number: "03",
    title: "Collaborate",
    description: "Create shared value for communities and industry partners.",
    icon: HeartHandshake,
  },
  {
    number: "04",
    title: "Grow",
    description: "Strengthen ties between emerging builders and the ecosystem.",
    icon: Network,
  },
];

const SOCIAL_LINKS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: BriefcaseBusiness },
  { label: "GitHub", href: siteConfig.socials.github, icon: Code2 },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: Sparkles },
  { label: "X", href: siteConfig.socials.twitter, icon: Network },
];

export default function SponsorshipExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;

  const publishActivePanel = useCallback((index: number) => {
    const panel = PANELS[index];
    if (!panel) return;
    setActiveIndex(index);
    window.history.replaceState(null, "", `#${panel.id}`);
    window.dispatchEvent(
      new CustomEvent("forkcircle-panel-change", {
        detail: { index, id: panel.id },
      })
    );
  }, []);

  const navigateToPanel = useCallback(
    (index: number, smooth = true) => {
      const boundedIndex = Math.max(0, Math.min(PANELS.length - 1, index));
      const panel = PANELS[boundedIndex];
      const track = trackRef.current;
      const behavior: ScrollBehavior =
        smooth &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "auto";

      if (track && window.innerWidth >= 1024) {
        // Use the actual panel position instead of index * viewport width.
        // This stays aligned when borders, zoom, or responsive sizing change.
        const target = track.querySelector<HTMLElement>(`#${panel.id}`);
        if (target) track.scrollTo({ left: target.offsetLeft, behavior });
      } else {
        document.getElementById(panel.id)?.scrollIntoView({ behavior });
      }

      publishActivePanel(boundedIndex);
    },
    [publishActivePanel]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let locked = false;
    let wheelAmount = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;
    let unlockTimer: ReturnType<typeof setTimeout> | null = null;

    const handleWheel = (event: WheelEvent) => {
      if (
        window.innerWidth < 1024 ||
        event.ctrlKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        Math.abs(event.deltaY) < 1
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [contenteditable='true']"))
      ) {
        return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const hoveredPanel =
        target instanceof HTMLElement
          ? target.closest<HTMLElement>(".fx-panel-scroll")
          : null;
      const activePanel = track.querySelector<HTMLElement>(
        `#${PANELS[activeIndexRef.current]?.id}`
      );
      const panel = hoveredPanel ?? activePanel;
      if (!panel) return;

      // Let the panel consume vertical movement until it reaches the relevant edge.
      const maxScrollTop = Math.max(0, panel.scrollHeight - panel.clientHeight);
      const atTop = panel.scrollTop <= 1;
      const atBottom = panel.scrollTop >= maxScrollTop - 1;
      const canScrollInside =
        maxScrollTop > 1 && (direction < 0 ? !atTop : !atBottom);

      if (canScrollInside) {
        wheelAmount = 0;
        if (resetTimer) clearTimeout(resetTimer);
        return;
      }

      const nextIndex = activeIndexRef.current + direction;
      if (nextIndex < 0 || nextIndex >= PANELS.length) return;

      event.preventDefault();
      if (locked) return;
      wheelAmount += event.deltaY;

      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        wheelAmount = 0;
      }, 180);

      if (Math.abs(wheelAmount) >= 55) {
        locked = true;
        wheelAmount = 0;
        navigateToPanel(nextIndex);
        unlockTimer = setTimeout(() => {
          locked = false;
        }, 720);
      }
    };

    track.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", handleWheel);
      if (resetTimer) clearTimeout(resetTimer);
      if (unlockTimer) clearTimeout(unlockTimer);
    };
  }, [navigateToPanel]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.matches("input, textarea, select, [contenteditable='true']"))
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateToPanel(activeIndexRef.current + 1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateToPanel(activeIndexRef.current - 1);
        return;
      }

      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(event.key)) {
        const panel = trackRef.current?.querySelector<HTMLElement>(
          `#${PANELS[activeIndexRef.current]?.id}`
        );
        if (!panel) return;
        const maxScrollTop = Math.max(0, panel.scrollHeight - panel.clientHeight);
        const atTop = panel.scrollTop <= 1;
        const atBottom = panel.scrollTop >= maxScrollTop - 1;
        const movingDown = event.key === "ArrowDown" || event.key === "PageDown";
        const atEdge = movingDown ? atBottom : atTop;

        // Native keyboard scrolling stays inside tall panels; only the edge
        // hands navigation over to the horizontal section track.
        if (atEdge && maxScrollTop > 1) {
          event.preventDefault();
          navigateToPanel(activeIndexRef.current + (movingDown ? 1 : -1));
        } else if (maxScrollTop <= 1) {
          event.preventDefault();
          navigateToPanel(activeIndexRef.current + (movingDown ? 1 : -1));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateToPanel]);

  useEffect(() => {
    const handleExternalNavigation = (
      event: CustomEvent<{ index?: number; id?: string }>
    ) => {
      const index =
        typeof event.detail?.index === "number"
          ? event.detail.index
          : PANELS.findIndex((panel) => panel.id === event.detail?.id);
      if (index >= 0 && index < PANELS.length) navigateToPanel(index);
    };

    const handleHashChange = () => {
      const index = PANELS.findIndex(
        (panel) => panel.id === window.location.hash.slice(1)
      );
      if (index >= 0 && index !== activeIndexRef.current) {
        navigateToPanel(index, false);
      }
    };

    window.addEventListener(
      "forkcircle-nav",
      handleExternalNavigation as EventListener
    );
    window.addEventListener("hashchange", handleHashChange);

    const initialHashIndex = PANELS.findIndex(
      (panel) => panel.id === window.location.hash.slice(1)
    );
    if (initialHashIndex >= 0) navigateToPanel(initialHashIndex, false);

    return () => {
      window.removeEventListener(
        "forkcircle-nav",
        handleExternalNavigation as EventListener
      );
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [navigateToPanel]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActivePanel = () => {
      if (window.innerWidth < 1024) return;
      const panels = Array.from(track.querySelectorAll<HTMLElement>(".fx-panel"));
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;
      panels.forEach((panel, index) => {
        const distance = Math.abs(panel.offsetLeft - track.scrollLeft);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      if (nearestIndex !== activeIndexRef.current) publishActivePanel(nearestIndex);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        const panel = track.querySelector<HTMLElement>(
          `#${PANELS[activeIndexRef.current]?.id}`
        );
        if (panel) track.scrollTo({ left: panel.offsetLeft, behavior: "auto" });
      }
    };

    track.addEventListener("scroll", updateActivePanel, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      track.removeEventListener("scroll", updateActivePanel);
      window.removeEventListener("resize", handleResize);
    };
  }, [publishActivePanel]);

  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const observers: IntersectionObserver[] = [];

    PANELS.forEach((panel, index) => {
      const section = document.getElementById(panel.id);
      if (!section) return;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            publishActivePanel(index);
          }
        },
        { threshold: 0.4 }
      );
      observer.observe(section);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [publishActivePanel]);

  return (
    <div
      className="fx-experience"
      data-active-panel={PANELS[activeIndex].id}
    >
      <div className="fx-experience__track" ref={trackRef}>
        <section
          className="fx-panel fx-panel--home fx-panel-scroll"
          id="home"
          aria-labelledby="home-heading"
        >
          <div className="fx-panel__inner fx-home">
            <div className="fx-home__copy">
              <span className="fx-eyebrow">
                HACKATHON SPONSORSHIP · PARTNERSHIPS · COMMUNITIES
              </span>
              <h1 id="home-heading">Fork Circle</h1>
              <p className="fx-home__tagline">{siteConfig.tagline}</p>
              <p className="fx-home__description">
                Powering hackathons through sponsorships, industry partnerships
                and community collaborations.
              </p>
              <p className="fx-home__supporting">
                Monetary support. Goodies. Technology credits. Prizes. Industry connections.
              </p>
              <div className="fx-home__actions">
                <button
                  type="button"
                  className="fx-button fx-button--primary"
                  onClick={() => navigateToPanel(1)}
                >
                  Collaborate with Fork Circle <ArrowUpRight aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="fx-button fx-button--secondary"
                  onClick={() => navigateToPanel(3)}
                >
                  Explore Fork Circle <ArrowRight aria-hidden="true" />
                </button>
              </div>
              
            </div>
            <div className="fx-home__visual">
              <EcosystemNetwork variant="home" />
            </div>
          </div>
          <button
            type="button"
            className="fx-panel__next"
            onClick={() => navigateToPanel(1)}
            aria-label="Go to Partner with Fork Circle"
          >
            <span>01 / 05</span>
            <ArrowDown aria-hidden="true" />
          </button>
        </section>

        <section
          className="fx-panel fx-panel--partner fx-panel-scroll"
          id="partner"
          aria-labelledby="partner-heading"
        >
          <div className="fx-panel__inner fx-partner">
            <header className="fx-section-heading">
              <div>
                <span className="fx-eyebrow">02 / PARTNER WITH Fork Circle</span>
                <h2 id="partner-heading">LET&apos;S MAKE YOUR NEXT EVENT HAPPEN.</h2>
              </div>
              <p>
                Sponsorship and collaboration support for hackathons, companies and communities.
              </p>
            </header>

            <div className="fx-partner__layout">
              <div className="fx-partner__opportunities">
                <div className="fx-subheading">
                  <span className="fx-eyebrow">SUPPORT WE CAN EXPLORE</span>
                  <p>Every opportunity depends on the right partner and fit.</p>
                </div>
                <div className="fx-support-grid">
                  {SUPPORT_CATEGORIES.map((category) => {
                    const Icon = category.icon;
                    return (
                      <article className="fx-support-card" key={category.number}>
                        <div className="fx-support-card__top">
                          <span>{category.number}</span>
                          <Icon aria-hidden="true" />
                        </div>
                        <h3>{category.title}</h3>
                        <p>{category.items}</p>
                      </article>
                    );
                  })}
                </div>

              </div>

              <div className="fx-partner__form">
                <PartnershipEnquiryForm />
              </div>
            </div>
          </div>
        </section>

        <section
          className="fx-panel fx-panel--communities fx-panel-scroll"
          id="communities"
          aria-labelledby="communities-heading"
        >
          <div className="fx-panel__inner fx-communities">
            <header className="fx-section-heading">
              <div>
                <span className="fx-eyebrow">03 / COMMUNITIES</span>
                <h2 id="communities-heading">
                  COMMUNITIES BUILD THE ECOSYSTEM.
                </h2>
              </div>
              <p>
                We connect student builders, hackathon teams and campus communities.
              </p>
            </header>
            <div className="fx-communities__layout">
              <div className="fx-communities__network">
                <EcosystemNetwork variant="communities" />
              </div>
              <div className="fx-communities__details">
                <div className="fx-community-types">
                  {COMMUNITY_TYPES.map((community) => {
                    const Icon = community.icon;
                    return (
                      <article
                        key={community.number}
                        className="fx-community-type"
                      >
                        <span className="fx-community-type__number">
                          {community.number}
                        </span>
                        <Icon aria-hidden="true" />
                        <div>
                          <h3>{community.title}</h3>
                          <p>{community.description}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
                <div className="fx-community-actions">
                  <span className="fx-eyebrow">WHAT COMMUNITIES CAN DO</span>
                  <ul>
                    {COMMUNITY_ACTIONS.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="fx-panel fx-panel--about fx-panel-scroll"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="fx-panel__inner fx-about">
            <header className="fx-section-heading fx-section-heading--about">
              <div>
                <span className="fx-eyebrow">04 / ABOUT Fork Circle</span>
                <h2 id="about-heading">
                  MORE THAN CONNECTIONS. <span>WE BUILD COLLABORATIONS.</span>
                </h2>
              </div>
              <p>
                Fork Circle bridges hackathon organisers, student communities and
                the technology industry — helping the right people find a
                reason to work together.
              </p>
            </header>

            <div className="fx-principles">
              {PRINCIPLES.map((principle) => {
                const Icon = principle.icon;
                return (
                  <article className="fx-principle" key={principle.number}>
                    <div className="fx-principle__meta">
                      <span>{principle.number}</span>
                      <Icon aria-hidden="true" />
                    </div>
                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="fx-about__statement">
              <span>THE IDEA IS SIMPLE</span>
              <p>
                Make it easier for good communities and useful opportunities to
                find each other.
              </p>
              <button
                type="button"
                className="fx-button fx-button--secondary"
                onClick={() => navigateToPanel(1)}
              >
                Start a conversation <ArrowUpRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section
          className="fx-panel fx-panel--team fx-panel-scroll"
          id="team"
          aria-labelledby="team-heading"
        >
          <div className="fx-panel__inner fx-team">
            <div className="fx-team__intro">
              <span className="fx-eyebrow">05 / TEAM & LINKS</span>
              <h2 id="team-heading">THE PEOPLE BEHIND Fork Circle.</h2>
              <p>
                We&apos;re building connections across the hackathon and
                technology ecosystem. Team profiles will be shared here once
                confirmed.
              </p>
              <a
                className="fx-button fx-button--primary"
                href={`mailto:${siteConfig.contact.officialEmail}`}
              >
                Get in touch <Mail aria-hidden="true" />
              </a>
            </div>

            <div className="fx-team__directory">
              <div className="fx-team__contact">
                <span className="fx-eyebrow">CONTACT</span>
                <a href={`mailto:${siteConfig.contact.partnershipsEmail}`}>
                  <Mail aria-hidden="true" />
                  <span>{siteConfig.contact.partnershipsEmail}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" />
                  <span>WhatsApp community</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>

              <div className="fx-team__socials">
                <span className="fx-eyebrow">FOLLOW Fork Circle</span>
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => {
                  return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Fork Circle on ${label}`}
                    >
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="fx-team__closing">
              <Building2 aria-hidden="true" />
              <span>BUILD. CONNECT. COLLABORATE.</span>
              <span>Fork Circle / COMMUNITY & PARTNERSHIPS</span>
            </div>
          </div>
        </section>
      </div>

      <div className="fx-experience__progress" aria-hidden="true">
        <span
          style={{
            width: `${((activeIndex + 1) / PANELS.length) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
