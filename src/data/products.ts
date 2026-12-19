export type ProductCategory = 'bowls' | 'plates' | 'vases' | 'cups';

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  price: string;
  priceValue: number;
  tag: string;
  img: string;
  alt: string;
  material: string;
  dimensions: string;
  firing: string;
  inStock: boolean;
  artistSlug: string;
  description: string;
  care: string;
}

export const PRODUCT_CATEGORIES: ReadonlyArray<{ id: 'all' | ProductCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'bowls', label: 'Bowls' },
  { id: 'plates', label: 'Plates' },
  { id: 'vases', label: 'Vases' },
  { id: 'cups', label: 'Cups' },
];

export const products: Product[] = [
  {
    id: 1,
    slug: 'ember-bowl',
    name: 'Ember Bowl',
    category: 'bowls',
    price: '€ 68',
    priceValue: 68,
    tag: 'Bestseller',
    img: 'https://images.pexels.com/photos/17888788/pexels-photo-17888788.jpeg',
    alt: 'Handcrafted Ember Bowl in warm speckled stoneware clay',
    material: 'Stoneware clay',
    dimensions: 'Ø 18 cm × H 8.5 cm',
    firing: 'Wood-ash reduction at 1280 °C',
    inStock: true,
    artistSlug: 'maria-kovach',
    description:
      'Wheel-thrown stoneware bowl finished in a matte mineral glaze that reveals subtle iron flecks along the rim. Designed for slow mornings, broths, and tactile daily rituals.',
    care: 'Dishwasher safe on gentle cycle; hand-washing recommended to preserve the satin glaze.',
  },
  {
    id: 2,
    slug: 'dusk-plate',
    name: 'Dusk Plate',
    category: 'plates',
    price: '€ 54',
    priceValue: 54,
    tag: 'New',
    img: 'https://images.pexels.com/photos/13745063/pexels-photo-13745063.jpeg',
    alt: 'Flat handcrafted Dusk Plate in natural terracotta with organic rim',
    material: 'Terracotta',
    dimensions: 'Ø 26 cm × H 2.2 cm',
    firing: 'Electric kiln oxidation at 1180 °C',
    inStock: true,
    artistSlug: 'anna-levchenko',
    description:
      'An organic dinner plate shaped by hand with gently undulating edges. Warm terracotta peeks through a translucent bone-ash glaze, making every setting feel grounded.',
    care: 'Hand-wash with mild soap. Avoid sudden thermal shock.',
  },
  {
    id: 3,
    slug: 'mist-vase',
    name: 'Mist Vase',
    category: 'vases',
    price: '€ 112',
    priceValue: 112,
    tag: '',
    img: 'https://images.pexels.com/photos/8063809/pexels-photo-8063809.jpeg',
    alt: 'Minimalist Mist Vase sculpted from pale porcelain clay',
    material: 'Porcelain clay',
    dimensions: 'Ø 13 cm × H 24 cm',
    firing: 'High-fire porcelain at 1300 °C',
    inStock: true,
    artistSlug: 'maria-kovach',
    description:
      'A tall, quiet silhouette thrown from fine porcelain clay. Unglazed exterior ribs invite touch, while the glazed interior holds fresh stems or dried botanicals effortlessly.',
    care: 'Rinse interior with warm water and soft brush; wipe matte exterior with a damp cloth.',
  },
  {
    id: 4,
    slug: 'river-cup',
    name: 'River Cup',
    category: 'cups',
    price: '€ 38',
    priceValue: 38,
    tag: 'Handmade',
    img: 'https://images.pexels.com/photos/34103366/pexels-photo-34103366.jpeg',
    alt: 'Handleless River Cup in raw-rimmed earthenware',
    material: 'Earthenware',
    dimensions: 'Ø 8 cm × H 9 cm (240 ml)',
    firing: 'Gas reduction at 1200 °C',
    inStock: true,
    artistSlug: 'anna-levchenko',
    description:
      'A handleless vessel shaped to nestle comfortably in both palms. Subtle throwing rings give grip and warmth for filter coffee, matcha, or herbal infusions.',
    care: 'Dishwasher and microwave safe for everyday use.',
  },
  {
    id: 5,
    slug: 'stone-platter',
    name: 'Stone Platter',
    category: 'plates',
    price: '€ 89',
    priceValue: 89,
    tag: '',
    img: 'https://images.pexels.com/photos/29665163/pexels-photo-29665163.jpeg',
    alt: 'Wide serving Stone Platter in coarse grey stoneware clay',
    material: 'Stoneware clay',
    dimensions: 'Ø 34 cm × H 3.5 cm',
    firing: 'Stoneware firing at 1260 °C',
    inStock: true,
    artistSlug: 'anna-levchenko',
    description:
      'Slab-built sharing platter with a generous rim and raw unglazed base. Crafted as a centrepiece for communal tables, seasonal fruit, or sculptural display.',
    care: 'Hand-wash recommended due to generous diameter.',
  },
  {
    id: 6,
    slug: 'earth-vessel',
    name: 'Earth Vessel',
    category: 'vases',
    price: '€ 145',
    priceValue: 145,
    tag: 'Limited',
    img: 'https://images.pexels.com/photos/37483664/pexels-photo-37483664.jpeg',
    alt: 'Sculptural Earth Vessel in textured raw clay',
    material: 'Raw clay',
    dimensions: 'Ø 19 cm × H 29 cm',
    firing: 'Smoke-fired pit finish at 1050 °C',
    inStock: true,
    artistSlug: 'alex-dmytruk',
    description:
      'Hand-coiled statement vessel left largely unglazed to celebrate raw grog texture and natural kiln flashing. Numbered small-batch edition.',
    care: 'Dry branches only; wipe gently with a dry soft cloth.',
  },
  {
    id: 7,
    slug: 'ash-bowl',
    name: 'Ash Bowl',
    category: 'bowls',
    price: '€ 72',
    priceValue: 72,
    tag: '',
    img: 'https://images.pexels.com/photos/14443652/pexels-photo-14443652.jpeg',
    alt: 'Ash Bowl with crackled raku glaze texture',
    material: 'Raku clay',
    dimensions: 'Ø 20 cm × H 7.5 cm',
    firing: 'Traditional Raku post-firing reduction',
    inStock: true,
    artistSlug: 'alex-dmytruk',
    description:
      'Pulled glowing from the kiln and cooled in organic wood shavings, each Ash Bowl carries one-of-a-kind carbon crackle lines across its surface.',
    care: 'Decorative or dry food use only; hand-wash gently without soaking.',
  },
  {
    id: 8,
    slug: 'terra-cup',
    name: 'Terra Cup',
    category: 'cups',
    price: '€ 42',
    priceValue: 42,
    tag: 'New',
    img: 'https://images.pexels.com/photos/4830750/pexels-photo-4830750.jpeg',
    alt: 'Warm terracotta Terra Cup with satin cream glaze',
    material: 'Terracotta',
    dimensions: 'Ø 8.5 cm × H 8 cm (220 ml)',
    firing: 'Oxidation firing at 1160 °C',
    inStock: true,
    artistSlug: 'anna-levchenko',
    description:
      'Sun-baked terracotta meets a thick, velvety cream glaze dipped by hand. Built with a balanced foot ring that keeps surfaces cool to the touch.',
    care: 'Hand-wash preferred; safe for warm and cold beverages.',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
