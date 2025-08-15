import { ShoppingBag, Heart } from "lucide-react";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export const Header = ({ cartItemsCount, onCartClick }: HeaderProps) => {
  console.log("Header rendered with cart items count:", cartItemsCount);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-purple-600 fill-current" />
            <h1 className="text-2xl font-bold text-gray-800">ChokerStyle</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
              Inicio
            </a>
            <a href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
              Productos
            </a>
            <a href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
              Sobre Nosotros
            </a>
            <a href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
              Contacto
            </a>
          </nav>

          <button
            onClick={onCartClick}
            className="relative p-2 text-gray-700 hover:text-purple-600 transition-colors"
          >
            <ShoppingBag className="h-6 w-6" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};