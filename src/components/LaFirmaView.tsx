import React from 'react';
import { TabType } from '../types';
import { LAWYERS, IMAGES } from '../data';
import { Landmark, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

interface LaFirmaViewProps {
  setActiveTab: (tab: TabType) => void;
}

export default function LaFirmaView({ setActiveTab }: LaFirmaViewProps) {
  return (
    <div className="animate-in fade-in duration-500 bg-brand-bg">
      
      {/* Page Title Header Block (from Screen 1) */}
      <section className="bg-brand-primary text-center py-12 border-b border-brand-primary-light">
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-widest text-brand-accent uppercase">
          La Firma - Defensa Estratégica
        </h1>
      </section>

      {/* Main Content Layout Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Columns - Narrative */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Our History */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-1.5 h-8 bg-brand-accent inline-block shrink-0" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-widest text-brand-primary">
                  Nuestra Historia
                </h2>
              </div>
              
              <p className="font-sans text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
                MAGLA & ASOCIADOS nace con el propósito de brindar una defensa penal estratégica, técnica y especializada para personas, familias, empresarios y funcionarios involucrados en procesos penales de alta complejidad. A lo largo de nuestra trayectoria, hemos desarrollado una práctica orientada a la defensa en delitos sexuales, penal empresarial, corrupción de funcionarios, crimen organizado, prisión preventiva, apelaciones y procesos donde se encuentra en riesgo la libertad, el patrimonio y la reputación del investigado.
              </p>
            </div>

            {/* Quote block */}
            <div className="border-l-4 border-brand-accent pl-6 py-2 my-8">
              <p className="font-display italic text-lg sm:text-xl md:text-2xl text-brand-primary font-medium tracking-wide leading-relaxed">
                “No asumimos defensas genéricas. Construimos estrategias penales.”
              </p>
            </div>

            {/* Mision, Vision, Experiencia */}
            <div className="space-y-8">
              {/* Mission */}
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold tracking-widest uppercase text-brand-primary">
                  Misión
                </h3>
                <p className="font-sans text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
                  Brindar defensa penal estratégica, reservada y especializada a personas investigadas, acusadas o sentenciadas en procesos penales complejos, protegiendo su libertad, patrimonio, empresa, reputación y derechos fundamentales mediante una intervención jurídica seria, técnica y oportuna.
                </p>
              </div>

              {/* Vision */}
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold tracking-widest uppercase text-brand-primary">
                  Visión
                </h3>
                <p className="font-sans text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
                  Consolidarnos como una firma penal de referencia nacional en la defensa de casos complejos, reconocida por su especialización en delitos sexuales, penal empresarial, corrupción de funcionarios, crimen organizado y litigación penal estratégica.
                </p>
              </div>

              {/* Experiencia */}
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold tracking-widest uppercase text-brand-primary">
                  Experiencia
                </h3>
                <p className="font-sans text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
                  Nuestra experiencia se encuentra orientada al análisis de expedientes penales, construcción de teoría del caso, litigación estratégica, contradicción probatoria, revisión de pericias, audiencias de prisión preventiva, juicio oral, apelaciones y recursos impugnatorios.
                </p>
              </div>
            </div>

          </div>

          {/* Right Columns - Black and White Office Photo */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Delicate Gold corner indicators */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-brand-accent pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-brand-accent pointer-events-none" />
              
              <div className="bg-white border border-gray-200 p-4 shadow-xl">
                <img
                  src={IMAGES.officeMeetingRoom}
                  alt="Instalaciones de Magla & Asociados"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover grayscale contrast-115 rounded-sm"
                />
                <div className="mt-3 text-center">
                  <span className="font-mono text-[10px] tracking-widest text-gray-400 uppercase">
                    Sala de Acuerdos Estratégicos — Sede Surco
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Liderazgo Legal Section */}
      <section className="bg-brand-primary/5 py-16 lg:py-24 border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Centered header with double side-lines */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-4">
              <div className="w-12 h-0.5 bg-brand-accent" />
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-widest text-brand-primary">
                LIDERAZGO LEGAL
              </h2>
              <div className="w-12 h-0.5 bg-brand-accent" />
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold uppercase tracking-wider">
              Nuestros Socios y Especialistas Principales
            </p>
          </div>

          {/* Lawyers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {LAWYERS.map((lawyer) => (
              <div
                key={lawyer.id}
                className="bg-brand-primary border-t-4 border-brand-accent p-6 flex flex-col justify-between text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group"
              >
                <div>
                  {/* Image container with gold border frame */}
                  <div className="relative mb-6 overflow-hidden border border-brand-accent/50 bg-brand-primary-dark">
                    <img
                      src={lawyer.image}
                      alt={lawyer.name}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-square object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply group-hover:opacity-0 transition-opacity" />
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-brand-accent mb-1">
                    {lawyer.name}
                  </h3>
                  <span className="block font-sans text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                    {lawyer.role}
                  </span>
                  
                  <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {lawyer.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-primary-light flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-mono">Confidencialidad 100%</span>
                  <span className="text-brand-accent font-semibold tracking-wider group-hover:underline">Vanguard Def.</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Call to Action Bar (from Screen 1) */}
      <section className="bg-brand-primary text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-wide uppercase text-white text-center sm:text-left">
              ¿Requiere una evaluación de su caso?
            </h2>
            <button
              onClick={() => setActiveTab('sedes')}
              className="bg-[#e5c276] hover:bg-[#d6b469] text-brand-primary font-display font-bold text-xs uppercase tracking-widest px-8 py-4 shadow-md transition-all duration-300 cursor-pointer w-full sm:w-auto text-center"
            >
              Contactar a un abogado
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
