export interface Artist {
  id: number;
  slug: string;
  name: string;
  role: string;
  tag: string;
  location: string;
  years: string;
  bio: string;
  quote: string;
  specialty: string[];
  img: string;
  alt: string;
}

export const artists: Artist[] = [
  {
    id: 1,
    slug: 'maria-kovach',
    name: 'Maria Kovach',
    role: 'Master of Minimalist Vases',
    tag: 'Earth & Form',
    location: 'Kyiv, Ukraine',
    years: '12 years',
    bio: 'Maria finds stillness in clay. Her work is defined by restrained forms — bowls that hold space, vases that breathe. She trained under a Kyoto master and returned to Ukraine to shape a new language of silence.',
    quote: '"The less I add, the more the clay speaks."',
    specialty: ['Vases', 'Vessels', 'Minimalist bowls'],
    img: 'https://images.pexels.com/photos/2166341/pexels-photo-2166341.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Ceramic artist Maria Kovach shaping minimalist clay vessels in her studio',
  },
  {
    id: 2,
    slug: 'alex-dmytruk',
    name: 'Alex Dmytruk',
    role: 'Sculptural Clay Art',
    tag: 'Fire & Texture',
    location: 'Lviv, Ukraine',
    years: '8 years',
    bio: 'Alex works with fire as a collaborator. His raku-fired pieces carry unpredictable crackle patterns — each one a conversation between craft and chance. His studio in Lviv is a place of controlled chaos.',
    quote: '"I set the conditions. The fire decides the rest."',
    specialty: ['Raku firing', 'Sculptural pieces', 'Statement vessels'],
    img: 'https://images.pexels.com/photos/6611247/pexels-photo-6611247.jpeg',
    alt: 'Sculptor Alex Dmytruk working with raw textured clay in Lviv',
  },
  {
    id: 3,
    slug: 'anna-levchenko',
    name: 'Anna Levchenko',
    role: 'Earthy Tableware',
    tag: 'Water & Flow',
    location: 'Odesa, Ukraine',
    years: '15 years',
    bio: "Anna's tableware carries the spirit of Odesa's coastal light. She works in terracotta and earthenware, creating functional pieces with an organic, sun-warmed quality. Her plates and cups feel like they belong on summer tables.",
    quote: '"Clay remembers water. I just remind it."',
    specialty: ['Tableware sets', 'Plates', 'Earthenware cups'],
    img: 'https://images.pexels.com/photos/18702623/pexels-photo-18702623.jpeg',
    alt: 'Potter Anna Levchenko crafting earthy terracotta tableware',
  },
];

export function getArtistBySlug(slug: string): Artist | undefined {
  return artists.find((artist) => artist.slug === slug);
}
