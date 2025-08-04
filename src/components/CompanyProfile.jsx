// src/components/CompanyProfile.jsx
import { useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';

const CompanyProfile = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 30,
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
      id="profile"
      ref={sectionRef}
      className="min-h-screen px-6 py-20 bg-[#0f0f11] text-white flex items-center justify-center"
    >
      <div className="max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#e63946] mb-6 tracking-wide">
          Who We Are
        </h2>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
          Lobotomy Corporation is an experimental energy company focused on managing and extracting energy from entities known
          as <span className="text-[#e63946] font-semibold">Abnormalities</span>. These supernatural beings defy conventional
          science, and yet they serve as powerful sources of energy.
        </p>
        <p className="text-gray-400 text-sm md:text-base mt-6 leading-relaxed">
          Our departments cover a wide range of operational and technological expertise, including:
        </p>
        <ul className="text-gray-300 mt-4 text-left list-disc list-inside space-y-2">
          <li>Abnormality Containment & Risk Management</li>
          <li>Energy Extraction & Conversion Engineering</li>
          <li>Information Technology & Real-time Monitoring Systems</li>
          <li>Artificial Intelligence & Emotional Core Research (AI: Angela)</li>
          <li>Employee Training, Mental Stability & Trauma Management</li>
          <li>Quantum Analytics & Unreality Data Evaluation</li>
        </ul>
        <p className="text-gray-400 text-sm mt-6 italic">
          Our goal is not just survival — but evolution through fear, control, and understanding.
        </p>
      </div>
    </section>
  );
};

export default CompanyProfile;
