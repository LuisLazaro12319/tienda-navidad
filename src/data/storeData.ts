export type CategoryId = 'todo' | 'nochebuena' | 'urbano' | 'hombre' | 'mujer' | 'regalos';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'todo'>;
  tags: CategoryId[];
  price: number;
  oldPrice?: number;
  badge?: string;
  badgeTone?: 'red' | 'green' | 'gold';
  image: string;
  sizes: string[];
  colors: ColorVariant[];
  description: string;
  material: string;
  rating: string;
}

export interface BagItem {
  key: string;
  product: Product;
  size: string;
  colorName: string;
  quantity: number;
  giftWrap: boolean;
}

export const FREE_SHIPPING_THRESHOLD = 75000;
export const HOLIDAY_COUPON_CODE = 'NAVIDAD15';
export const HOLIDAY_DISCOUNT_RATE = 0.15;

export const CATEGORIES: Array<{ id: CategoryId; label: string }> = [
  { id: 'todo', label: 'Todo Navidad' },
  { id: 'nochebuena', label: 'Looks Nochebuena' },
  { id: 'mujer', label: 'Mujer' },
  { id: 'hombre', label: 'Hombre' },
  { id: 'urbano', label: 'Streetwear' },
  { id: 'regalos', label: 'Packs Regalo' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'sweater-noel-knit',
    name: 'Sweater Tejido Ocho Crimson',
    subtitle: 'Algodón peinado & punto trenzado',
    category: 'nochebuena',
    tags: ['todo', 'nochebuena', 'mujer', 'hombre'],
    price: 42900,
    oldPrice: 54000,
    badge: '-20%',
    badgeTone: 'red',
    image: 'images/prod-sweater.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Rojo Carmesí', hex: '#B91C2E' },
      { name: 'Verde Pino', hex: '#0F3D2E' },
      { name: 'Marfil', hex: '#EAE3D2' },
    ],
    description:
      'Tejido trenzado suave y respirable de media estación, ideal para noches frescas o para regalar bajo el arbolito con presentación de lujo.',
    material: '100% Algodón Pima hipoalergénico',
    rating: '4.9',
  },
  {
    id: 'vestido-saten-esmeralda',
    name: 'Vestido Midi Satén Esmeralda',
    subtitle: 'Caída fluida edición Nochebuena',
    category: 'mujer',
    tags: ['todo', 'mujer', 'nochebuena'],
    price: 58900,
    oldPrice: 72000,
    badge: 'TOP VENTAS',
    badgeTone: 'green',
    image: 'images/prod-dress.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Esmeralda', hex: '#0E4D3B' },
      { name: 'Vino Real', hex: '#7A1628' },
      { name: 'Negro Noche', hex: '#141619' },
    ],
    description:
      'Corte al bies que estiliza la silueta con brillo satinado sutil. Pensado especialmente para brillar en las cenas de Navidad y Año Nuevo.',
    material: 'Satén sedoso elastizado premium',
    rating: '5.0',
  },
  {
    id: 'sobrecamisa-wool-sand',
    name: 'Sobrecamisa Sastrera Sand',
    subtitle: 'Corte relajado urbano',
    category: 'hombre',
    tags: ['todo', 'hombre', 'nochebuena'],
    price: 51500,
    oldPrice: 62000,
    badge: 'NUEVO',
    badgeTone: 'gold',
    image: 'images/prod-jacket.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Arena & Grafito', hex: '#C7B8A1' },
      { name: 'Azul Noche', hex: '#1E293B' },
    ],
    description:
      'La prenda comodín para un look impecable sin perder comodidad. Botones opacos personalizados y calce moderno sobre remera o camisa.',
    material: 'Gabardina tramada suave',
    rating: '4.8',
  },
  {
    id: 'box-regalo-navidad',
    name: 'Gift Box Edición Navidad',
    subtitle: 'Bufanda liviana + Tarjetero + Lentes',
    category: 'regalos',
    tags: ['todo', 'regalos', 'hombre', 'mujer'],
    price: 46900,
    oldPrice: 59900,
    badge: 'GIFT BOX',
    badgeTone: 'red',
    image: 'images/prod-set.jpg',
    sizes: ['Único'],
    colors: [
      { name: 'Beige & Dorado', hex: '#D4B996' },
      { name: 'Negro Clásico', hex: '#1C1E21' },
    ],
    description:
      'Presentado en caja rígida con cinta de terciopelo rojo y tarjeta dedicatoria incluida. El regalo resuelto en un solo clic.',
    material: 'Set 3 piezas + Caja de lujo',
    rating: '5.0',
  },
  {
    id: 'conjunto-street-ivory',
    name: 'Cargo Urbano Olive & Black',
    subtitle: 'Gabardina suave & calce relajado',
    category: 'urbano',
    tags: ['todo', 'urbano', 'hombre', 'mujer'],
    price: 54500,
    oldPrice: 66000,
    badge: '-18%',
    badgeTone: 'green',
    image: 'images/prod-street.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Verde Oliva', hex: '#6B7B59' },
      { name: 'Negro Urbano', hex: '#181A1D' },
    ],
    description:
      'Pantalón cargo urbano de gabardina esmerilada con bolsillos laterales planos y cintura ajustable. Comodidad total con estética limpia.',
    material: 'Gabardina algodón elastizado',
    rating: '4.9',
  },
  {
    id: 'blazer-velvet-midnight',
    name: 'Blazer Velvet Edición Gala',
    subtitle: 'Solapa satinada para Fin de Año',
    category: 'nochebuena',
    tags: ['todo', 'nochebuena', 'hombre', 'mujer'],
    price: 78900,
    oldPrice: 94000,
    badge: 'ED. GALA',
    badgeTone: 'gold',
    image: 'images/prod-blazer.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro Ónix', hex: '#111317' },
      { name: 'Bordó Noche', hex: '#5A101D' },
    ],
    description:
      'Blazer liviano de terciopelo fino con forrería respirable y corte entallado contemporáneo. Eleva cualquier outfit de fiesta al instante.',
    material: 'Micro-velvet sastrero',
    rating: '5.0',
  },
];

export function formatARS(amount: number): string {
  return `$${Math.round(amount).toLocaleString('es-AR')}`;
}
