import React from 'react';
import { TabType } from '../types';
import { SERVICE_AREAS, IMAGES } from '../data';
import { 
  Shield, 
  Briefcase, 
  Landmark, 
  Lock, 
  Download, 
  ArrowRight, 
  Award, 
  Eye, 
  Gavel, 
  Users, 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: TabType) => void;
  setSelectedServiceId: (id: string | null) => void;
}

export default function HomeView({ setActiveTab, setSelectedServiceId }: HomeViewProps) {
  
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'Lock': return <Lock className={className} />;
      default: return <Shield className={className} />;
    }
  };

  const handleServiceClick = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveTab('servicios');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadBrochure = () => {
    // Simulated download of legal brochure dossier
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', 'Dossier_Magla_Asociados.pdf');
    alert('Simulación de descarga: El brochure corporativo de Magla & Asociados ha sido generado con éxito. (Dossier_Magla_Asociados.pdf)');
  };

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 1. Immersive Hero Section */}
      <section className="bg-brand-primary text-white border-b border-brand-primary-light paper-grain relative py-20 lg:py-28 overflow-hidden">
        {/* Subtle decorative mesh overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#d6b469_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/30 px-4 py-2 mb-8 rounded-full">
            <Shield className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            <span className="font-sans text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-accent">
              Firma Legal Especializada
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white max-w-5xl mx-auto leading-tight">
            Defensa Penal Estratégica para <br className="hidden md:block" />
            <span className="text-brand-accent">casos graves y de alta complejidad</span>
          </h1>

          {/* Subtext */}
          <p className="font-sans text-base sm:text-lg md:text-xl text-gray-300 font-normal max-w-3xl mx-auto mt-6 leading-relaxed">
            Defendemos su libertad, patrimonio, empresa y reputación con estrategia, experiencia y absoluta reserva.
          </p>

          {/* Action Button Triggers */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => setActiveTab('contacto')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#e5c276] hover:bg-[#d6b469] text-brand-primary font-display font-bold text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300 shadow-lg cursor-pointer"
            >
              <Lock className="w-4 h-4 shrink-0" />
              <span>Consulta reservada</span>
            </button>

            <a
              href="https://wa.me/51999123456"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 border border-brand-accent text-brand-accent font-display font-bold text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300 cursor-pointer"
            >
              <span>Tengo un familiar detenido</span>
            </a>

            <button
              onClick={() => setActiveTab('contacto')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 border border-white/20 text-white font-display font-bold text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300 cursor-pointer"
            >
              <span>Evaluar mi caso penal</span>
            </button>
          </div>

        </div>
      </section>


      {/* 2. Brochure/Dossier Section */}
      <section className="bg-white py-16 lg:py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="w-12 h-1 bg-brand-accent" />
              
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-brand-primary">
                Conozca nuestra firma y <br />
                áreas de defensa penal
              </h2>
              
              <p className="font-sans text-gray-600 leading-relaxed text-sm sm:text-base">
                Descargue nuestro dossier corporativo para comprender nuestra metodología de trabajo de alto nivel, casos de éxito emblemáticos archivados en etapas preliminares, y el perfil técnico de nuestros abogados asociados especialistas en litigio penal de alta complejidad.
              </p>
              
              <button
                onClick={handleDownloadBrochure}
                className="inline-flex items-center gap-3 bg-brand-primary hover:bg-brand-primary-light text-white font-display font-bold text-xs uppercase tracking-widest px-8 py-4 shadow-md transition-all duration-300 cursor-pointer"
              >
                <Download className="w-4 h-4 text-brand-accent" />
                <span>Descargar brochure</span>
              </button>
            </div>

            {/* Right Booklet Mockup Image */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative group max-w-md w-full">
                {/* Visual shadow effect */}
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-accent/20 to-brand-primary/10 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000" />
                
                <div className="relative bg-gray-50 border border-gray-200/60 shadow-2xl p-6 rounded-lg transition-transform duration-500 group-hover:scale-[1.02]">
                  <img
                    src={IMAGES.lawBookMockup}
                    alt="Magla & Asociados Dossier Corporativo"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover rounded shadow-md border border-gray-100"
                  />
                  
                  {/* Floating Gold emblem badge */}
                  <div className="absolute bottom-10 right-10 bg-brand-primary/95 border border-brand-accent text-brand-accent text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 shadow-xl flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Dossier Oficial</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. Areas de Servicio Section */}
      <section className="bg-brand-dark-bg text-white py-16 lg:py-24 relative overflow-hidden">
        {/* Pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center space-y-3 mb-16">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-accent">
              Especialidades
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight">
              Áreas de servicio
            </h2>
            <div className="w-16 h-0.5 bg-brand-accent mx-auto" />
          </div>

          {/* Grid Layout of Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.id}
                className="bg-brand-dark-card hover:bg-brand-primary-light border border-brand-primary-light hover:border-brand-accent/50 p-8 rounded transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="bg-brand-primary/80 border border-brand-primary-light p-3.5 rounded inline-block mb-6 group-hover:border-brand-accent/30 transition-colors">
                    {getIcon(area.icon, 'w-6 h-6 text-brand-accent')}
                  </div>
                  
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white mb-3">
                    {area.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans mb-6">
                    {area.shortDesc}
                  </p>
                </div>

                <button
                  onClick={() => handleServiceClick(area.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white group-hover:translate-x-1 transition-all text-left focus:outline-none cursor-pointer"
                >
                  <span>Saber más</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 4. Differentiators Section */}
      <section className="bg-brand-bg py-16 lg:py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section title */}
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-widest text-center text-brand-primary mb-12">
            Por qué elegir MAGLA & ASOCIADOS
          </h2>

          {/* Value cards row */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white border border-gray-200/70 p-6 text-center flex flex-col items-center justify-center rounded shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-bg border border-gray-100 p-3 rounded-full mb-4">
                <ShieldCheck className="w-6 h-6 text-[#755b18]" />
              </div>
              <h3 className="font-sans text-xs sm:text-sm font-bold tracking-wider text-gray-800 uppercase">
                Reserva Absoluta
              </h3>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-gray-200/70 p-6 text-center flex flex-col items-center justify-center rounded shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-bg border border-gray-100 p-3 rounded-full mb-4">
                <Award className="w-6 h-6 text-[#755b18]" />
              </div>
              <h3 className="font-sans text-xs sm:text-sm font-bold tracking-wider text-gray-800 uppercase">
                Alta Especialización
              </h3>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-gray-200/70 p-6 text-center flex flex-col items-center justify-center rounded shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-bg border border-gray-100 p-3 rounded-full mb-4">
                <Eye className="w-6 h-6 text-[#755b18]" />
              </div>
              <h3 className="font-sans text-xs sm:text-sm font-bold tracking-wider text-gray-800 uppercase">
                Estrategia Preventiva
              </h3>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-gray-200/70 p-6 text-center flex flex-col items-center justify-center rounded shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-bg border border-gray-100 p-3 rounded-full mb-4">
                <Gavel className="w-6 h-6 text-[#755b18]" />
              </div>
              <h3 className="font-sans text-xs sm:text-sm font-bold tracking-wider text-gray-800 uppercase">
                Litigio de Alto Impacto
              </h3>
            </div>

            {/* Card 5 */}
            <div className="bg-white border border-gray-200/70 p-6 text-center flex flex-col items-center justify-center col-span-2 lg:col-span-1 rounded shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-bg border border-gray-100 p-3 rounded-full mb-4">
                <Users className="w-6 h-6 text-[#755b18]" />
              </div>
              <h3 className="font-sans text-xs sm:text-sm font-bold tracking-wider text-gray-800 uppercase">
                Atención Personalizada
              </h3>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
