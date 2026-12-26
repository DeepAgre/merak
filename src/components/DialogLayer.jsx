import { AnimatePresence } from 'framer-motion';
import OfferDialog from './OfferDialog';
import BagDrawer from './BagDrawer';

export default function DialogLayer({ showOffer, bag, closeOffer, acceptOffer, closeBag, cart, checkout }) {
  return <>
    <AnimatePresence>
      {showOffer && <OfferDialog onClose={closeOffer} onAccept={acceptOffer} />}
    </AnimatePresence>
    <AnimatePresence>
      {bag && <BagDrawer onClose={closeBag} cart={cart} checkout={checkout} />}
    </AnimatePresence>
  </>;
}
