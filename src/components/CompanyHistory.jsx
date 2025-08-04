// src/components/CompanyHistory.jsx
import { useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';

const CompanyHistory = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 40,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });
  }, []);

  return (
    <section
      id="history"
      ref={sectionRef}
      className="px-6 py-20 bg-[#0f0f11] text-white flex justify-center"
    >
      <div className="max-w-4xl w-full space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#e63946] tracking-wide text-center">
          Our Origins & Vision
        </h2>

        <p className="text-gray-300 text-base leading-relaxed text-center">
          Founded with the ambition to reshape the future of sustainable energy, Lobotomy Corporation was born from the belief
          that fear itself could be the strongest power source. By harvesting energy from beings known as Abnormalities,
          we've created an entirely new industry — one powered by danger, insight, and unwavering discipline.
        </p>

        <div className="text-sm text-gray-400 italic text-center">
          “We exist to control the uncontrollable, and harness what others fear.”
        </div>

        <div className="mt-10 space-y-4">
          <h3 className="text-xl text-[#e63946] font-semibold border-b border-[#333] pb-2">
            Company Timeline
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li>
              <span className="text-[#e63946] font-bold">2029:</span> Lobotomy Corporation is founded by a collective of ex-governmental scientists and psychological warfare experts.
            </li>
            <li>
              <span className="text-[#e63946] font-bold">2030:</span> First containment facility successfully extracts energy from a low-risk Abnormality.
            </li>
            <li>
              <span className="text-[#e63946] font-bold">2032:</span> AI Angela goes online and begins managing internal operations.
            </li>
            <li>
              <span className="text-[#e63946] font-bold">2034:</span> Company expands internationally; new branches open in undisclosed regions.
            </li>
            <li>
              <span className="text-[#e63946] font-bold">2035:</span> Emotional Engineering Division established to study psychological impact of containment.
            </li>
            <li>
              <span className="text-[#e63946] font-bold">2037:</span> Lobotomy Corp becomes top energy provider in high-risk zones.
            </li>
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="text-xl text-[#e63946] font-semibold border-b border-[#333] pb-2">
            Vision & Mission
          </h3>
          <p className="text-gray-300 mt-3">
            Our vision is to lead humanity into an age where fear is no longer a threat — but a tool. We aim to develop
            technologies that extract hope and strength from the darkest corners of existence.
          </p>
          <p className="text-gray-300 mt-3">
            Our mission is to protect society from the unknown, harness energy from the uncontrollable, and guide employees to
            evolve through discipline, understanding, and duty.
          </p>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-200 font-medium">
            Join our mission. Become part of something that transcends the ordinary.
          </p>
          <p className="text-[#e63946] font-bold mt-2">
            Apply now. Face the fear, build the future.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;
