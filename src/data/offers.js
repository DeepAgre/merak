export const offers = [
  { text: 'Complimentary delivery on orders above ₹2,500', action: 'Explore the collection' },
  { text: 'A warm welcome — 10% off your first order', action: 'Shop now' },
  { text: 'Hurry — fresh batches are made every morning', action: 'Order today' },
];

let activeOffers = offers;
export const getOffers = () => activeOffers;
export const setRemoteOffers = entries => { activeOffers = entries; };
