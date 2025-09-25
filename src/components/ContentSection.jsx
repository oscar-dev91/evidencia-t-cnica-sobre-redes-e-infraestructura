import React from "react";

function ContentSection() {
  return (
    <section id="contenido" className="space-y-12">
      {/* 1. Selección de la plataforma */}
      <div>
        <h2 className="text-2xl font-bold mb-2">
          Selección de la Plataforma y Características del Sistema Operativo
        </h2>
        <p className="text-gray-700 mb-4">
          Para el despliegue de <strong>BancoDemoApp</strong>, el sistema
          operativo debe cumplir con requisitos técnicos y de seguridad
          fundamentales:
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>
            <strong>Estabilidad y seguridad:</strong> indispensable para
            proteger transacciones bancarias y datos sensibles.
          </li>
          <li>
            <strong>Compatibilidad con software de servidor:</strong> soporte
            para bases de datos (MySQL), frameworks backend (Django) y
            frontend (React).
          </li>
          <li>
            <strong>Escalabilidad:</strong> capacidad de soportar múltiples
            usuarios concurrentes.
          </li>
          <li>
            <strong>Gestión de redes avanzada:</strong> herramientas nativas
            para configurar protocolos, cortafuegos y servicios de red.
          </li>
          <li>
            <strong>Soporte empresarial:</strong> actualizaciones constantes,
            parches de seguridad y soporte técnico oficial.
          </li>
        </ul>
        <p className="text-gray-700 mt-4">
          En este caso, las <strong>distribuciones de Linux</strong> como{" "}
          <em>Ubuntu Server</em> o <em>Debian</em> resultan óptimas debido a su
          robustez, soporte comunitario y compatibilidad con entornos de
          desarrollo modernos.
        </p>
      </div>

      {/* 2. Organizaciones de estándares */}
      <div>
        <h2 className="text-2xl font-bold mb-2">
          Organizaciones que Construyen Estándares en Redes y Networking
        </h2>
        <p className="text-gray-700 mb-4">
          Algunas de las principales entidades que establecen estándares
          internacionales en redes son:
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>
            <strong>IEEE (Institute of Electrical and Electronics Engineers):</strong>{" "}
            desarrolla estándares como <em>IEEE 802.3 (Ethernet)</em> y{" "}
            <em>IEEE 802.11 (Wi-Fi)</em>.
          </li>
          <li>
            <strong>IETF (Internet Engineering Task Force):</strong> responsable
            de los estándares <em>TCP/IP</em> y protocolos como{" "}
            <em>HTTP, SMTP, DNS</em>.
          </li>
          <li>
            <strong>ISO (International Organization for Standardization):</strong>{" "}
            creadora del modelo de referencia <em>OSI</em>.
          </li>
          <li>
            <strong>ITU (International Telecommunication Union):</strong> regula
            normas en telecomunicaciones y espectro radioeléctrico.
          </li>
        </ul>
        <p className="text-gray-700 mt-4">
          Estas organizaciones permiten la <strong>interoperabilidad global</strong>{" "}
          de equipos y servicios de red, vital para proyectos como{" "}
          <strong>BancoDemoApp</strong>, que puede conectarse desde diferentes
          dispositivos y ubicaciones.
        </p>
      </div>

      {/* 3. Familias de protocolos */}
      <div>
        <h2 className="text-2xl font-bold mb-2">
          Familias de Protocolos de Transmisión y Recepción de Datos
        </h2>
        <p className="text-gray-700 mb-4">
          Existen dos grandes familias que estructuran la comunicación en redes:
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>
            <strong>OSI (Open Systems Interconnection):</strong> modelo teórico
            en siete capas (física, enlace de datos, red, transporte, sesión,
            presentación y aplicación).
          </li>
          <li>
            <strong>TCP/IP (Transmission Control Protocol / Internet Protocol):</strong>{" "}
            modelo práctico con cuatro capas (acceso a red, internet,
            transporte, aplicación), adoptado como estándar global.
          </li>
        </ul>
        <p className="text-gray-700 mt-4">
          Para <strong>BancoDemoApp</strong>, el modelo <strong>TCP/IP</strong>{" "}
          es el más relevante ya que su infraestructura se basa en internet y
          protocolos como <em>HTTPS, TLS y DNS</em>.
        </p>
      </div>

      {/* 4. Medios de transmisión */}
      <div>
        <h2 className="text-2xl font-bold mb-2">Medios de Transmisión</h2>
        <p className="text-gray-700 mb-4">
          Los medios de transmisión se clasifican en:
        </p>
        <h3 className="text-xl font-semibold">Medios guiados:</h3>
        <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-4">
          <li>
            <strong>Par trenzado:</strong> ampliamente usado en redes LAN.
          </li>
          <li>
            <strong>Cable coaxial:</strong> hoy en desuso, pero aplicado en
            televisión por cable.
          </li>
          <li>
            <strong>Fibra óptica:</strong> alta velocidad, baja latencia y
            resistencia a interferencias, ideal para conexiones bancarias
            seguras.
          </li>
        </ul>
        <h3 className="text-xl font-semibold">Medios no guiados:</h3>
        <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-4">
          <li>
            <strong>Radiofrecuencia:</strong> tecnologías como Wi-Fi y
            Bluetooth.
          </li>
          <li>
            <strong>Microondas:</strong> enlaces punto a punto.
          </li>
          <li>
            <strong>Satélites:</strong> cobertura global.
          </li>
        </ul>
        <p className="text-gray-700 mt-4">
          En el caso de <strong>BancoDemoApp</strong>, se recomienda la{" "}
          <strong>fibra óptica</strong> para entornos corporativos y conexiones
          seguras, junto con <strong>Wi-Fi</strong> para accesos internos
          controlados.
        </p>
      </div>
    </section>
  );
}

export default ContentSection;
