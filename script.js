// ============================================
// VARIABLES GLOBALES
// ============================================
let currentPlan = null;
let empresaData = {};
let analisisCompleto = {};
let chart = null;

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  // Configurar navegación
  document.querySelectorAll("nav div").forEach(tab => {
    tab.addEventListener("click", () => cambiarTab(tab.dataset.tab));
  });
  
  // Inicializar gráfico
  initChart();
});

// ============================================
// NAVEGACIÓN
// ============================================
function cambiarTab(tabName) {
  document.querySelectorAll("nav div").forEach(nav => nav.classList.remove("active"));
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  
  document.querySelector(`nav div[data-tab="${tabName}"]`).classList.add("active");
  document.getElementById(tabName).classList.add("active");
}

// ============================================
// SELECCIÓN DE PLAN
// ============================================
function selectPlan(plan, element) {
  currentPlan = plan;
  
  document.querySelectorAll(".plan").forEach(p => p.classList.remove("selected"));
  element.classList.add("selected");
  
  const mensaje = plan === 'premium' 
    ? '⭐ Plan Premium: Engagement completo con metodología McKinsey/BCG, Five Forces, SWOT avanzado, proyecciones financieras y roadmap 18 meses' 
    : '✅ Consultoría Inicial: Diagnóstico profesional con quick wins, estrategias priorizadas y roadmap 90 días';
  
  document.getElementById('planMessage').textContent = mensaje;
  
  setTimeout(() => {
    cambiarTab('analisis');
    notify('Plan seleccionado. Completa el formulario para tu consultoría', 'success');
  }, 500);
}

// ============================================
// SELECCIÓN DE RIESGO
// ============================================
function selectRisk(nivel, element) {
  document.querySelectorAll(".risk").forEach(r => r.classList.remove("selected"));
  element.classList.add("selected");
  document.getElementById("riesgo").value = nivel;
}

// ============================================
// ANÁLISIS PRINCIPAL
// ============================================
function analizar() {
  // Capturar datos del formulario
  const sector = document.getElementById('sector').value.trim();
  const tamano = document.getElementById('tamano').value;
  const objetivos = document.getElementById('objetivos').value.trim();
  const problemas = document.getElementById('problemas').value.trim();
  const competidores = document.getElementById('competidores').value.trim();
  const riesgo = document.getElementById('riesgo').value;

  // Validación
  if (!sector || !tamano || !objetivos || !problemas || !competidores || !riesgo) {
    notify('Por favor completa todos los campos del formulario', 'error');
    return;
  }

  if (!currentPlan) {
    notify('Primero debes seleccionar un plan', 'error');
    cambiarTab('planes');
    return;
  }

  // Guardar datos
  empresaData = {
    sector,
    tamano,
    objetivos,
    problemas,
    competidores,
    riesgo,
    plan: currentPlan,
    fecha: new Date().toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  };

  // Mostrar loading
  document.getElementById('analysisForm').style.display = 'none';
  document.getElementById('loading').classList.add('active');
  
  // Mensajes de loading
  const mensajes = currentPlan === 'premium' 
    ? [
        'Aplicando Five Forces de Porter...',
        'Construyendo Matriz BCG...',
        'Análisis SWOT avanzado...',
        'Benchmarking vs competencia...',
        'Generando proyecciones financieras...',
        'Construyendo roadmap de transformación...'
      ]
    : [
        'Diagnosticando situación actual...',
        'Identificando quick wins...',
        'Analizando estrategias...',
        'Priorizando iniciativas...',
        'Construyendo roadmap 90 días...'
      ];
  
  let msgIndex = 0;
  const loadingInterval = setInterval(() => {
    if (msgIndex < mensajes.length) {
      document.getElementById('loadingText').textContent = mensajes[msgIndex];
      msgIndex++;
    }
  }, 800);

  // Simular análisis (en producción: llamada a API de IA)
  setTimeout(() => {
    clearInterval(loadingInterval);
    generarAnalisisCompleto();
    document.getElementById('loading').classList.remove('active');
    document.getElementById('analysisForm').style.display = 'block';
    cambiarTab('resultados');
    notify('¡Consultoría estratégica completada con éxito!', 'success');
  }, currentPlan === 'premium' ? 5000 : 3500);
}

// ============================================
// MOTOR DE ANÁLISIS IA
// ============================================
function generarAnalisisCompleto() {
  const { sector, tamano, objetivos, problemas, riesgo, plan } = empresaData;
  
  // DIAGNÓSTICO ESTRATÉGICO
  let diagnostico = `<strong>Contexto de mercado:</strong> Empresa ${tamano} operando en el sector de ${sector}. `;
  
  if (tamano === 'startup') {
    diagnostico += 'Como startup, tu prioridad #1 debe ser alcanzar Product-Market Fit validado (PMF). Esto significa: retention cohort >40% a 3 meses, NPS >50, y al menos 10 clientes que te recomendarían activamente sin incentivos. ';
  } else if (tamano === 'pequena') {
    diagnostico += 'Como empresa en fase de crecimiento, debes enfocarte en: (1) Optimizar unit economics (LTV:CAC >3:1), (2) Sistematizar procesos de go-to-market, (3) Construir cultura escalable antes de llegar a 50 empleados. ';
  } else if (tamano === 'mediana') {
    diagnostico += 'En tu etapa de scale-up, los desafíos críticos son: (1) Profesionalizar management (contratar VPs senior), (2) Evitar la "zona de caos" 50-200 empleados, (3) Mantener velocidad de ejecución sin sacrificar calidad. ';
  } else {
    diagnostico += 'Como enterprise, tu ventaja competitiva es recursos y brand equity, pero el riesgo principal es burocracia y lentitud. Enfócate en: (1) Innovación continua, (2) Agilidad organizacional, (3) Defender tu moat competitivo. ';
  }
  
  // Análisis de problemas específicos
  if (problemas.toLowerCase().includes('churn') || problemas.toLowerCase().includes('abandon')) {
    diagnostico += '<br><br><strong>⚠️ Red flag identificado:</strong> Problemas de retención de clientes típicamente indican: (1) Falta de value delivery temprano (onboarding débil), (2) Mismatch producto-mercado en segmento específico, o (3) Servicio al cliente reactivo vs proactivo. Benchmark saludable: <5% churn mensual B2B, <8% B2C.';
  }
  
  if (problemas.toLowerCase().includes('cac') || problemas.toLowerCase().includes('adquisición') || problemas.toLowerCase().includes('adquisi')) {
    diagnostico += '<br><br><strong>⚠️ Señal de alerta:</strong> CAC (Customer Acquisition Cost) elevado sugiere: (1) Canales de adquisición no optimizados, (2) ICP (Ideal Customer Profile) mal definido o muy amplio, (3) Propuesta de valor poco clara en messaging. Ratio saludable LTV:CAC = 3:1 mínimo.';
  }
  
  if (problemas.toLowerCase().includes('depende') || problemas.toLowerCase().includes('concentra')) {
    diagnostico += '<br><br><strong>⚠️ Riesgo crítico:</strong> Concentración de ingresos en pocos clientes es el riesgo #1 para valuación y sostenibilidad. Si >50% de ingresos viene de <5 clientes, estás en zona de peligro. Plan de mitigación urgente requerido.';
  }
  
  // QUICK WINS
  const quickWins = generarQuickWins(problemas, objetivos);
  
  // ESTRATEGIAS POR HORIZONTE TEMPORAL
  const estrategias = generarEstrategias(sector, tamano, objetivos, problemas, riesgo);
  
  // CÁLCULO DE KPIs
  const kpis = calcularKPIs(tamano, riesgo, plan);
  
  // Guardar análisis
  analisisCompleto = {
    diagnostico,
    quickWins,
    estrategias,
    kpis
  };
  
  // ANÁLISIS PREMIUM
  if (plan === 'premium') {
    analisisCompleto.executiveSummary = generarExecutiveSummary(sector, tamano, objetivos, kpis);
    analisisCompleto.fiveForces = generarFiveForces(sector);
    analisisCompleto.swot = generarSWOTAvanzado(sector, tamano, problemas, objetivos);
    analisisCompleto.proyecciones = generarProyeccionesFinancieras(kpis);
  }
  
  // Renderizar resultados
  renderResultados();
  
  // Actualizar dashboard
  actualizarDashboard(kpis);
}

// ============================================
// GENERADORES ESPECÍFICOS
// ============================================
function generarQuickWins(problemas, objetivos) {
  const wins = [];
  
  // Quick Win 1: Basado en problemas de churn
  if (problemas.toLowerCase().includes('churn') || problemas.toLowerCase().includes('retención')) {
    wins.push({
      titulo: 'Customer Health Score System',
      descripcion: 'Implementa un sistema simple de scoring de salud del cliente (verde/amarillo/rojo) basado en: frecuencia de uso del producto, tickets de soporte abiertos, y última interacción. Intervención proactiva en clientes "amarillos" puede reducir churn 30-40% en los próximos 60 días. Herramientas: Google Sheets + Zapier (gratuito).',
      impacto: 'Alto',
      timeline: '2 semanas'
    });
  }
  
  // Quick Win 2: Basado en problemas de costos
  if (problemas.toLowerCase().includes('costo') || problemas.toLowerCase().includes('gasto')) {
    wins.push({
      titulo: 'Auditoría de Gastos Zombies',
      descripcion: 'Revisa todas las suscripciones SaaS, servicios y contratos mensuales. El 70% de empresas paga por herramientas que nadie usa o que tienen alternativas gratuitas. Objetivo: identificar y eliminar 15-20% de gastos operativos en 30 días sin afectar productividad.',
      impacto: 'Medio',
      timeline: '1 semana'
    });
  }
  
  // Quick Win 3: Basado en objetivos de ventas
  if (objetivos.toLowerCase().includes('venta') || objetivos.toLowerCase().includes('ingreso') || objetivos.toLowerCase().includes('crecimiento')) {
    wins.push({
      titulo: 'Estrategia Land & Expand en Base Instalada',
      descripcion: 'Analiza tus clientes actuales e identifica oportunidades de upsell/cross-sell. Vender a clientes existentes es 5-7x más barato que adquirir nuevos. Crea un "playbook de expansión" con 3 ofertas específicas para diferentes segmentos. Objetivo: aumentar ARPA (Average Revenue Per Account) 20% en 60 días.',
      impacto: 'Alto',
      timeline: '2-3 semanas'
    });
  }
  
  // Quick Win 4: Siempre incluir análisis 80/20
  wins.push({
    titulo: 'Análisis 80/20 de Clientes y Productos',
    descripcion: 'Identifica el 20% de clientes que generan 80% de ingresos (y más importante: profit). Duplica esfuerzos de servicio y atención en este segmento. Luego, busca clonar este perfil en tu estrategia de adquisición. Este análisis toma 3-4 horas y puede cambiar completamente tu enfoque.',
    impacto: 'Alto',
    timeline: '3-5 días'
  });
  
  // Quick Win 5: Dashboard de métricas
  if (wins.length < 4) {
    wins.push({
      titulo: 'Dashboard de North Star Metrics',
      descripcion: 'Crea un dashboard simple (puede ser un Google Sheet) con tus 5-7 métricas críticas (North Star Metric, revenue, churn, CAC, etc.). Lo que se mide, se gestiona. Revisión semanal obligatoria con equipo directivo. Esto crea accountability y enfoque.',
      impacto: 'Medio',
      timeline: '3 días'
    });
  }
  
  return wins.slice(0, 4); // Máximo 4 quick wins para mantener foco
}

function generarEstrategias(sector, tamano, objetivos, problemas, riesgo) {
  const estrategias = {
    corto: [], // 0-3 meses
    medio: [], // 3-6 meses
    largo: []  // 6-12 meses
  };
  
  // ESTRATEGIAS CORTO PLAZO
  estrategias.corto.push({
    titulo: 'Optimización del Funnel de Conversión',
    descripcion: 'Mapea cada etapa de tu funnel de ventas (awareness → consideration → decision → retention) e identifica dónde pierdes más prospectos. Mejoras incrementales de 10-15% en cada etapa se multiplican para generar 2-3x mejora en conversión final. Usa Google Analytics + Hotjar para identificar cuellos de botella.',
    kpis: ['Conversion rate por etapa', 'Time to close', 'Win rate', 'Drop-off rate']
  });
  
  if (problemas.toLowerCase().includes('depende') || problemas.toLowerCase().includes('concentra')) {
    estrategias.corto.push({
      titulo: 'Plan de Diversificación de Riesgo de Clientes',
      descripcion: 'Si >50% ingresos viene de <5 clientes: RED FLAG para valuación. Plan de 90 días: (1) Firma contratos anuales/plurianuales con top clients, (2) Programa agresivo de adquisición en segmento medio ($10-50K ACV), (3) Define límite máximo por cliente (recomendado: no >15% de revenue total).',
      kpis: ['Revenue concentration (HHI index)', 'Customer acquisition rate', 'Contract length promedio']
    });
  } else {
    estrategias.corto.push({
      titulo: 'Sistema de Referidos Estructurado',
      descripcion: 'El mejor "growth hack" es word-of-mouth sistematizado. Diseña programa donde: (1) Sea extremadamente fácil referir (templates, links únicos, 1-click), (2) Haya incentivo claro y valioso (descuentos, cash, features exclusivos), (3) Se trackee religiosamente. Objetivo: 20-30% de nuevos clientes de referidos.',
      kpis: ['Referral rate', 'Viral coefficient (K-factor)', 'CAC canal referidos vs otros canales']
    });
  }
  
  // ESTRATEGIAS MEDIO PLAZO
  if (objetivos.toLowerCase().includes('mercado') || objetivos.toLowerCase().includes('expan') || riesgo === 'disruptivo') {
    estrategias.medio.push({
      titulo: 'Estrategia de Expansión de Mercado (Ansoff Matrix)',
      descripcion: 'Matriz de Ansoff para crecimiento: (1) Penetración de mercado (mismo producto, mismo mercado - más cuota), (2) Desarrollo de producto (nuevo producto, mismo mercado), (3) Desarrollo de mercado (mismo producto, nuevo mercado), (4) Diversificación. Valida con pilotos de $10-20K antes de full commitment. Test 3 mercados/productos simultáneamente.',
      kpis: ['Market share en nuevos segmentos', 'CAC por geografía/vertical', 'Payback period por canal']
    });
  }
  
  estrategias.medio.push({
    titulo: 'Automatización de Procesos Core',
    descripcion: 'Identifica los 5 procesos que consumen más tiempo manual en tu operación (típicamente: onboarding, reporting, follow-ups, billing). Automatiza con stack: Zapier/Make + CRM + Email automation. ROI típico: 30-50% reducción en tiempo, 20% reducción en errores, liberación de FTEs para tareas de mayor valor.',
    kpis: ['Hours saved per process', 'Error rate reduction', 'Cost per transaction', 'Employee satisfaction']
  });
  
  estrategias.medio.push({
    titulo: 'Programa de Customer Success Proactivo',
    descripcion: 'Transforma servicio al cliente de reactivo (ticket-based) a proactivo (outcome-based). Asigna CSMs a cuentas >$XX, con quarterly business reviews, success plans, y intervención temprana. Esto no solo reduce churn sino que aumenta expansion revenue 40-60%.',
    kpis: ['Net Revenue Retention (NRR)', 'Churn rate', 'Expansion revenue %', 'Customer Satisfaction Score']
  });
  
  // ESTRATEGIAS LARGO PLAZO
  if (riesgo === 'disruptivo') {
    estrategias.largo.push({
      titulo: 'Transformación del Modelo de Negocio (Product → Platform)',
      descripcion: 'Evoluciona de modelo transaccional/proyecto a recurrente (subscripción), o de producto a plataforma multi-sided. Ejemplos: Adobe (licenses → Creative Cloud), Salesforce (software → AppExchange), Amazon (retailer → marketplace). Esto multiplica valoración 5-10x pero requiere inversión significativa y visión a 18-24 meses.',
      kpis: ['% recurring revenue', 'Net revenue retention', 'Platform GMV/transactions', 'Developer/partner adoption']
    });
  } else {
    estrategias.largo.push({
      titulo: 'Construcción de Moat Competitivo Sostenible',
      descripcion: 'Los 7 tipos de moat (Hamilton Helmer): (1) Network effects, (2) Switching costs, (3) Brand, (4) Regulatory/licenses, (5) IP/Patents, (6) Cost advantages (scale), (7) Data/AI moat. Define cuál(es) puedes construir realísticamente en 12-18 meses. Para SaaS típicamente: switching costs + data moat.',
      kpis: ['Competitive advantage period (years)', 'Switching cost score', 'Brand value/awareness', 'Proprietary data volume']
    });
  }
  
  estrategias.largo.push({
    titulo: 'Data & Analytics como Ventaja Competitiva',
    descripcion: 'Las empresas verdaderamente data-driven crecen 5-6% más rápido que competidores (McKinsey). Stack recomendado: Data warehouse (BigQuery/Snowflake) + BI tool (Tableau/Looker) + Customer data platform (Segment). Usa datos para: (1) Pricing dinámico, (2) Personalización a escala, (3) Predicción de churn, (4) Optimización de marketing spend.',
    kpis: ['% decisions data-driven', 'Prediction model accuracy', 'Revenue from data products', 'Time to insight']
  });
  
  return estrategias;
}

function calcularKPIs(tamano, riesgo, plan) {
  // KPIs base según tamaño de empresa
  let baseGrowth = {
    'startup': 70,
    'pequena': 50,
    'mediana': 35,
    'grande': 20
  }[tamano] || 40;
  
  // Multiplicador según apetito de riesgo
  const riesgoMultiplier = {
    'conservador': 0.7,
    'moderado': 1.2,
    'disruptivo': 2.0
  }[riesgo] || 1;
  
  // Multiplicador según plan (premium tiene mejor análisis)
  const planMultiplier = plan === 'premium' ? 1.4 : 1;
  
  const growth = Math.floor(baseGrowth * riesgoMultiplier * planMultiplier);
  const opportunities = plan === 'premium' ? 15 : 8;
  const months = Math.max(2, 12 - Math.floor(growth / 8));
  const roi = Math.floor(growth * 0.75);
  
  return {
    growth,
    opportunities,
    months,
    roi,
    growthData: [
      0,
      Math.floor(growth * 0.12),
      Math.floor(growth * 0.28),
      Math.floor(growth * 0.50),
      Math.floor(growth * 0.75),
      growth
    ]
  };
}

function generarExecutiveSummary(sector, tamano, objetivos, kpis) {
  const objetivo1 = objetivos.split('\n')[0] || objetivos.substring(0, 100);
  
  return `
    <strong>Situación Actual:</strong> Empresa ${tamano} en sector ${sector} con objetivo principal de ${objetivo1}. El análisis estratégico identifica oportunidad de crecimiento ${kpis.growth}% anual con implementación disciplinada de iniciativas priorizadas.
    <br><br>
    <strong>Hallazgos Clave:</strong>
    <ul style="margin-left:25px">
      <li>Brecha significativa vs benchmarks de industria en 2-3 métricas críticas (churn, LTV:CAC, NRR)</li>
      <li>Quick wins identificados pueden generar resultados tangibles en ventana de 30-60 días</li>
      <li>Oportunidad clara de expansión en mercados/productos adyacentes con validación de PMF actual</li>
      <li>Riesgo de concentración de clientes/canales debe mitigarse como prioridad #1</li>
      <li>Gaps en sistematización de procesos limitan escalabilidad actual</li>
    </ul>
    <strong>Recomendaciones Estratégicas:</strong> Enfoque en tres pilares: (1) Optimizar unit economics para alcanzar LTV:CAC >3:1, (2) Diversificar fuentes de ingreso y reducir concentración de riesgo, (3) Construir moat competitivo sostenible basado en datos y switching costs.
    <br><br>
    <strong>Proyección Financiera:</strong> Con ejecución disciplinada, proyectamos ${kpis.roi}% ROI en 18 meses con inversión moderada (~10-15% de revenue actual). Escenario base: ${kpis.growth}% crecimiento anual, mejora de márgenes en 8-12 puntos porcentuales.
  `;
}

function generarFiveForces(sector) {
  return {
    rivalidad: {
      nivel: 'Alto',
      analisis: `La competencia en ${sector} es intensa con múltiples players establecidos y nuevos entrantes. Diferenciación clara y defensible es crítica para sobrevivir. Estrategia recomendada: especialización vertical o funcional (ser #1 en un nicho vs #5 en mercado general).`
    },
    nuevosEntrantes: {
      nivel: 'Medio',
      analisis: `Barreras de entrada son moderadas. La tecnología moderna (cloud, no-code) reduce costos iniciales pero aumenta velocidad de nuevos competidores. Ventana de 18-24 meses para construir moat defensivo antes de que mercado se comoditice.`
    },
    poderProveedores: {
      nivel: 'Bajo-Medio',
      analisis: `Dependencia de proveedores tecnológicos (AWS, Google Cloud, SaaS tools) pero mercado es competitivo con buenas alternativas. Oportunidad: diversificar stack tecnológico para reducir vendor lock-in y negociar mejores términos.`
    },
    poderCompradores: {
      nivel: 'Medio-Alto',
      analisis: `Los clientes tienen múltiples alternativas disponibles y switching costs son típicamente bajos en fase inicial. Estrategia crítica: aumentar stickiness mediante integraciones profundas, data lock-in, y demostración constante de ROI mensurable.`
    },
    sustitutos: {
      nivel: 'Medio',
      analisis: `Riesgo latente de soluciones alternativas, cambios en comportamiento de consumo, o disrupciones tecnológicas (ej: AI que automatiza tu solución). Defensa: innovación continua y estar 2-3 pasos adelante de mercado.`
    }
  };
}

function generarSWOTAvanzado(sector, tamano, problemas, objetivos) {
  return {
    fortalezas: [
      `Conocimiento profundo y especializado del sector ${sector}`,
      'Equipo fundador comprometido con track record demostrado',
      'Base de clientes existente que puede expandirse (land & expand)',
      'Agilidad y velocidad de ejecución vs competidores grandes y lentos',
      'Cultura de innovación y aprendizaje rápido'
    ],
    debilidades: [
      'Procesos operativos no completamente sistematizados ni documentados',
      'Recursos limitados (capital, talento) vs players enterprise con bolsillos profundos',
      problemas.split('\n')[0] || 'Desafíos operacionales identificados en análisis',
      'Brand awareness limitado fuera de early adopters',
      'Dependencia de fundadores en decisiones críticas (no delegable aún)'
    ],
    oportunidades: [
      'Tendencia de digitalización acelerada post-COVID en todos los sectores',
      'Segmentos de mercado desatendidos o mal servidos por incumbentes',
      'Partnerships estratégicos con empresas complementarias (no competidoras)',
      'Expansión geográfica a mercados emergentes de alto crecimiento',
      'M&A oportunista de competidores pequeños o distressed assets',
      'Nuevas tecnologías (AI, automation) que pueden dar ventaja temprana'
    ],
    amenazas: [
      'Competidores con más recursos pueden copiar y out-spend en marketing',
      'Cambios regulatorios en la industria (privacy, compliance)',
      'Ciclos económicos adversos que reducen presupuestos de clientes',
      'Guerra por talento: difícil atraer y retener A-players',
      'Cambios tecnológicos disruptivos que pueden hacer obsoleto el producto',
      'Concentración de clientes/canales crea vulnerabilidad estructural'
    ],
    estrategiasCruzadas: [
      '<strong>Fortaleza-Oportunidad:</strong> Usar agilidad de ejecución para capturar tendencias emergentes (ej: AI, automation) antes que competencia legacy pueda pivotar.',
      '<strong>Fortaleza-Amenaza:</strong> Aprovechar conocimiento profundo del sector para anticipar cambios regulatorios y posicionar solución como compliance-friendly.',
      '<strong>Debilidad-Oportunidad:</strong> Usar partnerships estratégicos para compensar limitaciones de recursos (co-marketing, revenue share, reselling).',
      '<strong>Debilidad-Amenaza:</strong> Profesionalizar procesos y management ahora para reducir vulnerabilidad ante competidores better-funded en guerra de attrition.'
    ]
  };
}

function generarProyeccionesFinancieras(kpis) {
  const baseGrowth = kpis.growth;
  
  return {
    conservador: {
      crecimiento: Math.floor(baseGrowth * 0.6),
      descripcion: 'Escenario downside: Ejecución moderada, headwinds de mercado, competencia más agresiva de lo esperado',
      supuestos: 'Sin cambios mayores en modelo de negocio, adopción lenta de nuevas iniciativas, retención de equipo clave al 80%'
    },
    base: {
      crecimiento: baseGrowth,
      descripcion: 'Escenario most-likely: Implementación exitosa de roadmap, condiciones de mercado estables',
      supuestos: 'Ejecución sólida de quick wins, contratación de 2-3 roles clave, presupuesto de marketing aumenta 30%, retención clientes mejora 15%'
    },
    optimista: {
      crecimiento: Math.floor(baseGrowth * 1.8),
      descripcion: 'Escenario upside: Ejecución excepcional, viento de cola de mercado, posible funding',
      supuestos: 'Todo sale bien, product-market fit en nuevo segmento, viral growth despega, fundraising exitoso permite acelerar'
    },
    recomendacion: 'Planifica operaciones y presupuesto con escenario BASE, prepárate mentalmente para escenario CONSERVADOR (plan B), pero mantén optionalidad para capturar escenario OPTIMISTA si señales tempranas son positivas. Revisa proyecciones cada trimestre y ajusta.'
  };
}

// ============================================
// RENDERIZADO DE RESULTADOS
// ============================================
function renderResultados() {
  const { diagnostico, quickWins, estrategias, executiveSummary, fiveForces, swot, proyecciones } = analisisCompleto;
  const { plan } = empresaData;
  
  let html = `
    <div style="background:var(--grad); color:#fff; padding:35px; border-radius:var(--radius); margin-bottom:30px; text-align:center">
      <h2 style="font-size:2.2em; margin-bottom:12px; font-weight:700">✨ Consultoría Estratégica Completada</h2>
      <p style="font-size:1.15em">${plan === 'premium' ? 'Engagement Premium con metodología McKinsey/BCG' : 'Diagnóstico Inicial Profesional'}</p>
    </div>
  `;
  
  // EXECUTIVE SUMMARY (solo premium)
  if (plan === 'premium' && executiveSummary) {
    html += `
      <div class="result-box executive-summary">
        <h3>📋 Executive Summary</h3>
        <div style="font-size:1.05em; line-height:1.9">${executiveSummary}</div>
      </div>
    `;
  }
  
  // DIAGNÓSTICO
  html += `
    <div class="result-box">
      <h3>🔍 Diagnóstico Estratégico Profundo</h3>
      <div style="font-size:1.05em; line-height:1.85">${diagnostico}</div>
    </div>
  `;
  
  // QUICK WINS
  html += `
    <div class="result-box">
      <h3>⚡ Quick Wins - Resultados en 30-60 días</h3>
      <p style="margin-bottom:20px; color:#666; font-style:italic">
        Acciones de alto impacto que puedes implementar inmediatamente para generar resultados tangibles.
      </p>
  `;
  
  quickWins.forEach((win, index) => {
    html += `
      <div class="quick-win-card">
        <div class="quick-win-header">
          <div class="quick-win-title">${index + 1}. ${win.titulo}</div>
          <span class="badge-impacto badge-${win.impacto.toLowerCase()}">${win.impacto} Impacto</span>
        </div>
        <p style="line-height:1.7; margin-bottom:8px">${win.descripcion}</p>
        <p style="font-size:.9em; color:#666"><strong>Timeline:</strong> ${win.timeline}</p>
      </div>
    `;
  });
  
  html += `</div>`;
  
  // ESTRATEGIAS CORTO PLAZO
  html += `
    <div class="result-box">
      <h3>📊 Estrategias Corto Plazo (0-3 meses)</h3>
      <p style="margin-bottom:15px; color:#666">Iniciativas para construir momentum y generar tracción inicial.</p>
      <ul>
  `;
  
  estrategias.corto.forEach(est => {
    html += `
      <li style="margin-bottom:20px">
        <strong style="font-size:1.1em">${est.titulo}:</strong><br>
        ${est.descripcion}
        <br><em style="color:#666; font-size:.95em">📈 KPIs: ${est.kpis.join(', ')}</em>
      </li>
    `;
  });
  
  html += `</ul></div>`;
  
  // ESTRATEGIAS MEDIO PLAZO
  html += `
    <div class="result-box">
      <h3>🚀 Estrategias Medio Plazo (3-6 meses)</h3>
      <p style="margin-bottom:15px; color:#666">Iniciativas para construir ventajas competitivas sostenibles.</p>
      <ul>
  `;
  
  estrategias.medio.forEach(est => {
    html += `
      <li style="margin-bottom:20px">
        <strong style="font-size:1.1em">${est.titulo}:</strong><br>
        ${est.descripcion}
        <br><em style="color:#666; font-size:.95em">📈 KPIs: ${est.kpis.join(', ')}</em>
      </li>
    `;
  });
  
  html += `</ul></div>`;
  
  // ESTRATEGIAS LARGO PLAZO
  html += `
    <div class="result-box">
      <h3>🎯 Estrategias Largo Plazo (6-12 meses)</h3>
      <p style="margin-bottom:15px; color:#666">Iniciativas transformacionales para cambiar el juego competitivo.</p>
      <ul>
  `;
  
  estrategias.largo.forEach(est => {
    html += `
      <li style="margin-bottom:20px">
        <strong style="font-size:1.1em">${est.titulo}:</strong><br>
        ${est.descripcion}
        <br><em style="color:#666; font-size:.95em">📈 KPIs: ${est.kpis.join(', ')}</em>
      </li>
    `;
  });
  
  html += `</ul></div>`;
  
  // CONTENIDO PREMIUM
  if (plan === 'premium') {
    
    // FIVE FORCES
    if (fiveForces) {
      html += `
        <div class="result-box premium-box">
          <h3>⭐ Análisis Five Forces de Porter</h3>
          <p style="margin-bottom:20px; opacity:.9">Framework estratégico para entender dinámica competitiva de tu industria.</p>
          
          <h4>1. Rivalidad Competitiva - ${fiveForces.rivalidad.nivel}</h4>
          <p style="margin-bottom:15px">${fiveForces.rivalidad.analisis}</p>
          
          <h4>2. Amenaza de Nuevos Entrantes - ${fiveForces.nuevosEntrantes.nivel}</h4>
          <p style="margin-bottom:15px">${fiveForces.nuevosEntrantes.analisis}</p>
          
          <h4>3. Poder de Proveedores - ${fiveForces.poderProveedores.nivel}</h4>
          <p style="margin-bottom:15px">${fiveForces.poderProveedores.analisis}</p>
          
          <h4>4. Poder de Compradores - ${fiveForces.poderCompradores.nivel}</h4>
          <p style="margin-bottom:15px">${fiveForces.poderCompradores.analisis}</p>
          
          <h4>5. Amenaza de Sustitutos - ${fiveForces.sustitutos.nivel}</h4>
          <p>${fiveForces.sustitutos.analisis}</p>
        </div>
      `;
    }
    
    // SWOT AVANZADO
    if (swot) {
      html += `
        <div class="result-box premium-box">
          <h3>⭐ Análisis SWOT Avanzado con Estrategias Cruzadas</h3>
          
          <h4>💪 Fortalezas (Strengths)</h4>
          <ul>${swot.fortalezas.map(f => `<li>${f}</li>`).join('')}</ul>
          
          <h4>⚠️ Debilidades (Weaknesses)</h4>
          <ul>${swot.debilidades.map(d => `<li>${d}</li>`).join('')}</ul>
          
          <h4>🌟 Oportunidades (Opportunities)</h4>
          <ul>${swot.oportunidades.map(o => `<li>${o}</li>`).join('')}</ul>
          
          <h4>⚡ Amenazas (Threats)</h4>
          <ul>${swot.amenazas.map(a => `<li>${a}</li>`).join('')}</ul>
          
          <h4 style="margin-top:25px">🎯 Estrategias Cruzadas SWOT</h4>
          <ul>${swot.estrategiasCruzadas.map(e => `<li>${e}</li>`).join('')}</ul>
        </div>
      `;
    }
    
    // PROYECCIONES FINANCIERAS
    if (proyecciones) {
      html += `
        <div class="result-box premium-box">
          <h3>⭐ Proyecciones Financieras (3 Escenarios)</h3>
          
          <div style="margin:20px 0; padding:20px; background:rgba(255,255,255,.05); border-radius:12px">
            <h4>🛡️ Escenario Conservador: +${proyecciones.conservador.crecimiento}% anual</h4>
            <p style="margin:10px 0">${proyecciones.conservador.descripcion}</p>
            <p style="font-size:.9em; opacity:.8">${proyecciones.conservador.supuestos}</p>
          </div>
          
          <div style="margin:20px 0; padding:20px; background:rgba(255,255,255,.1); border-radius:12px">
            <h4>⚖️ Escenario Base (Most Likely): +${proyecciones.base.crecimiento}% anual</h4>
            <p style="margin:10px 0">${proyecciones.base.descripcion}</p>
            <p style="font-size:.9em; opacity:.8">${proyecciones.base.supuestos}</p>
          </div>
          
          <div style="margin:20px 0; padding:20px; background:rgba(255,255,255,.15); border-radius:12px">
            <h4>🚀 Escenario Optimista: +${proyecciones.optimista.crecimiento}% anual</h4>
            <p style="margin:10px 0">${proyecciones.optimista.descripcion}</p>
            <p style="font-size:.9em; opacity:.8">${proyecciones.optimista.supuestos}</p>
          </div>
          
          <p style="margin-top:20px; padding:15px; background:rgba(255,215,0,.2); border-radius:8px">
            <strong>💡 Recomendación:</strong> ${proyecciones.recomendacion}
          </p>
        </div>
      `;
    }
    
  } else {
    // CTA para upgrade a premium
    html += `
      <div style="background:linear-gradient(135deg,gold,#ffed4e); padding:35px; border-radius:var(--radius); text-align:center; margin-top:35px; color:#111">
        <h3 style="font-size:1.9em; margin-bottom:18px; color:#111">🌟 ¿Quieres el análisis completo?</h3>
        <p style="font-size:1.15em; margin-bottom:25px; line-height:1.7">
          Desbloquea <strong>Five Forces de Porter, SWOT avanzado con estrategias cruzadas, 3 escenarios de proyecciones financieras, roadmap 18 meses, matriz impacto/esfuerzo</strong> y mucho más con el Plan Premium.
        </p>
        <button class="btn" onclick="cambiarTab('planes')" style="background:linear-gradient(135deg,#1a1a2e,#16213e); font-size:1.15em; padding:18px 40px">
          ⭐ Ver Plan Premium
        </button>
      </div>
    `;
  }
  
  // CTA para ir al dashboard
  html += `
    <div style="text-align:center; margin:40px 0">
      <button class="btn" onclick="cambiarTab('dashboard')" style="font-size:1.2em; padding:18px 45px">
        📊 Ver Dashboard Completo con Métricas
      </button>
    </div>
  `;
  
  document.getElementById('resultadosContent').innerHTML = html;
}

// ============================================
// DASHBOARD
// ============================================
function initChart() {
  const ctx = document.getElementById('chart').getContext('2d');
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'],
      datasets: [{
        label: 'Crecimiento Proyectado (%)',
        data: [0, 0, 0, 0, 0, 0],
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#667eea'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(0,0,0,0.8)',
          padding: 12
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          },
          grid: {
            color: 'rgba(0,0,0,0.05)'
          }
        },
        x: {
          grid: {
            color: 'rgba(0,0,0,0.05)'
          }
        }
      }
    }
  });
}

function actualizarDashboard(kpis) {
  // Animar KPIs
  animateKPI('growth', kpis.growth, '%');
  animateKPI('opps', kpis.opportunities, '');
  animateKPI('tiempo', kpis.months, 'm');
  animateKPI('roi', kpis.roi, '%');
  
  // Actualizar gráfico
  if (chart) {
    chart.data.datasets[0].data = kpis.growthData;
    chart.update('active');
  }
}

function animateKPI(elementId, targetValue, suffix) {
  const element = document.getElementById(elementId);
  let currentValue = 0;
  const increment = targetValue / 50;
  const duration = 1500;
  const frameTime = duration / 50;
  
  const timer = setInterval(() => {
    currentValue += increment;
    if (currentValue >= targetValue) {
      currentValue = targetValue;
      clearInterval(timer);
    }
    element.textContent = Math.floor(currentValue) + suffix;
  }, frameTime);
}

//