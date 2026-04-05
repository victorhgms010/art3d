export type Product = {
  nome: string;
  preco: string;
  descricao: string;
  categoria: string;
  destaque?: boolean;
};

export const products: Product[] = [
  {
    nome: 'Chaveiro Personalizado',
    preco: 'R$ 12,90',
    descricao: 'Ideal para brindes, lembranças e presentes criativos.',
    categoria: 'Personalizado',
    destaque: true,
  },
  {
    nome: 'Ímã de Geladeira',
    preco: 'R$ 14,90',
    descricao: 'Peça divertida para decorar e presentear.',
    categoria: 'Decoração',
    destaque: true,
  },
  {
    nome: 'Mini Vaso Decorativo',
    preco: 'R$ 24,90',
    descricao: 'Modelo moderno para mesas e ambientes internos.',
    categoria: 'Casa',
  },
  {
    nome: 'Suporte para Celular',
    preco: 'R$ 29,90',
    descricao: 'Utilidade com design minimalista e impressão de qualidade.',
    categoria: 'Utilidade',
    destaque: true,
  },
  {
    nome: 'Nome 3D para Mesa',
    preco: 'R$ 39,90',
    descricao: 'Perfeito para decoração, eventos e escritórios.',
    categoria: 'Personalizado',
    destaque: true,
  },
  {
    nome: 'Organizador de Cabos',
    preco: 'R$ 18,90',
    descricao: 'Mais praticidade para manter seu setup arrumado.',
    categoria: 'Utilidade',
  },
  {
    nome: 'Luminária Lunar 3D',
    preco: 'R$ 89,90',
    descricao: 'Peça decorativa com acabamento moderno para quarto ou escritório.',
    categoria: 'Decoração',
  },
  {
    nome: 'Suporte para Controle',
    preco: 'R$ 39,90',
    descricao: 'Organização prática e bonita para seu setup gamer ou sala.',
    categoria: 'Setup',
  },
];

export const homeCategories = [
  'Decoração',
  'Personalizados',
  'Utilidades',
  'Brindes',
  'Presentes',
];
