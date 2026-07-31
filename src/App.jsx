import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import AwardsPublications from './components/AwardsPublications';
import Education from './components/Education';

function App() {
  return (
    <>
      <Navbar />
      <div className="ambient-orb orb-1"></div>
      <div className="ambient-orb orb-2"></div>
      <Hero />
      <Experience />
      <Skills />
      <AwardsPublications />
      <Education />
    </>
  );
}

export default App;
