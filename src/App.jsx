import React from 'react';
import Snowfall from 'react-snowfall';
import './styles/App.css';
import Hero from './components/Hero';
import ServicesStrip from './components/ServicesStrip';
import Mandate from './components/Mandate';
import Team from './components/Team';
import OJT from './components/OJT';

function App() {
  return (
    <>
      {/* Main snowfall layer */}
      <Snowfall 
        color="#fff"
        snowflakeCount={150}
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 9999,
          pointerEvents: 'none'
        }}
      />
      {/* Secondary slower snowfall layer */}
      <Snowfall 
        color="#e3f2fd"
        snowflakeCount={80}
        speed={[0.5, 1.5]}
        wind={[-0.5, 1.0]}
        radius={[0.5, 2.0]}
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 9998,
          pointerEvents: 'none'
        }}
      />
      <Hero />
      <ServicesStrip />
      <div className="main-wrap">
        <Mandate />
        <Team />
        <OJT />
      </div>
    </>
  );
}

export default App;
