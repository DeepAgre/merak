const products = [
  { id: 1, slug: 'noir-chocolate-gateau', name: 'Noir chocolate gâteau', category: 'Celebration cakes', price: 2400, image: 'photo-1578985545062-69928b1d9587', note: 'Dark chocolate · vanilla cream', description: 'Layers of chocolate sponge, silky ganache and a delicate vanilla cream. A quietly dramatic centrepiece.', tag: 'Signature', allergens: 'Wheat, dairy, eggs', sizes: ['500 g', '1 kg'] },
  { id: 2, slug: 'strawberry-cloud', name: 'Strawberry cloud', category: 'Celebration cakes', price: 2200, image: 'photo-1464305795204-6f5bbfc7fb81', note: 'Strawberry · whipped cream', description: 'A light sponge layered with strawberry compote and whipped vanilla cream, finished with fresh berries.', tag: 'Seasonal', allergens: 'Wheat, dairy, eggs', sizes: ['500 g', '1 kg'] },
  { id: 3, slug: 'midnight-cocoa-cupcake', name: 'Midnight cocoa cupcake', category: 'Petite desserts', price: 680, image: 'photo-1576618148400-f54bed99fcfd', note: 'Chocolate · soft buttercream', description: 'Four little chocolate cakes with a generous swirl of buttercream. Made for sharing, or keeping.', tag: 'Box of four', allergens: 'Wheat, dairy, eggs', sizes: ['4 pieces', '8 pieces'] },
  { id: 4, slug: 'parisian-macarons', name: 'Parisian macarons', category: 'Petite desserts', price: 950, image: 'photo-1569864358642-9d1684040f43', note: 'Almond · assorted ganaches', description: 'Delicate almond shells with a selection of chocolate, vanilla and fruit fillings, presented in a keepsake box.', tag: 'Gift favourite', allergens: 'Almonds, dairy, eggs', sizes: ['6 pieces', '12 pieces'] },
  { id: 5, slug: 'butter-croissant', name: 'Butter croissant', category: 'Viennoiserie', price: 320, image: 'photo-1555507036-ab1f4038808a', note: 'Cultured butter · golden layers', description: 'A golden, crisp shell with a soft, open centre. An invitation to make a little more of your morning.', tag: 'Morning ritual', allergens: 'Wheat, dairy, eggs', sizes: ['1 piece', '2 pieces'] },
  { id: 6, slug: 'cinnamon-morning-bun', name: 'Cinnamon morning bun', category: 'Viennoiserie', price: 380, image: 'photo-1509365465985-25d11c17e812', note: 'Cinnamon · brown sugar', description: 'Soft rolled dough wrapped around cinnamon sugar and finished with a light glaze.', tag: 'Slow mornings', allergens: 'Wheat, dairy, eggs', sizes: ['1 piece', '2 pieces'] },
  { id: 7, slug: 'chocolate-chunk-cookies', name: 'Chocolate chunk cookies', category: 'Cookies & breads', price: 720, image: 'photo-1499636136210-6f4ee915583e', note: 'Dark chocolate · sea salt', description: 'Golden edges, a tender centre and generous pieces of dark chocolate. Finished with a little sea salt.', tag: 'Box of six', allergens: 'Wheat, dairy, eggs', sizes: ['6 pieces', '12 pieces'] },
  { id: 8, slug: 'country-sourdough', name: 'Country sourdough', category: 'Cookies & breads', price: 540, image: 'photo-1509440159596-0249088772ff', note: 'Golden crust · gentle tang', description: 'A beautifully crusted country loaf with a soft, textured interior. Slice generously and serve with butter.', tag: 'The daily loaf', allergens: 'Wheat', sizes: ['1 loaf', '2 loaves'] },
];

const FEATURED_IDS = [1, 2, 4];
let activeProducts = products;
export const setRemoteProducts = entries => { activeProducts = entries; };


export const getProducts = () => activeProducts;

export const getProduct = (slug) => activeProducts.find((p) => p.slug === slug) || null;

export const getCategories = () => [...new Set(activeProducts.map((p) => p.category))];

export const getFeaturedProducts = () => activeProducts === products ? FEATURED_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean) : (activeProducts.filter(p => p.featured).length ? activeProducts.filter(p => p.featured) : activeProducts).slice(0, 3);
