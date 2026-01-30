import React from 'react';
import { ExternalLink, FileText, Globe, MessageCircle } from 'lucide-react';

const proyectos = [
  { id: 1, nombre: "Medical Infraestructura", url: "https://doctors.estiloseo.com/", pdf: "/pdfs/doctores.pdf", desc: "Infraestructura médica y remodelación con estándares normativos." },
  { id: 2, nombre: "Tacos El Patrón", url: "https://tacos.estiloseo.com/", pdf: "/pdfs/tacos.pdf", desc: "Servicios gastronómicos y menú digital de alta calidad." },
  { id: 3, nombre: "Café Gourmet", url: "https://cafeteria.estiloseo.com/", pdf: "/pdfs/cafeteria.pdf", desc: "Experiencia artesanal en barra de café y repostería." },
  { id: 4, nombre: "Pastelería Artesanal", url: "https://pasteles.estiloseo.com/", pdf: "/pdfs/pasteles.pdf", desc: "Catálogo de repostería fina y pedidos especiales." },
  { id: 5, nombre: "Nuestra Boda", url: "https://nuestraboda.estiloseo.com/", pdf: "/pdfs/bodas.pdf", desc: "Planeación y detalles para eventos sociales exclusivos." },
  { id: 6, nombre: "Los Tacos Original", url: "https://lostacos.estiloseo.com/", pdf: "/pdfs/los-tacos.pdf", desc: "Tradición gastronómica con servicio a domicilio." },
  { id: 7, nombre: "Psicóloga Estivaliz", url: "https://psicologa-estivaliz.estiloseo.com/", pdf: "/pdfs/pspsicologa.pdf", desc: "Consulta profesional y acompañamiento terapéutico." },
  { id: 8, nombre: "Dentist Pro", url: "https://dentist.estiloseo.com/", pdf: "/pdfs/dentista.pdf", desc: "Servicios de salud dental y estética odontológica." },
  { id: 9, nombre: "Estética Glamour", url: "https://estetica.estiloseo.com/", pdf: "/pdfs/estetica.pdf", desc: "Cuidado personal, estilismo y tratamientos de belleza." },
  { id: 10, nombre: "Belleza Integral", url: "https://belleza.estiloseo.com/", pdf: "/pdfs/uñas.pdf", desc: "Cosmética profesional y cuidado de la piel." }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header EstiloSEO */}
        <header className="mb-16 border-l-4 border-blue-500 pl-6 py-2">
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">
            ESTILOSEO
          </h1>
          <p className="text-slate-400 text-lg uppercase tracking-widest font-medium">
            Portafolio de Proyectos Finalizados
          </p>
        </header>

        {/* Listado de Sitios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {proyectos.map((p) => (
            <div key={p.id} className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl hover:border-blue-500/50 transition-all group">
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {p.nombre}
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                {p.desc}
              </p>
              
              <div className="flex gap-4">
                <a href={p.url} target="_blank" rel="noreferrer" 
                   className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20">
                  <Globe size={18} /> VER SITIO
                </a>
                <a href={p.pdf} target="_blank" rel="noreferrer"
                   className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-800 text-white rounded-lg font-bold text-sm hover:bg-slate-700 transition-all border border-slate-700">
                  <FileText size={18} /> VER PDF
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm italic">
          © {new Date().getFullYear()} EstiloSEO — Todos los derechos reservados.
        </footer>

        {/* Botón WhatsApp Flotante */}
        <a 
          href="https://wa.me/5213223810971" 
          target="_blank" 
          rel="noreferrer"
          className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-400 hover:scale-110 transition-all z-50 flex items-center justify-center"
          title="Contactar por WhatsApp"
        >
          <MessageCircle size={32} fill="currentColor" />
        </a>
      </div>
    </div>
  );
}