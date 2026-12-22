import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import anime from "animejs";
import "lenis/dist/lenis.css";
gsap.registerPlugin(ScrollTrigger);
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useFx(tab) {
  useEffect(() => {
    if (still()) return;
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const click = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) {
        e.preventDefault();
        lenis.scrollTo(a.getAttribute("href"));
      }
    };
    document.addEventListener("click", click);

    const heroLetters = "h1 .split-word .ch";
    anime.set(heroLetters, { opacity: 0, translateY: "120%", rotateX: -65 });
    anime.set(".who, header p, header .row", { opacity: 0, translateY: 20 });
    anime.set(".hero-portrait", { opacity: 0 });
    anime({
      targets: heroLetters,
      translateY: ["120%", 0],
      rotateX: [-65, 0],
      opacity: [0, 1],
      duration: 560,
      delay: anime.stagger(5),
      easing: "easeOutExpo",
    });
    anime({
      targets: ".who, header p, header .row",
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 550,
      delay: anime.stagger(25),
      easing: "easeOutExpo",
    });
    anime({
      targets: ".hero-portrait",
      opacity: [0, 1],
      duration: 700,
      easing: "easeOutExpo",
    });

    const ctx = gsap.context(() => {
      gsap.utils
        .toArray(
          "section h2, section .grid>div, .project-card, .toolkit-row, .activity-row",
        )
        .forEach((el) =>
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }),
        );
      gsap.to(".hero-copy", {
        y: -68,
        opacity: 0.38,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "60% 40%",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-portrait", {
        y: 52,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      gsap.utils
        .toArray(".project-card-architecture")
        .forEach((el, i) =>
          gsap.fromTo(
            el,
            { y: i % 2 ? 12 : -12 },
            {
              y: i % 2 ? -12 : 12,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest(".project-card"),
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          ),
        );
      ScrollTrigger.create({
        trigger: ".footer-signal",
        start: "top 88%",
        once: true,
        onEnter: () => {
          anime({
            targets: ".footer-drawable",
            strokeDashoffset: [anime.setDashoffset, 0],
            duration: 1800,
            delay: anime.stagger(180),
            easing: "easeInOutSine",
          });
        },
      });
      const signaturePaths = gsap.utils.toArray(".signature-drawable");
      signaturePaths.forEach((path) =>
        gsap.set(path, { strokeDashoffset: anime.setDashoffset(path) }),
      );
      gsap.to(signaturePaths, {
        strokeDashoffset: 0,
        ease: "none",
        stagger: 0.035,
        scrollTrigger: {
          trigger: ".signature-link",
          start: "top 110%",
          end: "max",
          scrub: true,
        },
      });
      gsap.utils.toArray("[data-count]").forEach((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 95%",
          once: true,
          onEnter: () => {
            const o = { v: 0 };
            anime({
              targets: o,
              v: +el.dataset.count,
              round: 1,
              duration: 1800,
              easing: "easeOutExpo",
              update: () =>
                (el.textContent = o.v.toLocaleString("en-US") + "+"),
            });
          },
        }),
      );
    });

    const move = (e) => {
      const b = e.currentTarget,
        r = b.getBoundingClientRect();
      gsap.to(b, {
        x: (e.clientX - r.left - r.width / 2) * 0.25,
        y: (e.clientY - r.top - r.height / 2) * 0.35,
        duration: 0.3,
      });
    };
    const out = (e) =>
      gsap.to(e.currentTarget, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1,.4)",
      });
    const mags = matchMedia("(pointer: fine)").matches
      ? [...document.querySelectorAll("header .btn,.end .btn")]
      : [];
    mags.forEach((b) => {
      b.addEventListener("mousemove", move);
      b.addEventListener("mouseleave", out);
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.removeEventListener("click", click);
      anime.remove(".footer-drawable, .signature-drawable");
      mags.forEach((b) => {
        b.removeEventListener("mousemove", move);
        b.removeEventListener("mouseleave", out);
      });
    };
  }, []);
  useEffect(() => {
    if (still()) return;
    anime({
      targets: "article ul li, article .project-tech-icons .skill-icon",
      opacity: [0, 1],
      translateX: [16, 0],
      delay: anime.stagger(45),
      easing: "easeOutCubic",
      duration: 450,
    });
    ScrollTrigger.refresh();
  }, [tab]);
}
