import Layout from './components/Layout';
import Hero from './components/Hero';
import Collections from './components/Collections';
import MouldedByNature from './components/MouldedByNature';
import ArtApproach from './components/ArtApproach';
import ReshapingSoul from './components/ReshapingSoul';
import GetInTouch from './components/GetInTouch';
import BrandMovement from './components/BrandMovement';

function App() {
  return (
    <Layout showFooterWave>
      <Hero />

      <div aria-hidden="true" className="h-screen w-full" />

      <div className="relative z-10">
        <MouldedByNature />
        <Collections />
        <ArtApproach />
        <ReshapingSoul />
        <GetInTouch />
        <BrandMovement />
      </div>
    </Layout>
  );
}

export default App;
