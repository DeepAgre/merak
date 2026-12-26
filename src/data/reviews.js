export const reviewRows = [
  [['Ananya S.', 'The noir gâteau was the quiet star of my mother’s birthday. Deep, rich and not too sweet.'], ['Rohan M.', 'Butter croissants arrive warm and shatteringly crisp. My Sunday mornings are sorted.'], ['Priya K.', 'Ordered macarons for a client gift. The box looked so beautiful that nobody wanted to open it.'], ['Kabir D.', 'Delivery was right on time and the packaging was spotless. Small details, big difference.'], ['Meera J.', 'The strawberry cloud is light as air. Finished with fresh berries, exactly as promised.']],
  [['Aditya N.', 'Midnight cocoa cupcakes disappeared in ten minutes. The buttercream is silky, not heavy.'], ['Sneha R.', 'A handwritten note in the gift box made my sister tear up. Such a lovely touch.'], ['Arjun V.', 'Country sourdough with salted butter. Simple, honest and beautifully baked.'], ['Isha T.', 'Ordered for a house party. Every single plate came back empty. That says it all.'], ['Neel P.', 'The cinnamon morning bun is my new ritual. Warm, spiced and gone too soon.']],
];

export const reviewTones = ['tone-1', 'tone-2', 'tone-3', 'tone-4'];

let activeReviewRows = reviewRows;
export const getReviewRows = () => activeReviewRows;
export const setRemoteReviews = entries => { activeReviewRows = [entries.filter((_, index) => index % 2 === 0), entries.filter((_, index) => index % 2 === 1)].filter(row => row.length); };
