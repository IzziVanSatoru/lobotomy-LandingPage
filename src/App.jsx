import { useEffect } from 'preact/hooks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './components/Hero';
import CompanyProfile from './components/CompanyProfile';
import CompanyHistory from './components/CompanyHistory';
import EmployeeList from './components/EmployeeList';
import JobVacancy from './components/JobVacancy';
import AbnormalityTier from './components/AbnormalityTier';

const App = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-white scroll-smooth">
      <Navbar />
      <main className="flex-grow">
        <section id="hero" className="pt-24">
          <Hero />
        </section>
        <section id="company-profile" className="pt-24">
          <CompanyProfile />
        </section>
        <section id="company-history" className="pt-24">
          <CompanyHistory />
        </section>
        <section id="employee-list" className="pt-24">
          <EmployeeList />
        </section>
        <section id="job-vacancy" className="pt-24">
          <JobVacancy />
        </section>
        <section id="abnormalities" className="pt-24">
          <AbnormalityTier />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
