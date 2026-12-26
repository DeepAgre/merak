export const faqs = [
  ['When can I schedule delivery?', 'The demonstration checkout offers delivery from tomorrow, with morning, afternoon and evening windows. No real delivery is booked.'],
  ['Can I include a gift message?', 'Yes. Add a personal message during checkout. It will appear in your order review.'],
  ['What about allergens?', 'Each product lists its sample allergens. This is a fictional storefront; specifications are illustrative and should not be used for a real dietary decision.'],
  ['Is this a real store?', 'merak is an ecommerce portfolio concept by Deep Prakash Agre. You can explore the complete shopping journey, including a simulated order confirmation. No payments or orders are sent.'],
];

let activeFaqs = faqs;
export const getFaqs = () => activeFaqs;
export const setRemoteFaqs = entries => { activeFaqs = entries; };
