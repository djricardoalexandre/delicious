export type ProductCategory = 'Churrasco' | 'Dia a Dia' | 'Picantes' | 'Ervas' | 'Doces';

export type Product = {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  image: string;
  accent: string;
  badge?: string;
  details?: string;
};

export const spiceProducts: Product[] = [
  {
    id: 'sal-churrasco',
    name: 'Sal Temperado para Churrasco',
    description: 'O parceiro ideal do seu churrasco, sabor intenso e equilibrado.',
    category: 'Churrasco',
    image: '/images/01-300x300.jpg',
    accent: '#e58a25',
    badge: 'Mais pedido',
  },
  {
    id: 'sal-parrilla',
    name: 'Sal de Parrilla',
    description: 'Granulometria perfeita para selar carnes na brasa sem ressecar.',
    category: 'Churrasco',
    image: '/images/01-300x300.jpg',
    accent: '#c6a266',
  },
  {
    id: 'chimichurri-pimenta',
    name: 'Chimichurri com Pimenta',
    description: 'Clássico argentino com toque picante especial para carnes e molhos.',
    category: 'Picantes',
    image: '/images/02-300x300.jpg',
    accent: '#b9422f',
    badge: 'Toque picante',
  },
  {
    id: 'mix-mineiro',
    name: 'Mix Mineiro',
    description: 'O tempero tradicional de Minas Gerais para feijão, carnes e refogados.',
    category: 'Dia a Dia',
    image: '/images/01-300x300.jpg',
    accent: '#dfaa28',
  },
  {
    id: 'tempero-italiano',
    name: 'Tempero Italiano',
    description: 'Seleção aromática de ervas finas para massas, molhos, pizzas e assados.',
    category: 'Ervas',
    image: '/images/02-300x300.jpg',
    accent: '#5d8d4e',
  },
  {
    id: 'pega-marido',
    name: 'Pega Marido',
    description: 'Combinação irresistível e aromática para frangos, carnes e arroz.',
    category: 'Dia a Dia',
    image: '/images/01-300x300.jpg',
    accent: '#c87736',
    badge: 'Queridinho',
  },
  {
    id: 'lemon-pepper',
    name: 'Lemon Pepper',
    description: 'Toque cítrico refrescante de limão com pimenta-do-reino.',
    category: 'Picantes',
    image: '/images/01-300x300.jpg',
    accent: '#d2b93d',
  },
  {
    id: 'tempero-cheff',
    name: 'Tempero do Cheff',
    description: 'Mistura exclusiva e versátil para elevar qualquer prato do dia a dia.',
    category: 'Dia a Dia',
    image: '/images/02-300x300.jpg',
    accent: '#bd742b',
  },
  {
    id: 'paprica-defumada',
    name: 'Páprica Defumada',
    description: 'Defumação natural e cor vibrante para carnes, batatas e ensopados.',
    category: 'Churrasco',
    image: '/images/01-300x300.jpg',
    accent: '#a7472a',
    badge: 'Sabor marcante',
  },
  {
    id: 'paprica-picante',
    name: 'Páprica Picante',
    description: 'Cor intensa e ardência na medida certa para dar personalidade às receitas.',
    category: 'Picantes',
    image: '/images/01-300x300.jpg',
    accent: '#d53924',
  },
  {
    id: 'acafrao',
    name: 'Açafrão (Cúrcuma Pura)',
    description: 'Cor dourada vibrante e sabor terroso para arroz, frango e caldos.',
    category: 'Ervas',
    image: '/images/01-300x300.jpg',
    accent: '#e5a710',
    badge: '100% natural',
  },
];

export const sweetProducts: Product[] = [
  {
    id: 'doce-figo',
    name: 'Doce de Figo em Calda',
    description: 'Figos selecionados em uma calda delicada, no melhor estilo artesanal.',
    category: 'Doces',
    image: '/images/doce-de-figo-300x300.jpg',
    accent: '#b36d32',
    badge: 'Pote artesanal',
  },
  {
    id: 'doce-leite-pastoso',
    name: 'Doce de Leite Pastoso',
    description: 'Comum R$ 28/kg · amendoim ou coco R$ 33/kg · geleias sob consulta.',
    category: 'Doces',
    image: '/images/02-300x300.jpg',
    accent: '#d89b4a',
    details: 'Comum R$ 28,00/kg | Com Amendoim R$ 33,00/kg | Com Coco R$ 33,00/kg | Com Geleia: abacaxi, morango, maracujá ou goiabada - consultar.',
  },
  {
    id: 'doce-leite-pedaco',
    name: 'Doce de Leite em Pedaço',
    description: 'Comum R$ 25/kg · coco ou amendoim R$ 30/kg.',
    category: 'Doces',
    image: '/images/02-300x300.jpg',
    accent: '#c47d33',
    details: 'Comum R$ 25,00/kg | Com Coco R$ 30,00/kg | Com Amendoim R$ 30,00/kg.',
  },
  {
    id: 'panetones-recheados',
    name: 'Panetones e Chocotones Recheados',
    description: 'Frutas R$ 65 · Ninho e Brigadeiro R$ 70 · sabores especiais R$ 90.',
    category: 'Doces',
    image: '/images/02-300x300.jpg',
    accent: '#a74a2b',
    details: 'Frutas R$ 65,00 | Ninho e Brigadeiro R$ 70,00 | Ferrero Rocher R$ 90,00 | Ninho com Geleia de Morango R$ 90,00 | Mini Chocotones a partir de R$ 12,00.',
  },
  {
    id: 'sobremesas-travessa',
    name: 'Sobremesas na Travessa 2L',
    description: 'Bombom de Morango R$ 120 · Ouro Branco R$ 140 · Uva Verde R$ 120.',
    category: 'Doces',
    image: '/images/02-300x300.jpg',
    accent: '#8d3d32',
    details: 'Bombom de Morango R$ 120,00 | Ouro Branco R$ 140,00 | Surpresa de Uva Verde R$ 120,00.',
  },
];
