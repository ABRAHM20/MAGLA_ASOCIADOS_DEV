import React, { useState } from 'react';
import { TabType, CareerOpening } from '../types';
import { CAREER_OPENINGS, LAWYERS, SERVICE_AREAS } from '../data';
import { 
  Briefcase, 
  GraduationCap, 
  ChevronDown, 
  ChevronUp, 
  FileUp, 
  Send, 
  CheckCircle,
  Users,
  Scale,
  Fingerprint,
  FileText,
  ShieldCheck,
  UserCheck,
  BookOpen,
  Binary,
  BrainCircuit,
  ClipboardList,
  Building,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Path definitions for newly generated professional assets
const IMAGES_EXTENDED = {
  coordinatorSofia: '/src/assets/images/coordinator_sofia_1783721275807.jpg',
  peritoMendoza: '/src/assets/images/perito_mendoza_1783721300040.jpg',
  peritoClara: '/src/assets/images/perito_clara_1783721310308.jpg'
};

type SubTabType = 'equipo' | 'practicas' | 'peritos' | 'carreras';

export default function TalentoView() {
  const [activeSubTab, setActiveSubTab] = useState<SubTabType>('equipo');
  const [expandedPositionId, setExpandedPositionId] = useState<string | null>('abogado-litigante');
  const [expandedPracticeId, setExpandedPracticeId] = useState<string | null>('delitos-sexuales');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: 'abogado-litigante',
    cvFile: null as File | null,
    cvFileName: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleExpandPosition = (id: string) => {
    setExpandedPositionId(expandedPositionId === id ? null : id);
  };

  const toggleExpandPractice = (id: string) => {
    setExpandedPracticeId(expandedPracticeId === id ? null : id);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({
        ...formData,
        cvFile: file,
        cvFileName: file.name
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Por favor, complete sus datos principales.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        position: 'abogado-litigante',
        cvFile: null,
        cvFileName: '',
        message: ''
      });
    }, 1500);
  };

  // Coordinators details (representing professional structures)
  const coordinators = [
    {
      name: 'DRA. SOFÍA VALENZUELA',
      role: 'Coordinadora Jurídica de Litigio Penal',
      image: IMAGES_EXTENDED.coordinatorSofia,
      credentials: 'Colegiada en el Ilustre Colegio de Abogados de Lima (CAL)',
      vision: '“Un puente inquebrantable entre el patrocinado, los peritos forenses y el pool de litigantes. Mi objetivo es asegurar que cada expediente cuente con una estrategia documentaria impecable y un soporte logístico inmediato, respondiendo ante crisis procesales las 24 horas del día.”',
      tasks: [
        'Organización preliminar de carpetas fiscales complejas.',
        'Enlace prioritario con clientes en situaciones de detención de emergencia.',
        'Supervisión técnica de plazos y presentaciones ante juzgados colegiados.'
      ]
    }
  ];

  // Forensic experts/allies (allied peritos)
  const peritos = [
    {
      name: 'DR. ROBERTO MENDOZA',
      role: 'Perito Contable - Financiero Forense',
      image: IMAGES_EXTENDED.peritoMendoza,
      credentials: 'Ex-auditor de la SBS y Perito adscrito a la Corte Superior de Justicia',
      specialty: 'Investigación de Trazabilidad, Auditorías Forenses y Lavado de Activos',
      description: 'Especializado en deconstruir tesis fiscales de desbalance patrimonial aparente. Cuenta con más de 18 años de experiencia estructurando informes técnicos que justifican el flujo lícito de fondos y desvirtúan operaciones sospechosas en delitos de cuello blanco.',
      contributions: [
        'Análisis forense de estados financieros, libros contables y cuentas bancarias.',
        'Sustentación científica de flujos financieros lícitos en Juicios Orales.',
        'Detección de incongruencias y sesgos en las pericias oficiales fiscales.'
      ]
    },
    {
      name: 'DRA. CLARA FUENTES',
      role: 'Perito Psicóloga Forense de Parte',
      image: IMAGES_EXTENDED.peritoClara,
      credentials: 'Magíster en Psicología Forense y Criminología — Especialista en Gesell',
      specialty: 'Evaluación de Credibilidad del Testimonio y Psicopatología Forense',
      description: 'Líder en el análisis metodológico de la prueba testimonial. Su labor se centra en evaluar el rigor técnico, consistencia y eventual inducción en declaraciones testimoniales y Cámara Gesell para prevenir condenas basadas en falsas memorias u relatos inconsistentes.',
      contributions: [
        'Análisis de credibilidad de testimonios bajo protocolos internacionales (CBCA/SVA).',
        'Evaluaciones psicológicas forenses de parte con rigor científico estricto.',
        'Asesoramiento técnico para contrainterrogatorios de psicólogos fiscales en juicio.'
      ]
    }
  ];

  return (
    <div className="animate-in fade-in duration-500 bg-brand-bg pb-16">
      
      {/* Title Header Block */}
      <section className="bg-brand-primary text-white py-16 border-b border-brand-primary-light paper-grain relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="font-mono text-xs text-brand-accent uppercase tracking-widest font-bold bg-brand-primary-dark/60 px-3 py-1.5 border border-brand-accent/20 rounded-full inline-block">
            NUESTRA FUERZA PROFESIONAL
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-widest text-brand-accent uppercase">
            NUESTRO TALENTO Y PRÁCTICA
          </h1>
          <p className="font-sans text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed text-center">
            Conozca a nuestros defensores de élite, coordinadores de guardia, áreas de especialización estricta y peritos científicos aliados.
          </p>
          <div className="w-16 h-0.5 bg-brand-accent mx-auto mt-4" />
        </div>
      </section>

      {/* Sub-Tabs Selector Menu */}
      <section className="bg-brand-primary-dark border-b border-brand-primary-light sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap -mb-px justify-center md:justify-start gap-1 sm:gap-4 py-3">
            
            <button
              onClick={() => setActiveSubTab('equipo')}
              className={`flex items-center gap-2 px-4 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border-b-2 cursor-pointer ${
                activeSubTab === 'equipo'
                  ? 'border-brand-accent text-brand-accent bg-brand-primary-light/40'
                  : 'border-transparent text-gray-400 hover:text-white hover:bg-brand-primary-light/20'
              }`}
            >
              <Users className="w-4 h-4 text-brand-accent" />
              <span>Abogados y Coordinación</span>
            </button>

            <button
              onClick={() => setActiveSubTab('practicas')}
              className={`flex items-center gap-2 px-4 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border-b-2 cursor-pointer ${
                activeSubTab === 'practicas'
                  ? 'border-brand-accent text-brand-accent bg-brand-primary-light/40'
                  : 'border-transparent text-gray-400 hover:text-white hover:bg-brand-primary-light/20'
              }`}
            >
              <Scale className="w-4 h-4 text-brand-accent" />
              <span>Áreas de Práctica</span>
            </button>

            <button
              onClick={() => setActiveSubTab('peritos')}
              className={`flex items-center gap-2 px-4 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border-b-2 cursor-pointer ${
                activeSubTab === 'peritos'
                  ? 'border-brand-accent text-brand-accent bg-brand-primary-light/40'
                  : 'border-transparent text-gray-400 hover:text-white hover:bg-brand-primary-light/20'
              }`}
            >
              <Fingerprint className="w-4 h-4 text-brand-accent" />
              <span>Peritos Aliados</span>
            </button>

            <button
              onClick={() => setActiveSubTab('carreras')}
              className={`flex items-center gap-2 px-4 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border-b-2 cursor-pointer ${
                activeSubTab === 'carreras'
                  ? 'border-brand-accent text-brand-accent bg-brand-primary-light/40'
                  : 'border-transparent text-gray-400 hover:text-white hover:bg-brand-primary-light/20'
              }`}
            >
              <Briefcase className="w-4 h-4 text-brand-accent" />
              <span>Unirse a la Firma</span>
            </button>

          </div>
        </div>
      </section>

      {/* Main Content Area based on Selected Tab */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <AnimatePresence mode="wait">
          
          {/* TAB 1: EQUIPO JURÍDICO & COORDINADORES */}
          {activeSubTab === 'equipo' && (
            <motion.div
              key="equipo"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              {/* Lawyers Subsection */}
              <div className="space-y-8">
                <div className="border-l-4 border-brand-accent pl-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-black text-brand-primary uppercase tracking-wider">
                    Abogados Penalistas Senior y de Litigación
                  </h2>
                  <p className="text-gray-500 text-xs sm:text-sm font-semibold uppercase tracking-wide mt-1">
                    Estrategia jurídica incisiva y solvencia en el debate oral
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {LAWYERS.map((lawyer) => (
                    <div 
                      key={lawyer.id}
                      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full border-t-4 border-t-brand-primary hover:border-t-brand-accent"
                    >
                      {/* Image Frame */}
                      <div className="h-80 overflow-hidden relative bg-brand-primary-dark">
                        <img 
                          src={lawyer.image} 
                          alt={lawyer.name}
                          className="w-full h-full object-cover object-top filter grayscale hover:grayscale-0 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/80 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest font-bold">
                            {lawyer.role}
                          </span>
                          <h3 className="font-display text-lg font-bold uppercase tracking-wider mt-0.5">
                            {lawyer.name}
                          </h3>
                        </div>
                      </div>

                      {/* Content Panel */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed text-justify">
                          {lawyer.description}
                        </p>
                        
                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-mono text-gray-500">
                          <span>DEFENSA PENAL COLEGIAL</span>
                          <span className="text-brand-accent font-bold">ACTIVO</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coordinators Subsection */}
              <div className="space-y-8 bg-brand-primary text-white p-8 rounded-2xl shadow-xl paper-grain relative overflow-hidden border-l-4 border-brand-accent">
                <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  {/* Coordinator Photo */}
                  <div className="lg:col-span-4 max-w-sm mx-auto w-full">
                    <div className="aspect-square rounded-xl overflow-hidden border-2 border-brand-accent/50 shadow-2xl bg-brand-primary-dark">
                      <img 
                        src={coordinators[0].image} 
                        alt={coordinators[0].name}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Coordinator Bio */}
                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <span className="font-mono text-xs text-brand-accent uppercase tracking-widest font-bold bg-brand-primary-dark/80 px-3 py-1 rounded">
                        Coordinación Operativa y Mesa de Litigio
                      </span>
                      <h3 className="font-display text-3xl font-black text-brand-accent uppercase tracking-wider mt-3">
                        {coordinators[0].name}
                      </h3>
                      <p className="text-sm text-gray-300 font-semibold italic mt-1">
                        {coordinators[0].role} — {coordinators[0].credentials}
                      </p>
                    </div>

                    <blockquote className="font-sans text-sm sm:text-base text-gray-100 leading-relaxed italic bg-brand-primary-dark/40 p-5 border-l-2 border-brand-accent rounded">
                      {coordinators[0].vision}
                    </blockquote>

                    <div className="space-y-3">
                      <h4 className="font-display text-xs font-bold uppercase tracking-widest text-brand-accent">
                        Responsabilidades de Enlace y Dirección de Expedientes:
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-300">
                        {coordinators[0].tasks.map((task, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-brand-accent font-bold">•</span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: ÁREAS DE PRÁCTICA */}
          {activeSubTab === 'practicas' && (
            <motion.div
              key="practicas"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="border-l-4 border-brand-accent pl-4 mb-8">
                <h2 className="font-display text-2xl sm:text-3xl font-black text-brand-primary uppercase tracking-wider">
                  Nuestras Especialidades de Litigación Penal
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm font-semibold uppercase tracking-wide mt-1">
                  Enfoques jurídicos y científicos de precisión para desarmar imputaciones fiscales
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {SERVICE_AREAS.map((area) => {
                  const isExpanded = expandedPracticeId === area.id;
                  return (
                    <div 
                      key={area.id}
                      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md flex flex-col justify-between transition-all duration-300 border-t-4 border-t-brand-primary hover:shadow-xl"
                    >
                      <div className="p-8 space-y-5">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-xl font-bold uppercase tracking-wider text-brand-primary">
                            {area.title}
                          </h3>
                          <span className="p-2 rounded bg-brand-primary-dark/5 text-brand-primary">
                            <Scale className="w-5 h-5" />
                          </span>
                        </div>
                        
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed text-justify">
                          {area.shortDesc}
                        </p>

                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed text-justify bg-gray-50 p-4 rounded border-l-2 border-brand-accent font-sans">
                          {area.fullDesc}
                        </p>

                        {/* Interactive Collapse details */}
                        <div>
                          <button
                            onClick={() => toggleExpandPractice(area.id)}
                            className="flex items-center gap-2 text-xs font-bold text-brand-primary hover:text-brand-accent uppercase tracking-widest cursor-pointer mt-2"
                          >
                            <span>{isExpanded ? 'Ocultar Estructura y Pericias' : 'Ver Estructura y Pericias Especializadas'}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>

                          {isExpanded && (
                            <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in slide-in-from-top-2 duration-200">
                              <div className="space-y-2">
                                <span className="block text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                                  Tipologías Comunes de Defensa:
                                </span>
                                <div className="flex flex-wrap gap-2">
                                  {area.cases.map((cs, idx) => (
                                    <span key={idx} className="bg-brand-primary-dark/5 text-brand-primary px-2.5 py-1 rounded text-xs font-semibold">
                                      {cs}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <span className="block text-[10px] font-bold text-brand-primary uppercase tracking-widest flex items-center gap-1">
                                  <Fingerprint className="w-3.5 h-3.5 text-brand-accent" />
                                  Estrategia Pericial Integrada:
                                </span>
                                <ul className="space-y-1.5">
                                  {area.pericias.map((pr, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                                      <span className="text-brand-accent font-bold mt-0.5">•</span>
                                      <span className="leading-relaxed">{pr}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>

                      <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-widest flex justify-between">
                        <span>Fórmula Litigación Técnica</span>
                        <span className="text-brand-accent">100% Penal</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 3: PERITOS ALIADOS */}
          {activeSubTab === 'peritos' && (
            <motion.div
              key="peritos"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              <div className="border-l-4 border-brand-accent pl-4">
                <h2 className="font-display text-2xl sm:text-3xl font-black text-brand-primary uppercase tracking-wider">
                  Peritos Forenses Científicos Aliados
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm font-semibold uppercase tracking-wide mt-1">
                  La ciencia como pilar fundamental de la absolución y el descarte de imputaciones
                </p>
              </div>

              {/* Introduction to Forensic Defense */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm text-justify leading-relaxed text-xs sm:text-sm text-gray-600 space-y-4">
                <p>
                  En el derecho penal contemporáneo, **la argumentación jurídica por sí sola ya no es suficiente**. Los procesos de alta complejidad por delitos de cuello blanco, corrupción gubernamental, lavado de activos o acusaciones de índole sexual se deciden bajo el escrutinio de la prueba material, científica e informática.
                </p>
                <p>
                  Por ello, **Magla & Asociados** no opera únicamente con abogados litigantes. Hemos consolidado un pool permanente de **Peritos de Parte de primer nivel**, quienes participan activamente desde las Diligencias Preliminares para analizar la escena, auditar la documentación, auditar el flujo de capitales y realizar evaluaciones de credibilidad testimonial. Sus dictámenes científicos forman la columna vertebral de nuestras absoluciones.
                </p>
              </div>

              {/* Allied Peritos Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {peritos.map((per, idx) => (
                  <div 
                    key={idx}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between border-t-4 border-t-brand-primary hover:border-t-brand-accent"
                  >
                    <div className="p-6 sm:p-8 space-y-6">
                      
                      {/* Photo + Identity row */}
                      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                        <div className="w-28 h-28 shrink-0 rounded-full overflow-hidden border-2 border-brand-accent bg-brand-primary shadow-md">
                          <img 
                            src={per.image} 
                            alt={per.name}
                            className="w-full h-full object-cover object-center"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="font-mono text-[9px] font-bold bg-brand-primary text-brand-accent px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                            {per.specialty}
                          </span>
                          <h3 className="font-display text-xl font-bold text-brand-primary uppercase tracking-wide">
                            {per.name}
                          </h3>
                          <p className="text-xs text-gray-500 font-semibold">
                            {per.role}
                          </p>
                          <p className="text-[11px] text-[#755b18] font-bold font-mono">
                            {per.credentials}
                          </p>
                        </div>
                      </div>

                      {/* Bio Description */}
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed text-justify">
                        {per.description}
                      </p>

                      {/* Contributions List */}
                      <div className="bg-gray-50 p-5 rounded border border-gray-100 space-y-3">
                        <span className="block text-[10px] font-bold text-brand-primary uppercase tracking-widest flex items-center gap-1.5">
                          <ClipboardList className="w-4 h-4 text-brand-accent" />
                          Líneas de Actuación Forense:
                        </span>
                        <ul className="space-y-2">
                          {per.contributions.map((con, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2.5 text-xs text-gray-600">
                              <span className="text-brand-accent font-bold mt-0.5">•</span>
                              <span className="leading-relaxed">{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-widest flex justify-between">
                      <span>Dictamen Científico de Parte</span>
                      <span className="text-[#755b18] font-bold">PROBATORIO</span>
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: UNIRSE A LA FIRMA (CAREERS & SUBMISSIONS) */}
          {activeSubTab === 'carreras' && (
            <motion.div
              key="carreras"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              
              {/* Positions List Board */}
              <div className="lg:col-span-7 space-y-6">
                <div className="border-l-4 border-brand-accent pl-4 mb-6">
                  <h2 className="font-display text-2xl font-black text-brand-primary uppercase tracking-wider">
                    Convocatorias Vigentes
                  </h2>
                  <p className="text-gray-500 text-xs sm:text-sm font-semibold uppercase tracking-wide mt-1">
                    Únase a una firma de alta exigencia académica y profesional
                  </p>
                </div>

                {CAREER_OPENINGS.map((pos) => {
                  const isExpanded = expandedPositionId === pos.id;
                  return (
                    <div
                      key={pos.id}
                      className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleExpandPosition(pos.id)}
                        className="w-full px-6 py-5 flex justify-between items-center bg-gray-50/60 hover:bg-gray-50 text-left transition-colors cursor-pointer"
                      >
                        <div>
                          <h3 className="font-display text-base sm:text-lg font-bold text-brand-primary uppercase tracking-wide">
                            {pos.title}
                          </h3>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 font-semibold mt-1">
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-3.5 h-3.5 text-brand-accent" />
                              {pos.area}
                            </span>
                            <span className="text-gray-300">•</span>
                            <span>{pos.type}</span>
                          </div>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-brand-primary" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="px-6 py-6 border-t border-gray-100 bg-white space-y-6 animate-in slide-in-from-top-4 duration-200">
                          
                          <div className="space-y-2">
                            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#755b18]">
                              Descripción del Puesto
                            </h4>
                            <p className="font-sans text-sm text-gray-600 leading-relaxed text-justify">
                              {pos.description}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#755b18] flex items-center gap-1.5">
                              <GraduationCap className="w-4 h-4" />
                              Requisitos Excluyentes
                            </h4>
                            <ul className="space-y-2 pl-1">
                              {pos.requirements.map((req, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600">
                                  <span className="text-brand-accent text-sm leading-none mt-0.5">•</span>
                                  <span className="font-sans leading-relaxed text-justify">{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-4 border-t border-gray-100">
                            <button
                              onClick={() => {
                                setFormData({
                                  ...formData,
                                  position: pos.id
                                });
                                // Scroll to form
                                const formElement = document.getElementById('talento-form');
                                formElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              }}
                              className="font-display text-xs font-bold uppercase tracking-widest px-4 py-2 bg-brand-primary hover:bg-brand-primary-light text-white transition-all cursor-pointer"
                            >
                              Postular a esta plaza
                            </button>
                          </div>

                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Form Side Column */}
              <div id="talento-form" className="lg:col-span-5 bg-brand-primary text-white p-8 rounded-xl shadow-xl border-t-4 border-brand-accent">
                <h2 className="font-display text-xl font-bold uppercase tracking-widest mb-6 border-b border-brand-primary-light pb-4 text-brand-accent">
                  Envío de Currículum
                </h2>

                {isSubmitted ? (
                  <div className="bg-brand-primary-dark border border-brand-accent/40 p-6 rounded text-center space-y-4 animate-in fade-in duration-300">
                    <CheckCircle className="w-12 h-12 text-brand-accent mx-auto" />
                    <h3 className="font-display text-base font-bold tracking-wider text-brand-accent uppercase">
                      POSTULACIÓN RECIBIDA
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed text-justify">
                      Agradecemos su interés en formar parte de Magla & Asociados. Su currículum y datos han sido guardados de manera confidencial en nuestra base de datos de reclutamiento. Si su perfil se ajusta a lo requerido, nuestro equipo de Recursos Humanos se comunicará para agendar una entrevista técnica.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 text-xs font-bold text-brand-accent underline hover:text-white cursor-pointer"
                    >
                      Enviar otra postulación
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                        Nombre completo <span className="text-brand-accent">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ingrese su nombre completo"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                          Correo electrónico <span className="text-brand-accent">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="Ej: name@domain.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                          placeholder="Ej: 987654321"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                        Convocatoria a postular <span className="text-brand-accent">*</span>
                      </label>
                      <select
                        value={formData.position}
                        onChange={(e) => setFormData({...formData, position: e.target.value})}
                        className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded focus:outline-none focus:border-brand-accent cursor-pointer text-white bg-brand-primary-dark"
                      >
                        {CAREER_OPENINGS.map((pos) => (
                          <option key={pos.id} value={pos.id} className="bg-brand-primary-dark text-white">
                            {pos.title}
                          </option>
                        ))}
                        <option value="espontanea" className="bg-brand-primary-dark text-white">Postulación Espontánea / Base de Datos</option>
                      </select>
                    </div>

                    {/* CV File Upload Simulator */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                        Adjuntar Currículum Vitae (PDF) <span className="text-brand-accent">*</span>
                      </label>
                      <div className="relative border-2 border-dashed border-brand-primary-light hover:border-brand-accent bg-brand-primary-dark/60 rounded-lg p-6 flex flex-col items-center justify-center transition-all group">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <FileUp className="w-8 h-8 text-gray-400 group-hover:text-brand-accent transition-colors mb-2" />
                        <span className="text-xs text-gray-300 font-semibold text-center">
                          {formData.cvFileName ? (
                            <span className="text-brand-accent font-bold font-mono">{formData.cvFileName}</span>
                          ) : (
                            <span>Arrastre su archivo aquí o pulse para examinar</span>
                          )}
                        </span>
                        <span className="text-[10px] text-gray-500 mt-1 text-center">Formatos admitidos: PDF, Word (Máx 10MB)</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                        Breve presentación o enlace a LinkedIn (Opcional)
                      </label>
                      <textarea
                        placeholder="Cuéntenos de forma breve por qué desea integrarse a la firma..."
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-brand-primary-dark border border-brand-primary-light text-white text-sm px-4 py-3 rounded placeholder-gray-500 resize-none focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                      ></textarea>
                    </div>

                    <p className="text-[10px] text-gray-400 leading-relaxed text-justify">
                      Toda información de postulación ingresada cuenta con el respaldo legal de confidencialidad y protección de datos personales de Magla & Asociados.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-brand-primary font-display font-bold text-xs uppercase tracking-widest py-3.5 transition-all duration-300 shadow-md cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isSubmitting ? 'Enviando postulación...' : 'Enviar Postulación'}</span>
                    </button>

                  </form>
                )}
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>

    </div>
  );
}
