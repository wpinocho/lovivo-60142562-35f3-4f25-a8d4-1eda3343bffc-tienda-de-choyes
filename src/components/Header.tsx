import { ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export const Header = ({ cartItemsCount, onCartClick }: HeaderProps) => {
  const location = useLocation();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-purple-600 hover:text-purple-700 transition-colors">
            ChokerStore
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`transition-colors ${
                location.pathname === "/" 
                  ? "text-purple-600 font-semibold" 
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Inicio
            </Link>
            <Link 
              to="/sobre-nosotros" 
              className={`transition-colors ${
                location.pathname === "/sobre-nosotros" 
                  ? "text-purple-600 font-semibold" 
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Sobre Nosotros
            </Link>
            <a href="#contacto" className="text-gray-700 hover:text-purple-600 transition-colors">
              Contacto
            </a>
          </nav>

          <button
            onClick={onCartClick}
            className="relative p-2 text-gray-700 hover:text-purple-600 transition-colors"
          >
            <ShoppingCart size={24} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden mt-4 flex justify-center space-x-6">
          <Link 
            to="/" 
            className={`transition-colors ${
              location.pathname === "/" 
                ? "text-purple-600 font-semibold" 
                : "text-gray-700 hover:text-purple-600"
            }`}
          >
            Inicio
          </Link>
          <Link 
            to="/sobre-nosotros" 
            className={`transition-colors ${
              location.pathname === "/sobre-nosotros" 
                ? "text-purple-600 font-semibold" 
                : "text-gray-700 hover:text-purple-600"
            }`}
          >
            Sobre Nosotros
          </Link>
          <a href="#contacto" className="text-gray-700 hover:text-purple-600 transition-colors">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
};