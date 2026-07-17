import React, { useState, useEffect, useRef } from 'react';
import { TabType, ServiceArea } from '../types';
import { SERVICE_AREAS } from '../data';
import { 
  Shield, 
  Briefcase, 
  Landmark, 
  Lock, 
  ArrowRight, 
  CheckCircle,
  FileText,
  Search,
  Check
} from 'lucide-react';

interface ServiciosViewProps {
  setActiveTab: (tab: TabType) => void;
  selectedServiceId: string | null;
  setSelectedServiceId: (id: string | null) => void;
}

export default function ServiciosView({ 
  setActiveTab, 
  selectedServiceId, 
  setSelectedServiceId 
}: ServiciosViewProps) {
  
  const [filter, setFilter] = useState<string>('todos');
  const cardsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    if (selectedServiceId) {
      setFilter(selectedServiceId);
      // Auto-scroll to selected card
      setTimeout(() => {
        const element = cardsRef.current[selectedServiceId];
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, [selectedServiceId]);

  const getIconComponent = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'Lock': return <Lock className={className} />;
      default: return <Shield className={className} />;
    }
  };

  const filteredAreas = filter === 'todos' 
    ? SERVICE_AREAS 
    : SERVICE_AREAS.filter(area => area.id === filter);

  return (
    <div className="animate-in fade-in duration-500 bg-brand-bg pb-16">
      
      {/* Page Header (Matching Screen 3) */}
      <section className="bg-brand-primary text-white py-16 border-b border-brand-primary-light paper-grain relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="border-l-4 border-brand-accent pl-6 space-y-4 max-w-4xl">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-widest text-brand-accent uppercase leading-tight">
              Áreas de Defensa Estratégica
            </h1>
            <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed text-justify">
              Representación legal especializada para casos de alta complejidad. Nuestra firma garantiza confidencialidad absoluta, rigor analítico y una defensa impenetrable diseñada para salvaguardar su libertad, reputación y patrimonio.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-gray-200 pb-6">
          <button
            onClick={() => { setFilter('todos'); setSelectedServiceId(null); }}
            className={`px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
              filter === 'todos' 
                ? 'bg-brand-primary text-brand-accent shadow-md' 
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Todos los servicios
          </button>
          
          {SERVICE_AREAS.map((area) => (
            <button
              key={area.id}
              onClick={() => { setFilter(area.id); setSelectedServiceId(null); }}
              className={`px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                filter === area.id 
                  ? 'bg-brand-primary text-brand-accent shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {area.title}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid (Layout from Screen 3) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredAreas.map((area) => {
            const isHighlighted = selectedServiceId === area.id;
            return (
              <div
                key={area.id}
                ref={(el) => { cardsRef.current[area.id] = el; }}
                className={`bg-brand-primary text-white p-8 rounded-lg flex flex-col justify-between transition-all duration-300 shadow-xl border-t-4 ${
                  isHighlighted 
                    ? 'border-brand-accent scale-[1.01] ring-2 ring-brand-accent shadow-gold-glow' 
                    : 'border-transparent'
                }`}
              >
                <div>
                  {/* Card Title & Icon */}
                  <div className="flex justify-between items-center mb-6 pb-4 border-b border-brand-primary-light">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-brand-accent">
                      {area.title}
                    </h2>
                    <div className="p-3 bg-brand-primary-dark/80 rounded border border-brand-primary-light">
                      {getIconComponent(area.icon, 'w-6 h-6 text-brand-accent')}
                    </div>
                  </div>

                  {/* Description Narrative */}
                  <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed mb-8 text-justify">
                    {area.fullDesc}
                  </p>

                  {/* Grid of details: Casos vs Pericias */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    
                    {/* Cases List */}
                    <div className="space-y-4">
                      <h3 className="font-display text-xs font-bold tracking-widest text-brand-accent uppercase border-b border-brand-primary-light pb-2">
                        Casos Comprendidos
                      </h3>
                      <ul className="space-y-2">
                        {area.cases.map((c, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                            <span className="text-brand-accent text-sm mt-0.5 shrink-0">—</span>
                            <span className="font-sans leading-relaxed">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pericias List */}
                    <div className="space-y-4">
                      <h3 className="font-display text-xs font-bold tracking-widest text-brand-accent uppercase border-b border-brand-primary-light pb-2">
                        Pericias Estratégicas
                      </h3>
                      <ul className="space-y-2">
                        {area.pericias.map((p, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                            <span className="text-brand-accent text-sm mt-0.5 shrink-0">—</span>
                            <span className="font-sans leading-relaxed">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>

                {/* Consultation trigger button */}
                <div className="mt-8 pt-6 border-t border-brand-primary-light">
                  <button
                    onClick={() => {
                      setActiveTab('sedes');
                      // Scroll to top of Sedes
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full flex items-center justify-between bg-brand-accent hover:bg-brand-accent-hover text-brand-primary font-display font-bold text-xs uppercase tracking-widest px-6 py-4.5 transition-all duration-300 cursor-pointer shadow-md"
                  >
                    <span>Solicitar evaluación penal reservada</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
