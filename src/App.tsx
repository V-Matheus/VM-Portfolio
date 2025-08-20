import './App.css';
import Particles from './components/Particles';
import Hero from './templates/Hero';

function App() {
  return (
    <>
      <div
        style={{
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          position: 'fixed',
        }}
      >
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={600}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <Hero />
    </>
  );
}

export default App;
