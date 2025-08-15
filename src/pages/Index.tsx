import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ShoppingCart } from "@/components/ShoppingCart";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Choker Dorado Clásico",
    price: 25.99,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
    description: "Elegante choker dorado perfecto para cualquier ocasión",
    category: "Clásico"
  },
  {
    id: 2,
    name: "Choker de Perlas",
    price: 35.50,
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop",
    description: "Sofisticado choker con perlas naturales",
    category: "Elegante"
  },
  {
    id: 3,
    name: "Choker Bohemio",
    price: 18.75,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
    description: "Choker estilo bohemio con detalles únicos",
    category: "Bohemio"
  },
  {
    id: 4,
    name: "Choker de Terciopelo",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop",
    description: "Suave choker de terciopelo negro",
    category: "Clásico"
  },
  {
    id: 5,
    name: "Choker con Cristales",
    price: 42.99,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop",
    description: "Brillante choker con cristales Swarovski",
    category: "Elegante"
  },
  {
    id: 6,
    name: "Choker Minimalista",
    price: 15.50,
    image: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=400&h=400&fit=crop",
    description: "Diseño minimalista y moderno",
    category: "Minimalista"
  }
];

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  console.log("Index component rendered with cart:", cart);

  const addToCart = (product: Product) => {
    console.log("Adding product to cart:", product);
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    console.log("Removing product from cart:", productId);
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    console.log("Updating quantity for product:", productId, "to:", quantity);
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const categories = ["Todos", "Clásico", "Elegante", "Bohemio", "Minimalista"];
  
  const filteredProducts = selectedCategory === "Todos" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <Header 
        cartItemsCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <Hero />

      <main className="container mx-auto px-4 py-8">
        {/* Filtros de categoría */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Nuestros Chokers</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-700 hover:bg-purple-100"
                } border border-purple-200`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

export default Index;