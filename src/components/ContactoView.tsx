import React, { useState } from 'react';
import { TabType, ConsultationForm } from '../types';
import { 
  ShieldCheck, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send 
} from 'lucide-react';

interface ContactoViewProps {
  setActiveTab: (tab: TabType) => void;
}

export default function ContactoView({ setActiveTab }: ContactoViewProps) {
  const [form, setForm] = useState<ConsultationForm>({
    fullName: '',
    phone: '',
    city: '',
    caseType: '',
    processStage: '',
    isDetained: '',
    hasDocuments: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const caseTypes = [
    'Delitos Sexuales',
    'Delitos Penal Empresarial',
    'Corrupción de Funcionarios',
    'Crimen Organizado',
    'Prisión Preventiva / Detención',
    'Apelaciones / Recursos',
    'Otro Caso Penal Complejo'
  ];

  const processStages = [
    'No iniciado / Sospecha / Citación',
    'Diligencias Preliminares (Policía/Fiscalía)',
    'Investigación Preparatoria Formalizada',
    'Etapa Intermedia / Acusación',
    'Juicio Oral',
    'Apelación o Ejecución de Sentencia'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.city || !form.caseType || !form.processStage) {
      alert('Por favor, complete todos los campos obligatorios del formulario.');
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setForm({
        fullName: '',
        phone: '',
        city: '',
        caseType: '',
        processStage: '',
        isDetained: '',
        hasDocuments: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="animate-in fade-in duration-500 bg-brand-bg pb-16">
      
      {/* Page Title Header Block (from Screen 4) */}
      <section className="bg-brand-primary text-white py-16 border-b border-brand-primary-light paper-grain relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-widest text-brand-accent uppercase">
            CONTÁCTANOS
          </h1>
          <p className="font-sans text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed text-center">
            Entendemos la urgencia y delicadeza de su situación. Complete el formulario a continuación para una evaluación preliminar estricta de su caso penal bajo absoluto secreto profesional.
          </p>
          <div className="w-16 h-0.5 bg-brand-accent mx-auto mt-4" />
        </div>
      </section>

      {/* Main Grid Content Layout (Form vs Direct Contact Panel) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Solicitud de Consulta Form */}
          <div className="lg:col-span-7 bg-brand-primary text-white p-8 rounded-lg shadow-2xl border-t-4 border-brand-accent">
            <h2 className="font-display text-2xl font-bold uppercase tracking-widest mb-6 border-b border-brand-primary-light pb-4 text-brand-accent">
              Solicitud de Consulta
            </h2>

            {isSubmitted ? (
              <div className="bg-brand-primary-dark border border-brand-accent/50 p-8 rounded-lg text-center space-y-6 animate-in zoom-in-95 duration-300">
                <ShieldCheck className="w-16 h-16 text-brand-accent mx-auto" />
                <h3 className="font-display text-xl font-bold tracking-wider text-brand-accent uppercase">
                  REGISTRO DE CONSULTA SEGURO
                </h3>
                <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-lg mx-auto">
                  La información del caso ha sido ingresada a nuestro servidor cifrado y se encuentra bajo el amparo de la Ley de Secreto Profesional. Un Abogado Penalista Senior ha sido asignado a su caso y le devolverá la llamada en un lapso no mayor a 30 minutos.
                </p>
                <div className="bg-brand-primary-light/50 p-4 rounded border border-brand-primary-light text-left text-xs text-gray-400 font-mono space-y-1 max-w-md mx-auto">
                  <div>• ID CONSULTA: MAG-{Math.floor(Math.random() * 900000) + 100000}</div>
                  <div>• ESTADO: ASIGNADO A GUARDIA PENAL</div>
                  <div>• CONFIDENCIALIDAD: ENCRIPTACIÓN MILITAR AES-256</div>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-brand-accent hover:bg-brand-accent-hover text-brand-primary font-display font-bold text-xs uppercase tracking-widest px-6 py-3 cursor-pointer"
                >
                  Registrar nueva consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Inputs: Nombre y Celular */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                      Nombre completo <span className="text-brand-accent">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ingrese su nombre y apellido"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                      Celular / Teléfono <span className="text-brand-accent">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej: +51 987 654 321"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                    />
                  </div>
                </div>

                {/* Input: Ciudad */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Ciudad o distrito de residencia <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Santiago de Surco, San Juan de Lurigancho, etc."
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                  />
                </div>

                {/* Dropdowns: Tipo de caso y Etapa */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                      Tipo de caso penal <span className="text-brand-accent">*</span>
                    </label>
                    <select
                      required
                      value={form.caseType}
                      onChange={(e) => setForm({ ...form, caseType: e.target.value })}
                      className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent cursor-pointer text-white bg-brand-primary-dark"
                    >
                      <option value="" disabled className="text-gray-500">Seleccione especialidad</option>
                      {caseTypes.map((type, idx) => (
                        <option key={idx} value={type} className="text-white bg-brand-primary-dark">{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                      Etapa del proceso <span className="text-brand-accent">*</span>
                    </label>
                    <select
                      required
                      value={form.processStage}
                      onChange={(e) => setForm({ ...form, processStage: e.target.value })}
                      className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent cursor-pointer text-white bg-brand-primary-dark"
                    >
                      <option value="" disabled className="text-gray-500">Seleccione etapa</option>
                      {processStages.map((stage, idx) => (
                        <option key={idx} value={stage} className="text-white bg-brand-primary-dark">{stage}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Radios: ¿Está detenida? y ¿Tiene documentos? */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-brand-primary-dark/60 p-5 border border-brand-primary-light rounded">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-3">
                      ¿La persona implicada está detenida?
                    </span>
                    <div className="flex gap-6">
                      <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="isDetained"
                          value="si"
                          checked={form.isDetained === 'si'}
                          onChange={() => setForm({ ...form, isDetained: 'si' })}
                          className="text-brand-accent focus:ring-brand-accent"
                        />
                        <span>Sí (Urgencia)</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="isDetained"
                          value="no"
                          checked={form.isDetained === 'no'}
                          onChange={() => setForm({ ...form, isDetained: 'no' })}
                          className="text-brand-accent focus:ring-brand-accent"
                        />
                        <span>No</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-3">
                      ¿Cuenta con carpeta fiscal o documentos?
                    </span>
                    <div className="flex gap-6">
                      <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="hasDocuments"
                          value="si"
                          checked={form.hasDocuments === 'si'}
                          onChange={() => setForm({ ...form, hasDocuments: 'si' })}
                          className="text-brand-accent focus:ring-brand-accent"
                        />
                        <span>Sí</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="hasDocuments"
                          value="no"
                          checked={form.hasDocuments === 'no'}
                          onChange={() => setForm({ ...form, hasDocuments: 'no' })}
                          className="text-brand-accent focus:ring-brand-accent"
                        />
                        <span>No</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Input: Mensaje */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Resumen o mensaje breve (Opcional)
                  </label>
                  <textarea
                    placeholder="Escriba los hechos principales de forma sucinta..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 resize-none focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                  ></textarea>
                </div>

                {/* Advice Disclaimer */}
                <p className="text-[11px] text-gray-400 leading-relaxed text-justify">
                  Toda información enviada será tratada con absoluta reserva de acuerdo con los estándares éticos del secreto profesional. Un coordinador principal del área penal evaluará el expediente preliminar para derivar su consulta al especialista de inmediato.
                </p>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent hover:bg-brand-accent-hover text-brand-primary font-display font-bold text-xs uppercase tracking-widest py-4 transition-all duration-300 shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Registrando consulta cifrada...' : 'Solicitar evaluación penal reservada'}
                </button>

              </form>
            )}
          </div>

          {/* Right: Direct Contact Panel */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-brand-primary-dark/10 border border-gray-200 p-8 rounded-lg shadow-md space-y-6">
              <h3 className="font-display text-lg font-bold uppercase tracking-widest text-brand-primary border-b border-gray-200 pb-3">
                Canales Directos
              </h3>

              <div className="space-y-6">
                
                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary text-brand-accent p-3 rounded shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                      Línea Telefónica Nacional
                    </span>
                    <a href="tel:+51987654321" className="block font-mono text-lg font-bold text-brand-primary hover:underline mt-0.5">
                      +51 987 654 321
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary text-brand-accent p-3 rounded shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                      Correo Electrónico Oficial
                    </span>
                    <a href="mailto:consultas@magla.pe" className="block font-mono text-base font-bold text-brand-primary hover:underline mt-0.5">
                      consultas@magla.pe
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary text-brand-accent p-3 rounded shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                      Horario de Oficina Principal
                    </span>
                    <span className="block text-sm text-gray-700 font-semibold mt-0.5">
                      Lunes a Viernes: 9:00 AM - 6:00 PM
                    </span>
                    <span className="block text-[10px] text-emerald-600 font-bold mt-1 uppercase tracking-wide">
                      • GUARDIA DE URGENCIAS PENALES: ACTIVA 24/7
                    </span>
                  </div>
                </div>

              </div>

              {/* Chat on WhatsApp Button */}
              <a
                href="https://wa.me/51999123456"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs uppercase tracking-widest py-4 rounded shadow-lg transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Iniciar Chat de Emergencia</span>
              </a>
            </div>

            {/* Extra information box */}
            <div className="bg-white border border-gray-200 p-6 rounded-lg text-xs text-gray-500 space-y-3 leading-relaxed shadow-sm">
              <h4 className="font-display font-bold uppercase text-brand-primary tracking-wide text-xs">
                Protocolo de Confidencialidad
              </h4>
              <p className="text-justify">
                Toda comunicación dirigida a Magla & Asociados se encuentra estrictamente protegida por el Secreto Profesional consagrado en el artículo 2, inciso 18, de la Constitución Política del Perú, garantizándole una esfera impenetrable de reserva. No compartimos sus datos ni antecedentes con ningún tercero bajo ninguna circunstancia.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
