import { Lawyer, ServiceArea, BlogPost, CareerOpening } from './types';

export const IMAGES = {
  officeMeetingRoom: '/src/assets/images/office_meeting_room_bw_1783714845321.jpg',
  lawBookMockup: '/src/assets/images/law_book_mockup_1783714853348.jpg',
  lawyerArthur: '/src/assets/images/lawyer_arthur_1783714862457.jpg',
  lawyerElena: '/src/assets/images/lawyer_elena_1783714871228.jpg',
  lawyerMarcus: '/src/assets/images/lawyer_marcus_1783714879974.jpg',
};

export const LAWYERS: Lawyer[] = [
  {
    id: 'arthur',
    name: 'ARTHUR VANGUARD',
    role: 'Socio Fundador',
    image: IMAGES.lawyerArthur,
    description: 'Especialista en defensa criminal de cuello blanco y litigios federales complejos. Ex-fiscal federal con un entendimiento profundo de las tácticas acusatorias.'
  },
  {
    id: 'elena',
    name: 'ELENA ROSTOVA',
    role: 'Socia Principal',
    image: IMAGES.lawyerElena,
    description: 'Reconocida estratega en defensa de delitos graves a nivel estatal. Su enfoque meticuloso en la revisión de pruebas ha desestimado docenas de casos antes del juicio.'
  },
  {
    id: 'marcus',
    name: 'MARCUS THORNE',
    role: 'Asociado Senior',
    image: IMAGES.lawyerMarcus,
    description: 'Experto forense digital y especialista en casos que involucran tecnología avanzada, vigilancia corporativa y delitos cibernéticos complejos.'
  }
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'delitos-sexuales',
    title: 'Delitos Sexuales',
    shortDesc: 'Defensa rigurosa y técnica ante acusaciones de connotación sexual, protegiendo derechos fundamentales.',
    fullDesc: 'En MAGLA & ASOCIADOS asumimos defensas penales en investigaciones y procesos por delitos sexuales, donde una imputación puede comprometer gravemente la libertad, la familia, el trabajo y la reputación del investigado. Nuestra defensa analiza la declaración de la presunta víctima, Cámara Gesell, certificado médico legal, pericia psicológica, contradicciones y ausencia de corroboración periférica para construir una teoría defensiva sólida.',
    icon: 'Shield',
    cases: [
      'Violación sexual',
      'Tocamientos indebidos',
      'Actos contra el pudor',
      'Acoso sexual',
      'Proposiciones a menores'
    ],
    pericias: [
      'Análisis forense de credibilidad del testimonio',
      'Reconstrucción psicodinámica de contexto familiar',
      'Peritaje informático de comunicaciones digitales'
    ]
  },
  {
    id: 'penal-empresarial',
    title: 'Delitos Penal Empresarial',
    shortDesc: 'Asesoría preventiva y defensa en delitos económicos, financieros y tributarios corporativos.',
    fullDesc: 'Asumimos defensas penales vinculadas al patrimonio, operaciones bancarias, inversiones y decisiones empresariales cuestionadas. Nuestra intervención trasciende el expediente penal, analizando el trasfondo comercial y financiero. Evaluamos documentación contable, trazabilidad patrimonial y la imputación concreta formulada por Fiscalía para proteger la integridad de los directivos y la continuidad del negocio.',
    icon: 'Briefcase',
    cases: [
      'Lavado de activos',
      'Estafa agravada',
      'Apropiación ilícita',
      'Fraude societario',
      'Delitos tributarios'
    ],
    pericias: [
      'Auditoría contable-financiera forense',
      'Análisis de trazabilidad de flujo de capitales',
      'Peritaje de cumplimiento (Compliance) y eximentes de responsabilidad'
    ]
  },
  {
    id: 'corrupcion-funcionarios',
    title: 'Corrupción de Funcionarios',
    shortDesc: 'Patrocinio en investigaciones complejas vinculadas a la administración pública y contrataciones del Estado.',
    fullDesc: 'Defensa penal especializada para funcionarios públicos y empresarios involucrados en presuntas irregularidades administrativas. Revisamos exhaustivamente expedientes de contratación y actos funcionales atribuidos. Nuestro enfoque se centra en desvirtuar la responsabilidad penal mediante el análisis técnico de órdenes de servicio, informes técnicos y la participación específica del investigado.',
    icon: 'Landmark',
    cases: [
      'Colusión y Peculado',
      'Cohecho y Tráfico de influencias',
      'Negociación incompatible',
      'Malversación de fondos',
      'Enriquecimiento ilícito'
    ],
    pericias: [
      'Análisis técnico-legal de expedientes de contratación pública',
      'Peritaje grafotécnico y documentoscopía forense',
      'Auditoría de gestión gubernamental y actos funcionales'
    ]
  },
  {
    id: 'crimen-organizado',
    title: 'Crimen Organizado',
    shortDesc: 'Estrategias de litigación avanzadas para procesos bajo la ley de criminalidad organizada y extinción de dominio.',
    fullDesc: 'Intervención en investigaciones de alta complejidad con pluralidad de investigados y distribución de roles. Cuestionamos la existencia de una estructura criminal real frente a simples vínculos personales o sospechas. Analizamos si la imputación se sostiene sobre inferencias no corroboradas, enfocándonos en la desarticulación de la tesis fiscal mediante pruebas técnicas de coordinación y permanencia.',
    icon: 'Lock',
    cases: [
      'Organización criminal y Banda criminal',
      'Lavado de activos vinculado a estructuras',
      'Tráfico ilícito de drogas',
      'Extorsión y Sicariato'
    ],
    pericias: [
      'Análisis de redes de comunicación y vinculación asociativa',
      'Peritaje de inteligencia financiera y estructuras societarias complejas',
      'Análisis criminológico de roles y jerarquías'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'garantias-procesales-corrupcion',
    title: 'Garantías Procesales en Investigaciones por Corrupción de Funcionarios',
    date: '08 de Julio, 2026',
    category: 'Corrupción',
    excerpt: 'Análisis detallado sobre el derecho de defensa frente a imputaciones de colusión y peculado en contrataciones públicas.',
    content: 'En el marco de la lucha contra la corrupción, las fiscalías especializadas suelen iniciar investigaciones preliminares de manera masiva ante cualquier observación del órgano de control institucional (OCI). Es fundamental comprender que una observación administrativa o un informe de hito de control de la Contraloría no equivale automáticamente a la comisión del delito de colusión o negociación incompatible. Para que se configure relevancia penal, debe acreditarse un concierto ilícito para defraudar al Estado, no una simple inobservancia de trámites formales. Abordamos en este artículo las defensas técnicas más eficientes y los límites constitucionales de la prueba indiciaria.',
    readTime: '6 min lectura'
  },
  {
    id: 'pericia-contable-lavado-activos',
    title: 'La Relevancia de la Pericia de Parte en Delitos de Lavado de Activos',
    date: '25 de Junio, 2026',
    category: 'Penal Empresarial',
    excerpt: 'Cómo la trazabilidad contable y pericias financieras sólidas definen el archivo o desestimación de una imputación.',
    content: 'El delito de lavado de activos requiere la acreditación de tres verbos rectores fundamentales (actos de conversión, transferencia, ocultamiento o tenencia) y el conocimiento u origen ilícito del dinero. En el 90% de los casos complejos de lavado de activos, la clave para una defensa exitosa reside en la prueba pericial contable de parte. Desmitificar la pericia fiscal oficial, demostrar que el desbalance patrimonial aparente obedece a ingresos lícitos justificados (préstamos, utilidades acumuladas, herencias) y detallar la trazabilidad bancaria es la vía científica para evitar prisiones preventivas y obtener sobreseimientos.',
    readTime: '8 min lectura'
  },
  {
    id: 'limites-investigacion-crimen-organizado',
    title: 'Límites Constitucionales de la Investigación de Criminalidad Organizada',
    date: '12 de Mayo, 2026',
    category: 'Crimen Organizado',
    excerpt: 'Evaluación del uso de interceptaciones telefónicas y testigos protegidos según los estándares jurisprudenciales vigentes.',
    content: 'La Ley de Criminalidad Organizada otorga a la Fiscalía herramientas invasivas excepcionales, tales como la interceptación telefónica de comunicaciones y el uso de agentes encubiertos. No obstante, la gravedad de los delitos imputados no puede servir de patente de corso para violar derechos constitucionales fundamentales. En este artículo analizamos bajo qué supuestos la prueba obtenida mediante escuchas o las declaraciones de aspirantes a colaboradores eficaces sin corroboración periférica resultan ilícitas y deben ser excluidas del proceso mediante tutelas de derechos eficaces.',
    readTime: '10 min lectura'
  }
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'abogado-litigante',
    title: 'Abogado Litigante - Especialista en Derecho Penal',
    area: 'Defensa Penal de Alta Complejidad',
    type: 'Tiempo Completo',
    description: 'Buscamos abogado colegiado y habilitado con más de 5 años de experiencia en litigación oral penal activa, redacción de recursos impugnatorios complejos y formulación de teorías del caso en procesos de cuello blanco.',
    requirements: [
      'Estudios de Postgrado (Maestría o Especialización) en Derecho Penal o Procesal Penal.',
      'Experiencia comprobada en juicio oral y audiencias de tutela de derechos, prisión preventiva y apelación.',
      'Excelente nivel de argumentación jurídica escrita y oral.',
      'Compromiso inquebrantable con la ética profesional y la confidencialidad.'
    ]
  },
  {
    id: 'asistente-legal',
    title: 'Asistente Legal de Defensa Técnica',
    area: 'Área de Litigios',
    type: 'Prácticas Profesionales / Asistente',
    description: 'Buscamos bachiller o estudiante de los últimos ciclos de Derecho con sólida formación en derecho penal, proactivo y meticuloso para brindar soporte directo a los socios principales en la revisión de expedientes fiscales, elaboración de escritos de trámite y control de plazos procesales.',
    requirements: [
      'Pertenecer al tercio o quinto superior de su facultad de procedencia.',
      'Habilidades sobresalientes en redacción y síntesis jurídica.',
      'Proactividad y alta tolerancia al trabajo bajo presión en casos complejos.',
      'Disponibilidad para acudir a sedes fiscales y judiciales.'
    ]
  }
];
