import Hero from '../sections/Hero';
import MadeInLayers from '../sections/MadeInLayers';
import ServiceStrip from '../sections/ServiceStrip';
import Featured from '../sections/Featured';
import Reviews from '../sections/Reviews';
import Wave from '../components/Wave';

export default function Home({ loading }) {
  return (
    <>
      <Hero loading={loading} />
      <MadeInLayers />
      <ServiceStrip />
      <Wave from="#fff6f8" to="#ffe1ea" />
      <Featured />
      <Wave from="#ffe1ea" to="#fff6f8" flip />
      <Reviews />
      <Wave from="#fff6f8" to="#3a1d23" flip />
    </>
  );
}
