import Intro from '../sections/Intro';
import Faq from '../sections/Faq';
import Wave from '../components/Wave';

export default function Philosophy() {
  return (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      <Intro />
      <Wave from="#fff6f8" to="#ffe1ea" />
      <Faq />
      <Wave from="#ffe1ea" to="#3a1d23" flip />
    </>
  );
}
