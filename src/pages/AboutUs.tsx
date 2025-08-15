import { Header } from "@/components/Header";
import { useState } from "react";

const AboutUs = () => {
  const [cart] = useState([]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <Header 
        cartItemsCount={0}
        onCartClick={() => {}}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Sobre Nosotros
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Creamos joyas únicas que reflejan tu personalidad y estilo
          </p>
        </div>

        {/* Historia Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Nuestra Historia</h2>
            <p className="text-gray-600 leading-relaxed">
              Fundada en 2020, nuestra tienda nació de la pasión por crear accesorios únicos 
              que permitan a cada persona expresar su individualidad. Comenzamos como un pequeño 
              taller artesanal y hemos crecido hasta convertirnos en una marca reconocida por 
              la calidad y originalidad de nuestros diseños.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Cada choker que creamos es el resultado de un cuidadoso proceso de diseño y 
              fabricación, utilizando materiales de la más alta calidad y técnicas artesanales 
              que han sido perfeccionadas a lo largo de los años.
            </p>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=400&fit=crop" 
              alt="Nuestro taller artesanal" 
              className="rounded-lg shadow-lg w-full max-w-md"
            />
          </div>
        </div>

        {/* Valores Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Nuestros Valores
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Calidad</h3>
              <p className="text-gray-600">
                Utilizamos únicamente materiales premium y técnicas artesanales 
                para garantizar la durabilidad y belleza de cada pieza.
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Originalidad</h3>
              <p className="text-gray-600">
                Cada diseño es único y refleja las últimas tendencias de la moda, 
                creado especialmente para destacar tu personalidad.
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Sostenibilidad</h3>
              <p className="text-gray-600">
                Nos comprometemos con prácticas sostenibles y el uso responsable 
                de recursos en todo nuestro proceso de producción.
              </p>
            </div>
          </div>
        </div>

        {/* Equipo Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Nuestro Equipo
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face" 
                alt="María González - Fundadora" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">María González</h3>
              <p className="text-purple-600 mb-2">Fundadora & Diseñadora Principal</p>
              <p className="text-gray-600 text-sm">
                Con más de 10 años de experiencia en diseño de joyas, María lidera 
                nuestro equipo creativo.
              </p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" 
                alt="Carlos Ruiz - Artesano" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">Carlos Ruiz</h3>
              <p className="text-purple-600 mb-2">Maestro Artesano</p>
              <p className="text-gray-600 text-sm">
                Especialista en técnicas tradicionales de joyería, Carlos se encarga 
                de la fabricación de nuestras piezas más exclusivas.
              </p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" 
                alt="Ana Martín - Atención al Cliente" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">Ana Martín</h3>
              <p className="text-purple-600 mb-2">Atención al Cliente</p>
              <p className="text-gray-600 text-sm">
                Ana se asegura de que cada cliente tenga una experiencia excepcional 
                y encuentre la pieza perfecta.
              </p>
            </div>
          </div>
        </div>

        {/* Contacto Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            ¿Tienes alguna pregunta?
          </h2>
          <p className="text-gray-600 mb-6">
            Estamos aquí para ayudarte. No dudes en contactarnos para cualquier consulta 
            sobre nuestros productos o servicios.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <span>📧</span>
              <span>info@choyestienda.com</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <span>📞</span>
              <span>+34 123 456 789</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <span>📍</span>
              <span>Madrid, España</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutUs;