import GiftingSection from '../sections/Gifting';
import Wave from '../components/Wave';

export default function Gifting({ onShopCategory }) {
  return (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      <Wave from="#fff6f8" to="#ff8fab" />
      <GiftingSection onShopCategory={onShopCategory} />
      <Wave from="#ff8fab" to="#3a1d23" flip />
    </>
  );
}
