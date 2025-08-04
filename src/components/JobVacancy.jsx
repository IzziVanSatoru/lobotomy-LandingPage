import { useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';

const jobs = [
  "Energy Extraction Operator",
  "Abnormality Containment Specialist",
  "AI Ethics Consultant",
  "Facility Maintenance Engineer",
  "Psychoanalysis Officer",
  "Crisis Response Manager",
  "Dimensional Research Analyst",
  "Neural Interface Developer",
  "Security Drone Technician",
  "HR Cognitive Risk Supervisor",
];

const JobVacancy = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: 'power2.out',
    });
  }, []);

  const handleApply = (position) => {
    alert(`Please wait a moment...`);
  };

  return (
    <section
      id="job-vacancy"
      ref={sectionRef}
      className="py-20 px-6 bg-[#161616] text-white"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-[#e63946] mb-8 text-center tracking-wide">
          Available Job Vacancies
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="border border-[#e63946]/30 bg-[#1a1a1a] rounded-xl p-5 shadow-md hover:shadow-[#e63946]/30 transition-all"
            >
              <h3 className="text-lg font-semibold mb-2 text-[#e63946]">
                {job}
              </h3>
              <p className="text-sm text-gray-300 mb-4">
                Join our mission to manage the unknown and reshape the future of energy.
              </p>
              <button
                onClick={() => handleApply(job)}
                className="px-4 py-2 bg-[#e63946] hover:bg-[#ff4e5a] text-white rounded-md text-sm transition-all"
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobVacancy;
