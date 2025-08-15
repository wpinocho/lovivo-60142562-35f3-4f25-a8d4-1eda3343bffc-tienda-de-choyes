export const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Chokers Únicos
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Descubre nuestra colección exclusiva de chokers artesanales
        </p>
        <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
          Ver Colección
        </button>
      </div>
    </section>
  );
};