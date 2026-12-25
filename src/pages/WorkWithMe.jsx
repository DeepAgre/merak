import BusinessContact from '../sections/BusinessContact';
import Wave from '../components/Wave';

export default function WorkWithMe() {
  return (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      <Wave from="#fff6f8" to="#ff8fab" />
      <BusinessContact />
      <Wave from="#ff8fab" to="#3a1d23" flip />
    </>
  );
}
