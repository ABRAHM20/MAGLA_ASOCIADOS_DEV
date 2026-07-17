import React, { useState } from 'react';
import { QuickContactForm, TabType } from '../types';
import { Mail, Phone, MapPin, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [formData, setFormData] = useState<QuickContactForm>({
    fullName: '',
    phone: '',
    shortDesc: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert('Por favor, complete su nombre y número telefónico.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ fullName: '', phone: '', shortDesc: '' });
    }, 1200);
  };

  return (
    <footer className="bg-brand-primary text-white border-t border-brand-primary-light paper-grain relative pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 pb-12 border-b border-brand-primary-light">
          
          {/* Quick Contact Form */}
          <div className="bg-brand-primary-dark/40 p-6 border border-brand-primary-light rounded shadow-inner">
            <h3 className="font-display text-lg font-bold tracking-widest uppercase mb-4 text-brand-accent flex items-center gap-2">
              <Mail className="w-5 h-5 text-brand-accent" />
              Contáctenos
            </h3>
            
            {isSubmitted ? (
              <div className="bg-brand-primary-light/50 border border-brand-accent/30 p-4 rounded text-center animate-in fade-in duration-300">
                <ShieldCheck className="w-12 h-12 text-brand-accent mx-auto mb-3" />
                <p className="font-display text-sm font-bold tracking-wide uppercase text-brand-accent">
                  CONFIDENCIALIDAD GARANTIZADA
                </p>
                <p className="text-xs text-gray-300 mt-2">
                  Su mensaje ha sido encriptado y enviado con éxito. Un especialista de guardia se contactará a la brevedad.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-xs font-bold text-brand-accent underline hover:text-white cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="footer-name" className="sr-only">Nombre completo</label>
                  <input
                    id="footer-name"
                    type="text"
                    placeholder="Nombre completo"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-400 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                  />
                </div>
                
                <div>
                  <label htmlFor="footer-phone" className="sr-only">Teléfono</label>
                  <input
                    id="footer-phone"
                    type="tel"
                    placeholder="Teléfono / Celular"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-400 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                  />
                </div>
                
                <div>
                  <label htmlFor="footer-desc" className="sr-only">Breve descripción del caso</label>
                  <textarea
                    id="footer-desc"
                    placeholder="Breve descripción del caso (Opcional)"
                    rows={3}
                    value={formData.shortDesc}
                    onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
                    className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-400 resize-none focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent hover:bg-brand-accent-hover text-brand-primary font-display font-bold text-xs uppercase tracking-widest py-3 transition-all duration-300 shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Enviando...' : 'Solicitar evaluación'}
                </button>
              </form>
            )}
          </div>

          {/* Emergency Panel */}
          <div className="bg-brand-primary-dark/40 p-6 border border-brand-primary-light rounded shadow-inner flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-bold tracking-widest uppercase mb-4 text-brand-accent flex items-center gap-2">
                <span className="text-red-500 animate-pulse text-xl">★</span>
                Urgencias 24/7
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                Si usted o un familiar ha sido detenido o está sufriendo un allanamiento fiscal, comuníquese de inmediato. Atendemos emergencias penales de forma ininterrumpida.
              </p>
            </div>
            
            <a
              href="https://wa.me/51999123456"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded transition-all duration-300 group shadow-md"
            >
              <div className="bg-white/10 p-2.5 rounded-full">
                <MessageCircle className="w-8 h-8 text-white fill-current" />
              </div>
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-emerald-100">
                  WhatsApp Directo
                </span>
                <span className="block font-mono text-lg font-bold tracking-wider">
                  +51 999 123 456
                </span>
                <span className="block text-[10px] text-emerald-200 mt-0.5">
                  Atención Inmediata de Guardia
                </span>
              </div>
            </a>
          </div>

          {/* Sede Panel */}
          <div className="bg-brand-primary-dark/40 p-6 border border-brand-primary-light rounded shadow-inner flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-bold tracking-widest uppercase mb-4 text-brand-accent flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-accent" />
                Nuestras Sedes
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-2.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-brand-accent mt-1.5 shrink-0" />
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase tracking-wide text-white">
                      Sede Principal - Surco
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Av. El Derby 250, Piso 12, Santiago de Surco, Lima 15023
                    </p>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-brand-accent mt-1.5 shrink-0" />
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase tracking-wide text-white">
                      Sede Lima Este - SJL
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Av. Próceres de la Independencia 1540, San Juan de Lurigancho
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('sedes')}
              className="mt-6 flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-widest py-2.5 border border-brand-accent/50 text-brand-accent hover:border-brand-accent hover:text-white bg-transparent transition-all duration-300 cursor-pointer"
            >
              <span>Ver todas las sedes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Legal Commitment / Disclaimer */}
          <div className="bg-brand-primary-dark/40 p-6 border border-brand-primary-light rounded shadow-inner flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-bold tracking-widest uppercase mb-4 text-brand-accent flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-accent" />
                Aviso de reserva
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Toda información compartida con nuestra firma está protegida por el estricto secreto profesional abogado-cliente desde el primer contacto, incluso si no se concreta la contratación de servicios. Operamos bajo rigurosos protocolos internacionales de confidencialidad y resguardo de la información.
              </p>
            </div>
            
            <div className="mt-6 border-t border-brand-primary-light pt-4 flex items-center gap-3">
              <ShieldCheck className="w-10 h-10 text-brand-accent/70 shrink-0" />
              <div>
                <span className="block text-[10px] uppercase font-bold tracking-wider text-brand-accent">
                  Estándar de Seguridad
                </span>
                <span className="block text-xs text-gray-400 font-semibold leading-tight">
                  Protección de Privacidad Cifrada
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-gray-400 text-xs gap-4">
          <div className="text-center sm:text-left">
            <p className="font-display font-medium tracking-wide uppercase text-gray-500 text-[10px]">
              Vanguard Defense / Magla Sovereign System
            </p>
            <p className="mt-1">
              © 2026 MAGLA & ASOCIADOS. Todos los derechos reservados.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <button
              onClick={() => {
                alert('Aviso de Privacidad: En cumplimiento de la Ley de Protección de Datos Personales, Magla & Asociados garantiza el resguardo de la información suministrada en nuestro portal web.');
              }}
              className="hover:text-white transition-colors duration-200 cursor-pointer text-left focus:outline-none"
            >
              Aviso de Privacidad
            </button>
            <button
              onClick={() => {
                alert('Términos de Servicio: El uso de este sitio web es netamente informativo. Las comunicaciones enviadas no establecen una relación formal abogado-cliente hasta la suscripción del convenio de servicios profesionales.');
              }}
              className="hover:text-white transition-colors duration-200 cursor-pointer text-left focus:outline-none"
            >
              Términos de Servicio
            </button>
            <button
              onClick={() => {
                alert('Reserva de Derechos: Queda prohibida la reproducción parcial o total del material del portal sin previa autorización por escrito de Magla & Asociados.');
              }}
              className="hover:text-white transition-colors duration-200 cursor-pointer text-left focus:outline-none"
            >
              Reserva de Derechos
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
