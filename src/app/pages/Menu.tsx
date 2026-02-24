import { useState } from 'react';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import svgPaths from "../../imports/svg-gm5qglh46f";
import imgFrame21 from "figma:asset/d227a856eacb5a9a12ef88f8304c7dc845a36ea4.png";
import imgFrame22 from "figma:asset/a47c731a88ba760e55b1d2e1942545e37b3751db.png";
import imgFrame23 from "figma:asset/4ca0b0bdc9702d4b1eb94772e794c2a5e6f31e11.png";
import imgFrame24 from "figma:asset/eca3c0d944c338105aab5c5a6af05ff1c8162555.png";
import imgFrame25 from "figma:asset/7316d608b74def36416521ebff79f766410d99f6.png";
import imgFrame26 from "figma:asset/3f625ed6e0eb9d08cfd5e3255c67c42281f63f28.png";
import imgFrame27 from "figma:asset/0f2b0457a86c860e3f594c0213b3caab0b9a667c.png";
import imgFrame28 from "figma:asset/17e13ab23076f80103001f0b315bb5c72d10e526.png";
import BottomNav from '../components/BottomNav';
import { ShoppingCart } from 'lucide-react';

const menuItems = [
  // MENUS
  {
    id: '1',
    name: 'Menu 100% Breton',
    description: 'Galette Andouille Guemene + Dessert + Boissons',
    price: 12.90,
    image: imgFrame26,
    category: 'menus',
  },
  {
    id: '2',
    name: 'Menu au bord de mer',
    description: 'Galette Nordique Saumon Fume + Dessert + Boissons',
    price: 14.90,
    image: imgFrame27,
    category: 'menus',
  },
  {
    id: '3',
    name: 'Menu végétarien',
    description: 'Galette Sarrasin Legumes Rotis + Dessert + Boissons',
    price: 11.90,
    image: imgFrame28,
    category: 'menus',
    isVegan: true,
  },
  {
    id: '4',
    name: 'Menu Gourmand',
    description: 'Galette Complète + Crêpe Nutella + Cidre',
    price: 13.90,
    image: imgFrame26,
    category: 'menus',
  },
  {
    id: '5',
    name: 'Menu Enfant',
    description: 'Galette Jambon-Fromage + Crêpe Sucre + Jus de pomme',
    price: 8.90,
    image: imgFrame27,
    category: 'menus',
  },

  // GALETTES SALÉES
  {
    id: 'g1',
    name: 'Galette Complète',
    description: 'Jambon, œuf, emmental',
    price: 7.50,
    image: imgFrame26,
    category: 'galettes',
  },
  {
    id: 'g2',
    name: 'Galette Nordique',
    description: 'Saumon fumé, crème fraîche, aneth',
    price: 9.90,
    image: imgFrame27,
    category: 'galettes',
  },
  {
    id: 'g3',
    name: 'Galette Andouille de Guémené',
    description: 'Andouille de Guémené, oignon, crème fraîche',
    price: 8.50,
    image: imgFrame26,
    category: 'galettes',
  },
  {
    id: 'g4',
    name: 'Galette Végétarienne',
    description: 'Légumes rôtis, chèvre, miel',
    price: 8.90,
    image: imgFrame28,
    category: 'galettes',
    isVegan: true,
  },
  {
    id: 'g5',
    name: 'Galette Forestière',
    description: 'Champignons, lardons, crème fraîche, persil',
    price: 8.50,
    image: imgFrame26,
    category: 'galettes',
  },
  {
    id: 'g6',
    name: 'Galette Breizh',
    description: 'Jambon fumé, tomate, œuf, emmental',
    price: 8.90,
    image: imgFrame27,
    category: 'galettes',
  },
  {
    id: 'g7',
    name: 'Galette Chèvre Miel',
    description: 'Chèvre chaud, miel, noix, salade',
    price: 8.50,
    image: imgFrame28,
    category: 'galettes',
  },
  {
    id: 'g8',
    name: 'Galette Saucisse',
    description: 'Saucisse bretonne, oignon confit, moutarde à l\'ancienne',
    price: 7.90,
    image: imgFrame26,
    category: 'galettes',
  },
  {
    id: 'g9',
    name: 'Galette Tartiflette',
    description: 'Pommes de terre, reblochon, lardons, oignon',
    price: 9.50,
    image: imgFrame27,
    category: 'galettes',
  },
  {
    id: 'g10',
    name: 'Galette Océane',
    description: 'Saint-Jacques, poireaux, crème au cidre',
    price: 11.90,
    image: imgFrame27,
    category: 'galettes',
  },
  {
    id: 'g11',
    name: 'Galette 4 Fromages',
    description: 'Emmental, chèvre, bleu, comté',
    price: 8.50,
    image: imgFrame26,
    category: 'galettes',
  },
  {
    id: 'g12',
    name: 'Galette Raclette',
    description: 'Raclette, pommes de terre, cornichons, charcuterie',
    price: 9.90,
    image: imgFrame26,
    category: 'galettes',
  },

  // BOISSONS
  {
    id: 'b1',
    name: 'Cidre Brut',
    description: 'Bolée de cidre brut traditionnel (25cl)',
    price: 3.50,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b2',
    name: 'Cidre Doux',
    description: 'Bolée de cidre doux (25cl)',
    price: 3.50,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b3',
    name: 'Jus de Pomme',
    description: 'Pur jus de pomme artisanal (25cl)',
    price: 3.00,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b4',
    name: 'Coca-Cola',
    description: '33cl',
    price: 2.50,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b5',
    name: 'Coca-Cola Zéro',
    description: '33cl',
    price: 2.50,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b6',
    name: 'Orangina',
    description: '33cl',
    price: 2.50,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b7',
    name: 'Eau Minérale',
    description: 'Eau minérale plate (50cl)',
    price: 2.00,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b8',
    name: 'Eau Gazeuse',
    description: 'Eau gazeuse (50cl)',
    price: 2.00,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b9',
    name: 'Limonade Artisanale',
    description: 'Limonade bretonne (33cl)',
    price: 3.00,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b10',
    name: 'Thé Glacé Maison',
    description: 'Thé glacé pêche (33cl)',
    price: 3.00,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b11',
    name: 'Café Espresso',
    description: 'Café espresso italien',
    price: 2.00,
    image: imgFrame23,
    category: 'boissons',
  },
  {
    id: 'b12',
    name: 'Café Allongé',
    description: 'Café allongé',
    price: 2.20,
    image: imgFrame23,
    category: 'boissons',
  },

  // DESSERTS / CRÊPES SUCRÉES
  {
    id: 'd1',
    name: 'Crêpe Sucre',
    description: 'Crêpe traditionnelle au sucre de canne',
    price: 3.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd2',
    name: 'Crêpe Nutella',
    description: 'Crêpe généreusement garnie de Nutella',
    price: 4.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd3',
    name: 'Crêpe Beurre-Sucre',
    description: 'Crêpe au beurre salé et sucre',
    price: 3.90,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd4',
    name: 'Crêpe Citron',
    description: 'Crêpe au citron frais et sucre',
    price: 4.00,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd5',
    name: 'Crêpe Caramel Beurre Salé',
    description: 'Crêpe au caramel au beurre salé maison',
    price: 5.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd6',
    name: 'Crêpe Chocolat-Banane',
    description: 'Crêpe au chocolat noir et bananes fraîches',
    price: 5.90,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd7',
    name: 'Crêpe Pomme-Cannelle',
    description: 'Crêpe aux pommes caramélisées et cannelle',
    price: 5.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd8',
    name: 'Crêpe Belle-Hélène',
    description: 'Crêpe poire, chocolat chaud, amandes',
    price: 6.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd9',
    name: 'Crêpe Flambée',
    description: 'Crêpe flambée au Grand Marnier',
    price: 7.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd10',
    name: 'Far Breton',
    description: 'Far breton aux pruneaux, fait maison',
    price: 4.50,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd11',
    name: 'Kouign-Amann',
    description: 'Spécialité bretonne au beurre caramélisé',
    price: 4.90,
    image: imgFrame24,
    category: 'desserts',
  },
  {
    id: 'd12',
    name: 'Gâteau Breton',
    description: 'Tranche de gâteau breton traditionnel',
    price: 4.50,
    image: imgFrame24,
    category: 'desserts',
  },

  // CONDIMENTS
  {
    id: 'c1',
    name: 'Beurre Salé',
    description: 'Supplément beurre salé maison',
    price: 0.50,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c2',
    name: 'Crème Fraîche',
    description: 'Supplément crème fraîche',
    price: 0.80,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c3',
    name: 'Fromage Râpé',
    description: 'Supplément fromage râpé',
    price: 1.00,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c4',
    name: 'Œuf',
    description: 'Supplément œuf bio',
    price: 1.20,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c5',
    name: 'Jambon',
    description: 'Supplément jambon blanc',
    price: 1.50,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c6',
    name: 'Saumon Fumé',
    description: 'Supplément saumon fumé (30g)',
    price: 2.50,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c7',
    name: 'Chèvre Chaud',
    description: 'Supplément fromage de chèvre',
    price: 1.80,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c8',
    name: 'Champignons',
    description: 'Supplément champignons frais',
    price: 1.00,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c9',
    name: 'Andouille',
    description: 'Supplément andouille de Guémené',
    price: 2.00,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c10',
    name: 'Salade Verte',
    description: 'Accompagnement salade verte',
    price: 2.50,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c11',
    name: 'Moutarde à l\'Ancienne',
    description: 'Moutarde bretonne artisanale',
    price: 0.50,
    image: imgFrame25,
    category: 'condiments',
  },
  {
    id: 'c12',
    name: 'Caramel Beurre Salé',
    description: 'Pot de caramel beurre salé maison (100g)',
    price: 3.50,
    image: imgFrame25,
    category: 'condiments',
  },
];

type Category = 'menus' | 'galettes' | 'boissons' | 'desserts' | 'condiments';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('menus');
  const { addItem, itemCount } = useCart();

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    });
  };

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  const getCategoryTitle = () => {
    switch (selectedCategory) {
      case 'menus': return 'Nos Menus';
      case 'galettes': return 'Nos Galettes Salées';
      case 'boissons': return 'Nos Boissons';
      case 'desserts': return 'Nos Desserts';
      case 'condiments': return 'Nos Condiments & Suppléments';
      default: return 'Nos Menus';
    }
  };

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px overflow-clip relative w-full">
          <div className="h-[30px] relative shrink-0 w-full" />
          
          {/* Category tabs */}
          <div className="relative shrink-0 w-full border-b border-t border-black">
            <div className="flex flex-row items-center overflow-x-auto overflow-y-clip size-full">
              <div className="content-stretch flex gap-[20px] items-center px-[20px] py-[5px] relative w-full">
                <button
                  onClick={() => setSelectedCategory('menus')}
                  className={`flex-shrink-0 px-[20px] py-[10px] rounded-[25px] font-['Poppins:Medium',sans-serif] text-[14px] transition-all whitespace-nowrap ${
                    selectedCategory === 'menus'
                      ? 'bg-[#FFC219] text-white shadow-md'
                      : 'bg-white text-black border-2 border-[#E5E5E5] hover:border-[#FFC219]'
                  }`}
                >
                  Nos menus
                </button>
                
                <button
                  onClick={() => setSelectedCategory('galettes')}
                  className={`flex-shrink-0 px-[20px] py-[10px] rounded-[25px] font-['Poppins:Medium',sans-serif] text-[14px] transition-all whitespace-nowrap ${
                    selectedCategory === 'galettes'
                      ? 'bg-[#FFC219] text-white shadow-md'
                      : 'bg-white text-black border-2 border-[#E5E5E5] hover:border-[#FFC219]'
                  }`}
                >
                  Nos galettes
                </button>
                
                <button
                  onClick={() => setSelectedCategory('boissons')}
                  className={`flex-shrink-0 px-[20px] py-[10px] rounded-[25px] font-['Poppins:Medium',sans-serif] text-[14px] transition-all whitespace-nowrap ${
                    selectedCategory === 'boissons'
                      ? 'bg-[#FFC219] text-white shadow-md'
                      : 'bg-white text-black border-2 border-[#E5E5E5] hover:border-[#FFC219]'
                  }`}
                >
                  Nos boissons
                </button>
                
                <button
                  onClick={() => setSelectedCategory('desserts')}
                  className={`flex-shrink-0 px-[20px] py-[10px] rounded-[25px] font-['Poppins:Medium',sans-serif] text-[14px] transition-all whitespace-nowrap ${
                    selectedCategory === 'desserts'
                      ? 'bg-[#FFC219] text-white shadow-md'
                      : 'bg-white text-black border-2 border-[#E5E5E5] hover:border-[#FFC219]'
                  }`}
                >
                  Nos desserts
                </button>
                
                <button
                  onClick={() => setSelectedCategory('condiments')}
                  className={`flex-shrink-0 px-[20px] py-[10px] rounded-[25px] font-['Poppins:Medium',sans-serif] text-[14px] transition-all whitespace-nowrap ${
                    selectedCategory === 'condiments'
                      ? 'bg-[#FFC219] text-white shadow-md'
                      : 'bg-white text-black border-2 border-[#E5E5E5] hover:border-[#FFC219]'
                  }`}
                >
                  Nos condiments
                </button>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="relative shrink-0 w-full">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col items-start px-[45px] py-[5px] relative w-full">
                <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-center">{getCategoryTitle()}</p>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="flex-1 overflow-y-auto w-full px-[20px] pb-[20px] space-y-[20px]">
            {filteredItems.map((item) => (
              <div key={item.id} className="content-stretch flex flex-col gap-[10px] items-center rounded-[10px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.15)] overflow-hidden">
                <div className="relative w-full h-[150px]">
                  <img alt={item.name} className="absolute inset-0 w-full h-full object-cover" src={item.image} />
                </div>
                <div className="bg-white content-stretch flex flex-col gap-[10px] items-center w-full px-[10px] py-[10px]">
                  {item.isVegan && (
                    <div className="content-stretch flex gap-[5px] items-center justify-center">
                      <div className="overflow-clip relative shrink-0 size-[13px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2209 9.59666">
                          <path d={svgPaths.p2f2f3d00} stroke="#52FB1E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          <path d={svgPaths.p1b993e20} stroke="#52FB1E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[11px] text-black">Menu végétarien</p>
                    </div>
                  )}
                  <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[14px] text-black">{item.name}</p>
                  <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[11px] text-black text-center">{item.description}</p>
                  <div className="flex items-center justify-between w-full mt-2">
                    <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-[#FFC219]">{item.price.toFixed(2)}€</p>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-[#FFC219] hover:bg-[#FFD145] px-[20px] py-[8px] rounded-[8px] font-['Poppins:Medium',sans-serif] text-[14px] text-white transition-colors"
                    >
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart floating button */}
        {itemCount > 0 && (
          <Link 
            to="/cart"
            className="absolute bottom-[80px] right-[20px] bg-[#FFC219] rounded-full p-[15px] shadow-lg flex items-center gap-[10px]"
          >
            <ShoppingCart className="size-[24px] text-white" />
            <div className="bg-white rounded-full size-[24px] flex items-center justify-center">
              <span className="font-['Poppins:Bold',sans-serif] text-[12px] text-[#FFC219]">{itemCount}</span>
            </div>
          </Link>
        )}

        <BottomNav active="order" />
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}