import React from 'react';
import { TabType } from '../types';
import { 
  MapPin, 
  ExternalLink, 
  Phone, 
  Clock, 
  Compass, 
  Building2, 
  ShieldAlert,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

interface SedesViewProps {
  setActiveTab: (tab: TabType) => void;
}

export default function SedesView({ setActiveTab }: SedesViewProps) {
  const offices = [
    {
      id: 'surco',
      title: 'Sede Principal (Surco)',
      district: 'Santiago de Surco',
      address: 'Av. El Derby 250, Piso 12, Santiago de Surco, Lima 15023',
      gmapsUrl: 'https://maps.google.com/?q=Av.+El+Derby+250,+Santiago+de+Surco',
      reference: 'Centro Empresarial El Derby — Oficinas de Litigio Complejo',
      coordinates: 'LAT: -12.0964 / LON: -76.9691',
      description: 'Nuestra sede matriz de litigio complejo y defensa corporativa, ubicada en el corazón del centro financiero de El Derby. Diseñada para garantizar máxima confidencialidad, comodidad y seguridad estratégica para nuestras consultas empresariales e individuales de alta complejidad.',
      phone: '+51 987 654 321',
      hours: 'Lun a Vie: 9:00 AM - 6:00 PM',
      specialty: 'Derecho Penal Empresarial, Corrupción de Funcionarios y Casaciones Complejas.',
      landmark: 'A una cuadra de la Av. Manuel Olguín, frente al Hipódromo de Monterrico.'
    },
    {
      id: 'sjl',
      title: 'Sede Lima Este (SJL)',
      district: 'San Juan de Lurigancho',
      address: 'Av. Próceres de la Independencia 1540, San Juan de Lurigancho, Lima 15408',
      gmapsUrl: 'https://maps.google.com/?q=Av.+Proceres+de+la+Independencia+1540,+San+Juan+de+Lurigancho',
      reference: 'Oficina Lima Este — Frente a Estación de Tren Próceres',
      coordinates: 'LAT: -11.9863 / LON: -77.0012',
      description: 'Nuestra oficina descentralizada en Lima Este para respuesta penal de emergencia y asistencia inmediata ante citaciones de fiscalía y detenciones. Ubicación estratégica de fácil acceso para litigio local en todo el sector de San Juan de Lurigancho y distritos aledaños.',
      phone: '+51 999 123 456',
      hours: 'Lun a Vie: 9:00 AM - 6:00 PM',
      specialty: 'Guardia Penal de Emergencias, Delitos de Tránsito, Prisión Preventiva y Apelaciones de Juicio.',
      landmark: 'Cruces con Av. Tusilagos, a pasos de la Estación Los Jardines del Tren Eléctrico.'
    }
  ];

  return (
    <div className="animate-in fade-in duration-500 bg-brand-bg pb-16">
      
      {/* Premium Header Block */}
      <section className="bg-brand-primary text-white py-16 border-b border-brand-primary-light paper-grain relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="font-mono text-xs text-brand-accent uppercase tracking-widest font-bold bg-brand-primary-dark/60 px-3 py-1.5 border border-brand-accent/20 rounded-full inline-block">
            NUESTRAS OFICINAS FÍSICAS
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-widest text-brand-accent uppercase">
            NUESTRAS SEDES
          </h1>
          <p className="font-sans text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed text-center">
            Brindamos cobertura legal estratégica en Lima Metropolitana con dos sedes corporativas diseñadas para garantizar total privacidad, profesionalismo y accesibilidad para su defensa legal.
          </p>
          <div className="w-16 h-0.5 bg-brand-accent mx-auto mt-4" />
        </div>
      </section>

      {/* Side-by-Side Sede Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {offices.map((office) => (
            <div 
              key={office.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group border-t-4 border-t-brand-primary hover:border-t-brand-accent"
            >
              {/* Card Header & Content */}
              <div className="p-8 space-y-6">
                
                {/* District & Icon */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-brand-accent bg-brand-primary px-2.5 py-1 uppercase tracking-wider rounded">
                      {office.district}
                    </span>
                    <h2 className="font-display text-2xl font-black text-brand-primary tracking-wide uppercase mt-2">
                      {office.title}
                    </h2>
                  </div>
                  <div className="bg-brand-primary-dark/5 p-3 rounded-lg text-brand-primary group-hover:text-brand-accent transition-colors">
                    <Building2 className="w-6 h-6" />
                  </div>
                </div>

                {/* Subtitle / Description */}
                <p className="text-gray-600 text-sm leading-relaxed text-justify">
                  {office.description}
                </p>

                {/* Stylized Vector Mockup Map */}
                <div className="relative bg-brand-primary-dark text-white h-44 rounded-lg flex flex-col items-center justify-center overflow-hidden border border-brand-primary-light">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-brand-accent/5 rounded-full blur-xl" />
                  
                  <div className="relative z-10 text-center space-y-2 p-4">
                    <div className="inline-flex bg-brand-accent text-brand-primary rounded-full p-2 group-hover:scale-110 transition-transform">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <p className="font-mono text-[9px] text-brand-accent uppercase tracking-widest font-bold">
                      {office.coordinates}
                    </p>
                    <p className="text-xs text-gray-300 font-bold px-2">
                      {office.reference}
                    </p>
                  </div>
                </div>

                {/* Details list */}
                <div className="space-y-4 pt-2 border-t border-gray-100">
                  
                  {/* Address & Landmark */}
                  <div className="flex gap-3">
                    <MapPin className="w-4.5 h-4.5 text-brand-accent shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-700">
                      <span className="font-bold text-brand-primary block uppercase tracking-wider text-[10px]">DIRECCIÓN FÍSICA:</span>
                      <p className="mt-0.5 leading-relaxed">{office.address}</p>
                      <p className="text-gray-500 italic mt-1 font-sans text-[11px]">Ref: {office.landmark}</p>
                    </div>
                  </div>

                  {/* Specialty */}
                  <div className="flex gap-3">
                    <Compass className="w-4.5 h-4.5 text-brand-accent shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-700">
                      <span className="font-bold text-brand-primary block uppercase tracking-wider text-[10px]">ESPECIALIDAD PREDOMINANTE:</span>
                      <p className="mt-0.5 leading-relaxed text-gray-600 font-sans">{office.specialty}</p>
                    </div>
                  </div>

                  {/* Telephone & Hours */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="flex gap-2">
                      <Phone className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-brand-primary block uppercase text-[9px]">TELÉFONO DE ATENCIÓN:</span>
                        <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="text-brand-primary font-mono font-bold hover:underline">
                          {office.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Clock className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-brand-primary block uppercase text-[9px]">HORARIO COMERCIAL:</span>
                        <span className="text-gray-600 block">{office.hours}</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="bg-gray-50 p-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={office.gmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-widest py-3 border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-300 cursor-pointer text-center"
                >
                  <span>Ver en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => setActiveTab('contacto')}
                  className="flex-1 flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-widest py-3 bg-brand-primary text-brand-accent hover:bg-brand-primary-light hover:text-white transition-all duration-300 cursor-pointer shadow-md"
                >
                  <span>Solicitar Cita Aquí</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Shared Emergency Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-brand-primary-dark border border-brand-accent/40 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 paper-grain relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
          
          <div className="flex items-start gap-4 relative z-10">
            <div className="bg-brand-accent/10 text-brand-accent p-3.5 rounded-lg border border-brand-accent/20">
              <ShieldAlert className="w-8 h-8 shrink-0" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white">
                ¿Sufre una Urgencia Penal o Detención Arbitraria?
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm max-w-xl leading-relaxed">
                Nuestra guardia de litigación y excarcelación de emergencia opera las **24 horas, los 7 días de la semana**, incluyendo domingos y feriados nacionales.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('contacto')}
            className="w-full md:w-auto bg-brand-accent hover:bg-brand-accent-hover text-brand-primary font-display font-black text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300 shadow-xl cursor-pointer shrink-0 relative z-10"
          >
            Contactar Guardia Penal
          </button>
        </div>
      </section>

    </div>
  );
}
