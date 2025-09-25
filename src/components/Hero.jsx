import React from "react";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">BancoDemoApp: Infraestructura y redes</h1>
        <p className="text-lg md:text-xl mb-8">
          Explorando los conceptos esenciales de hardware, software, redes y medios de transmisión
        </p>
        <a
          href="#contenido"
          className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-md shadow hover:bg-gray-100"
        >
          Ver contenido
        </a>
      </div>
    </section>
  );
}

export default Hero;
