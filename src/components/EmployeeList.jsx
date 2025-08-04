import { useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';

const employees = [
  { name: 'Angela', role: 'AI Manager', task: 'Oversees facility operations and provides mission-critical support.' },
  { name: 'Hod', role: 'Welfare Team Leader', task: 'Monitors employee mental health and schedules counseling.' },
  { name: 'Malkuth', role: 'Control Team Leader', task: 'Handles daily work schedules and monitors abnormalities.' },
  { name: 'Yesod', role: 'Information Team Leader', task: 'Manages data archives and suppresses info leaks.' },
  { name: 'Netzach', role: 'Safety Team Leader', task: 'Ensures safety protocols and hazard containment.' },
  { name: 'Tiphereth', role: 'Training Team Leader', task: 'Conducts employee onboarding and skill development.' },
  { name: 'Gebura', role: 'Disciplinary Team Leader', task: 'Executes abnormality suppression and control.' },
  { name: 'Chesed', role: 'Central Command Leader', task: 'Coordinates inter-departmental communication.' },
  { name: 'Binah', role: 'Extraction Team Leader', task: 'Supervises PE-box extraction and research.' },
  { name: 'Carmen', role: 'Founder (Deceased)', task: 'Pioneered the research that birthed the Seed of Light.' },
  { name: 'Daniel', role: 'Executive Director', task: 'Manages company’s strategic direction.' },
  { name: 'Lisa', role: 'PR Officer', task: 'Handles public image and ethical inquiries.' },
  { name: 'Tom', role: 'IT Engineer', task: 'Maintains infrastructure and L-Corp intranet security.' },
  { name: 'Grace', role: 'HR Specialist', task: 'Manages recruitment, conflict resolution, and benefits.' },
  { name: 'Samuel', role: 'Abnormality Analyst', task: 'Writes observation reports and behavior data logs.' },
  { name: 'Irene', role: 'Facility Architect', task: 'Designs containment rooms and employee zones.' },
  { name: 'Yuri', role: 'Containment Engineer', task: 'Implements upgrades to abnormality containment units.' },
  { name: 'Akira', role: 'AI Developer', task: 'Codes modules for artificial agents like Angela.' },
  { name: 'Valerie', role: 'Logistics Officer', task: 'Ensures steady supply of EGO equipment and gear.' },
  { name: 'Leo', role: 'Security Officer', task: 'Monitors entry points and emergency responses.' },
  { name: 'Mina', role: 'Medical Officer', task: 'Handles emergency treatments and physical exams.' },
  { name: 'Dex', role: 'Fireteam Captain', task: 'Leads suppression squad during breaches.' },
  { name: 'Alex', role: 'EGO Researcher', task: 'Analyzes EGO properties and compatibility.' },
  { name: 'Chloe', role: 'Work Scheduler', task: 'Assigns agents to abnormalities based on risk.' },
  { name: 'Ethan', role: 'Energy Analyst', task: 'Tracks energy output and system status.' },
  { name: 'Hana', role: 'Lobotomy Technician', task: 'Operates surgery tools on high-risk assets.' },
  { name: 'Rick', role: 'Finance Manager', task: 'Handles funding, budgets, and procurement.' },
  { name: 'Tina', role: 'Crisis Negotiator', task: 'Manages communication during cross-departmental threats.' },
  { name: 'Lucien', role: 'Memory Wipe Operator', task: 'Executes brain wipes after trauma events.' },
  { name: 'Sophie', role: 'Behavior Analyst', task: 'Predicts anomalies based on employee habits.' },
];

const EmployeeList = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.from(cardsRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.1,
      ease: 'power2.out',
    });
  }, []);

  return (
    <section id="employee" className="py-16 px-4 bg-[#151518]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#f72585] mb-10">
          Meet Our Employees
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {employees.map((emp, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="bg-[#1e1e22] p-5 rounded-xl shadow-md border border-[#2c2c34] hover:scale-[1.03] transition-transform duration-200"
            >
              <h3 className="text-xl font-semibold text-[#e63946]">{emp.name}</h3>
              <p className="text-sm text-[#ffb3c1] mb-1">{emp.role}</p>
              <p className="text-sm text-gray-300">{emp.task}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmployeeList;
