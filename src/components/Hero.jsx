// src/components/Hero.jsx
import { useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';

const Hero = () => {
  const titleRef = useRef(null);
  const glitchRef = useRef(null);
  const logoRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {
    // GSAP fade-in
    gsap.from(titleRef.current, {
      y: -50,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
    });
  }, []);

  const handleGlitchClick = () => {
    const targets = [glitchRef.current, logoRef.current, paragraphRef.current];
    const glitchTimeline = gsap.timeline();

    glitchTimeline
      .to(targets, {
        x: 2,
        skewX: 10,
        duration: 0.05,
        ease: 'none',
      })
      .to(targets, {
        x: -2,
        skewX: -10,
        duration: 0.05,
        ease: 'none',
      })
      .to(targets, {
        x: 0,
        skewX: 0,
        duration: 0.05,
        ease: 'none',
      });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center text-center px-6 py-16"
    >
      <div className="max-w-3xl space-y-6">
        <h1
          ref={(el) => {
            titleRef.current = el;
            glitchRef.current = el;
          }}
          className="text-4xl md:text-5xl font-bold text-[#e63946] tracking-wide select-none cursor-pointer"
          onClick={handleGlitchClick}
        >
          Welcome to Lobotomy Corporation
        </h1>

        <div ref={paragraphRef}>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Lobotomy Corporation is a cutting-edge energy company harnessing extraordinary phenomena known as "Abnormalities."
            Inspired by SCP Foundation and classic monster management simulations, our mission is to revolutionize the energy
            industry through innovation, sacrifice, and controlled containment.
          </p>
          <p className="text-gray-400 text-xs mt-4 italic">
            “Face the fear, build the future.”
          </p>
        </div>

        <img
          ref={logoRef}
          src="https://upload.wikimedia.org/wikipedia/en/7/74/Lobotomy_Corporation.jpg"
          alt="Lobotomy Corporation Logo"
          className="mx-auto w-40 md:w-56 cursor-pointer"
          onClick={handleGlitchClick}
        />
      </div>
    </section>
  );
};

export default Hero;
