import type { MedicalService } from "@/types/schema";

export const services: MedicalService[] = [
  {
    id: "sv-cirugia-columna-minima-invasiva",
    slug: "cirugia-columna-minima-invasiva",
    name: "Cirugía de Columna Mínimamente Invasiva",
    description:
      "Técnica quirúrgica que corrige problemas de columna a través de incisiones pequeñas, con menor daño a los músculos y tejidos circundantes que la cirugía abierta tradicional.",
    longDescription:
      "La cirugía de columna mínimamente invasiva utiliza instrumental especializado y, en muchos casos, guía con imagen en tiempo real para tratar hernias de disco, estenosis del canal lumbar y escoliosis a través de incisiones de pocos centímetros. Al preservar la musculatura paravertebral, reduce el sangrado, el dolor postoperatorio y el tiempo de hospitalización en comparación con la cirugía abierta, sin sacrificar la precisión del procedimiento.",
    type: "hospitalario",
    anesthesiaType: "General o regional, según el caso",
    duration: "1 a 3 horas, según la complejidad",
    recoveryTime: "2 a 4 semanas para actividades ligeras",
    isPainful: false,
    benefits: [
      "Incisiones pequeñas con menor cicatriz",
      "Menor daño a músculos y tejidos circundantes",
      "Recuperación más rápida que la cirugía abierta",
      "Menor sangrado durante el procedimiento",
      "Estancia hospitalaria más corta",
    ],
    postOpRecommendations: [
      "Caminar progresivamente desde el primer día según indicación médica",
      "Evitar cargar peso durante las primeras semanas",
      "Asistir a las sesiones de rehabilitación indicadas",
      "Usar la faja o soporte lumbar indicado, si aplica",
    ],
    technicalSpecs: {
      Técnica: "Abordaje mínimamente invasivo con instrumental especializado",
      Hospitalización: "1 a 2 días en la mayoría de los casos",
    },
    faqs: [
      {
        question: "¿En qué se diferencia de la cirugía de columna tradicional?",
        answer:
          "La diferencia principal es el tamaño de la incisión y el respeto a la musculatura paravertebral: en vez de una incisión amplia, se trabaja a través de pequeños accesos, lo que reduce el dolor y acelera la recuperación.",
      },
      {
        question: "¿Qué condiciones se tratan con esta técnica?",
        answer:
          "Se utiliza principalmente en hernias de disco, estenosis del canal lumbar y algunos casos de escoliosis, siempre que la anatomía y el tipo de problema lo permitan.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-lumbalgia", "d-estenosis-canal-lumbar", "d-escoliosis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/cirugia-columna-minima-invasiva.jpg",
    seo: {
      title: "Cirugía de Columna Mínimamente Invasiva",
      description: "Cirugía de columna mínimamente invasiva: menor cicatriz, menor dolor y recuperación más rápida, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["cirugía de columna mínimamente invasiva", "cirugía de columna", "cirujano de columna Chiapas"],
    },
  },
  {
    id: "sv-discectomia-endoscopica-lumbar",
    slug: "discectomia-endoscopica-lumbar",
    name: "Discectomía Endoscópica Lumbar",
    description:
      "Resección de hernia de disco lumbar mediante endoscopia, a través de una incisión de apenas unos milímetros, para liberar la raíz nerviosa comprimida.",
    longDescription:
      "La discectomía endoscópica lumbar es un procedimiento de alta precisión en el que se introduce una cámara endoscópica y el instrumental quirúrgico a través de una incisión mínima para retirar el fragmento de disco que comprime el nervio. Al evitar la disección amplia de tejidos, permite una recuperación notablemente más rápida que la discectomía abierta tradicional, siendo una opción preferida cuando el manejo conservador de una hernia de disco no es suficiente.",
    type: "hospitalario",
    anesthesiaType: "Regional o general, según el caso",
    duration: "45 minutos a 1.5 horas",
    recoveryTime: "1 a 2 semanas para actividades ligeras",
    isPainful: false,
    benefits: [
      "Incisión de apenas milímetros",
      "Alivio rápido del dolor irradiado a la pierna o el brazo",
      "Mínimo daño muscular",
      "Alta frecuentemente el mismo día o al siguiente",
    ],
    postOpRecommendations: [
      "Evitar cargar peso durante las primeras semanas",
      "Caminar de forma progresiva según indicación médica",
      "Acudir a la revisión postoperatoria programada",
    ],
    faqs: [
      {
        question: "¿Cuánto tiempo dura el alivio del dolor tras la cirugía?",
        answer:
          "La mayoría de los pacientes nota una mejoría significativa del dolor irradiado a la pierna o el brazo en los primeros días posteriores al procedimiento, aunque la recuperación completa de la fuerza puede tomar algunas semanas más.",
      },
      {
        question: "¿Es lo mismo que una discectomía abierta?",
        answer:
          "No. La discectomía endoscópica usa una cámara e instrumental de milímetros de diámetro a través de una incisión mínima, mientras que la discectomía abierta requiere una incisión más amplia y mayor disección muscular.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-ciatica"],
    lastReviewed: "2026-12-15",
    image: "/images/services/discectomia-endoscopica-lumbar.jpg",
    seo: {
      title: "Discectomía Endoscópica Lumbar",
      description: "Resección de hernia de disco lumbar por endoscopia: procedimiento mínimamente invasivo con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["discectomía endoscópica", "resección de hernia de disco", "endoscopia de columna"],
    },
  },
  {
    id: "sv-cirugia-endoscopica-columna",
    slug: "cirugia-endoscopica-columna",
    name: "Cirugía Endoscópica de Columna",
    description:
      "Abordaje endoscópico avanzado para tratar distintas condiciones de la columna a través de accesos mínimos, con visualización directa en alta definición.",
    longDescription:
      "La cirugía endoscópica de columna es una técnica de adiestramiento especializado que permite al cirujano visualizar directamente las estructuras de la columna (discos, raíces nerviosas, articulaciones) a través de una cámara de alta definición introducida por un acceso de pocos milímetros. Se utiliza en hernias de disco de difícil acceso, estenosis foraminal y algunos casos de espondilolistesis, combinando la precisión de la cirugía abierta con la mínima invasión del abordaje endoscópico.",
    type: "hospitalario",
    anesthesiaType: "Regional o general, según el caso",
    duration: "1 a 2 horas",
    recoveryTime: "2 a 3 semanas para actividades ligeras",
    isPainful: false,
    benefits: [
      "Visualización directa en alta definición de las estructuras afectadas",
      "Acceso mínimo con menor daño a tejidos sanos",
      "Opción para hernias o compresiones de difícil acceso con otras técnicas",
      "Recuperación más rápida que un abordaje abierto equivalente",
    ],
    postOpRecommendations: [
      "Reposo relativo según indicación médica las primeras semanas",
      "Evitar cargar peso o hacer esfuerzos bruscos",
      "Seguimiento clínico postoperatorio programado",
    ],
    faqs: [
      {
        question: "¿Qué formación requiere esta técnica?",
        answer:
          "Requiere adiestramiento específico en cirugía endoscópica de columna, distinto del entrenamiento general en cirugía de columna, ya que exige dominio del manejo endoscópico y la anatomía vista desde este abordaje.",
      },
      {
        question: "¿Deja menos cicatriz que otras técnicas de columna?",
        answer:
          "Sí, la incisión es de apenas unos milímetros, considerablemente menor que incluso otros abordajes mínimamente invasivos, lo que se traduce en una cicatriz casi imperceptible en la mayoría de los casos.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-espondilolistesis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/cirugia-endoscopica-columna.jpg",
    seo: {
      title: "Cirugía Endoscópica de Columna",
      description: "Cirugía endoscópica de columna con visualización de alta definición, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["cirugía endoscópica de columna", "endoscopia de columna", "cirujano de columna"],
    },
  },
  {
    id: "sv-vertebroplastia",
    slug: "vertebroplastia",
    name: "Vertebroplastia",
    description:
      "Procedimiento mínimamente invasivo que estabiliza una vértebra fracturada mediante la inyección de cemento óseo, aliviando el dolor de forma rápida.",
    longDescription:
      "La vertebroplastia se realiza guiada por imagen (fluoroscopia): a través de una aguja introducida en la vértebra fracturada, generalmente por osteoporosis, se inyecta cemento óseo que estabiliza de inmediato el cuerpo vertebral. Es un procedimiento ambulatorio o de corta estancia que suele aliviar el dolor de forma notable en los primeros días, permitiendo al paciente retomar la movilidad sin esperar la consolidación natural (y más lenta) del hueso.",
    type: "hospitalario",
    anesthesiaType: "Sedación con anestesia local",
    duration: "30 a 60 minutos",
    recoveryTime: "Pocos días para actividades cotidianas ligeras",
    isPainful: false,
    benefits: [
      "Alivio rápido del dolor por fractura vertebral",
      "Procedimiento de corta duración",
      "Estabiliza la vértebra de inmediato",
      "Recuperación considerablemente más rápida que el manejo conservador",
    ],
    postOpRecommendations: [
      "Reposo breve el día del procedimiento",
      "Reincorporación gradual a actividades cotidianas",
      "Continuar el manejo de la osteoporosis de fondo con el médico tratante",
    ],
    faqs: [
      {
        question: "¿La vertebroplastia cura la osteoporosis?",
        answer:
          "No. La vertebroplastia estabiliza la vértebra ya fracturada y alivia el dolor, pero el manejo de la osteoporosis de fondo (para prevenir nuevas fracturas) requiere tratamiento médico aparte.",
      },
      {
        question: "¿Qué tan rápido mejora el dolor después del procedimiento?",
        answer:
          "Muchos pacientes reportan alivio significativo del dolor en las primeras 24 a 48 horas posteriores al procedimiento, aunque la respuesta puede variar según cada caso.",
      },
    ],
    relatedConditions: ["d-fractura-vertebral-osteoporosis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/vertebroplastia.jpg",
    seo: {
      title: "Vertebroplastia: Tratamiento de Fractura Vertebral",
      description: "Vertebroplastia para fracturas vertebrales por osteoporosis, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["vertebroplastia", "fractura vertebral", "cemento óseo", "cirujano de columna"],
    },
  },
  {
    id: "sv-artrodesis-vertebral",
    slug: "artrodesis-vertebral",
    name: "Artrodesis Vertebral (Fusión Espinal)",
    description:
      "Procedimiento que fusiona dos o más vértebras para estabilizar la columna cuando existe inestabilidad, deslizamiento o deformidad significativa.",
    longDescription:
      "La artrodesis vertebral, o fusión espinal, utiliza injerto óseo y, con frecuencia, implantes (tornillos y barras) para unir de forma permanente dos o más vértebras, eliminando el movimiento anormal entre ellas. Se indica en espondilolistesis con inestabilidad, estenosis del canal lumbar con deslizamiento asociado y escoliosis progresiva, siempre después de que las opciones conservadoras y menos invasivas se hayan agotado.",
    type: "hospitalario",
    anesthesiaType: "General",
    duration: "2 a 4 horas, según el número de niveles",
    recoveryTime: "6 a 12 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Estabiliza segmentos vertebrales inestables",
      "Corrige deformidades progresivas de la columna",
      "Alivia el dolor asociado a la inestabilidad vertebral",
    ],
    postOpRecommendations: [
      "Uso de soporte u ortesis lumbar según indicación",
      "Programa de rehabilitación progresiva supervisado",
      "Evitar cargar peso y movimientos de torsión durante la consolidación ósea",
    ],
    faqs: [
      {
        question: "¿Pierdo movilidad de la columna después de una artrodesis?",
        answer:
          "Se pierde el movimiento específico del segmento fusionado, pero el resto de la columna mantiene su movilidad habitual; el objetivo del procedimiento es eliminar el movimiento doloroso de un segmento inestable, no limitar la columna completa.",
      },
      {
        question: "¿Cuánto tiempo tarda en consolidar la fusión?",
        answer:
          "La consolidación ósea completa suele tomar entre 6 y 12 meses, aunque la mejoría funcional y del dolor suele notarse mucho antes, conforme avanza la rehabilitación.",
      },
    ],
    relatedConditions: ["d-estenosis-canal-lumbar", "d-escoliosis", "d-espondilolistesis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/artrodesis-vertebral.jpg",
    seo: {
      title: "Artrodesis Vertebral (Fusión Espinal)",
      description: "Artrodesis vertebral para inestabilidad y deformidad de columna, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["artrodesis vertebral", "fusión espinal", "cirugía de columna", "espondilolistesis"],
    },
  },
  {
    id: "sv-osteosintesis-fracturas",
    slug: "osteosintesis-fracturas",
    name: "Osteosíntesis de Fracturas",
    description:
      "Fijación quirúrgica de huesos fracturados con placas, tornillos o clavos intramedulares, para restaurar la alineación y permitir la consolidación ósea.",
    longDescription:
      "La osteosíntesis es el tratamiento quirúrgico estándar para fracturas que requieren fijación interna, especialmente fracturas de cadera y otras fracturas de huesos largos. Mediante placas, tornillos o clavos intramedulares, se devuelve la alineación correcta al hueso fracturado y se le da la estabilidad necesaria para consolidar, permitiendo una movilización más temprana que el manejo con yeso o tracción.",
    type: "hospitalario",
    anesthesiaType: "Regional o general, según la fractura",
    duration: "1 a 3 horas, según el tipo de fractura",
    recoveryTime: "6 a 12 semanas, según la localización",
    isPainful: true,
    benefits: [
      "Restaura la alineación ósea correcta",
      "Permite movilización más temprana que el manejo conservador",
      "Reduce el riesgo de complicaciones por inmovilidad prolongada",
    ],
    postOpRecommendations: [
      "Iniciar rehabilitación temprana según indicación médica",
      "Seguir el programa de carga progresiva de la extremidad",
      "Acudir a controles radiográficos de seguimiento",
    ],
    faqs: [
      {
        question: "¿Se retiran las placas o tornillos después de la cirugía?",
        answer:
          "No siempre. En la mayoría de los adultos, el material de osteosíntesis se deja de forma permanente salvo que cause molestias específicas; la decisión de retirarlo se evalúa de forma individual.",
      },
      {
        question: "¿Cuánto tiempo después de la cirugía puedo apoyar la pierna?",
        answer:
          "Depende del tipo de fractura y la fijación utilizada: algunas permiten apoyo parcial casi inmediato, mientras que otras requieren varias semanas sin carga completa, siempre según lo indique el cirujano con base en el control radiográfico.",
      },
    ],
    relatedConditions: [
      "d-fractura-cadera",
      "d-fractura-muneca",
      "d-fractura-tobillo",
      "d-fractura-clavicula-hombro",
      "d-fractura-femur-tibia",
    ],
    lastReviewed: "2026-12-15",
    image: "/images/services/osteosintesis-fracturas.jpg",
    seo: {
      title: "Osteosíntesis de Fracturas",
      description: "Fijación quirúrgica de fracturas óseas con placas, tornillos o clavos, con el Dr. Pedro Pablo Navarro, traumatólogo en Tuxtla Gutiérrez.",
      keywords: ["osteosíntesis", "fijación de fracturas", "traumatólogo Tuxtla Gutiérrez", "fractura de cadera"],
    },
  },
  {
    id: "sv-protesis-rodilla",
    slug: "protesis-rodilla",
    name: "Prótesis de Rodilla (Artroplastia Total de Rodilla)",
    description:
      "Reemplazo de las superficies articulares dañadas de la rodilla con un implante protésico, indicado en artrosis avanzada que no responde a tratamiento conservador.",
    longDescription:
      "La prótesis de rodilla o artroplastia total sustituye las superficies articulares desgastadas por el componente femoral, tibial y, en algunos casos, rotuliano de un implante protésico, eliminando el contacto hueso con hueso que genera el dolor de la gonartrosis avanzada. Es uno de los procedimientos ortopédicos con mejores resultados funcionales reportados a largo plazo cuando se indica en el paciente y momento correctos.",
    type: "hospitalario",
    anesthesiaType: "Regional o general",
    duration: "1.5 a 2.5 horas",
    recoveryTime: "6 a 12 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Elimina el dolor articular de origen artrósico",
      "Restaura el rango de movimiento funcional de la rodilla",
      "Mejora significativa en la capacidad de caminar",
      "Implantes con vida útil prolongada (15-20 años en promedio)",
    ],
    postOpRecommendations: [
      "Iniciar fisioterapia desde el día siguiente a la cirugía",
      "Uso de andadera o bastón durante las primeras semanas",
      "Evitar actividades de alto impacto de forma permanente",
    ],
    faqs: [
      {
        question: "¿A qué edad se recomienda una prótesis de rodilla?",
        answer:
          "No depende solo de la edad, sino del grado de desgaste articular y la limitación funcional del paciente; se indica cuando el dolor y la limitación afectan de forma significativa la vida diaria pese al tratamiento conservador.",
      },
      {
        question: "¿Podré volver a hacer ejercicio después de la cirugía?",
        answer:
          "Sí, actividades de bajo impacto como caminar, nadar o andar en bicicleta son recomendables y bien toleradas después de la recuperación; se recomienda evitar actividades de alto impacto repetido.",
      },
    ],
    relatedConditions: ["d-gonartrosis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/protesis-rodilla.jpg",
    seo: {
      title: "Prótesis de Rodilla (Artroplastia Total de Rodilla)",
      description: "Prótesis de rodilla para artrosis avanzada, con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["prótesis de rodilla", "artroplastia de rodilla", "artrosis de rodilla", "ortopedista"],
    },
  },
  {
    id: "sv-protesis-cadera",
    slug: "protesis-cadera",
    name: "Prótesis de Cadera (Artroplastia Total de Cadera)",
    description:
      "Reemplazo de la articulación de la cadera dañada por artrosis o fractura con un implante protésico, para eliminar el dolor y recuperar la movilidad.",
    longDescription:
      "La prótesis de cadera sustituye la cabeza del fémur y el acetábulo dañados por componentes protésicos que replican el movimiento natural de la articulación. Se indica en coxartrosis avanzada y en ciertas fracturas de cadera donde la fijación del hueso propio no es viable, devolviendo al paciente la capacidad de caminar sin dolor en la gran mayoría de los casos.",
    type: "hospitalario",
    anesthesiaType: "Regional o general",
    duration: "1.5 a 2.5 horas",
    recoveryTime: "6 a 12 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Elimina el dolor articular de la cadera",
      "Recupera la movilidad y la marcha funcional",
      "Implantes con vida útil prolongada (15-20 años en promedio)",
    ],
    postOpRecommendations: [
      "Fisioterapia temprana para recuperar la marcha",
      "Evitar ciertos movimientos de la cadera durante las primeras semanas (indicados por el equipo médico)",
      "Uso de andadera o bastón durante la fase inicial",
    ],
    faqs: [
      {
        question: "¿Cuánto tiempo debo usar bastón después de la cirugía?",
        answer:
          "Generalmente entre 3 y 6 semanas, dependiendo de la evolución de cada paciente y de lo que indique el programa de rehabilitación específico.",
      },
      {
        question: "¿Hay movimientos que debo evitar después de una prótesis de cadera?",
        answer:
          "Sí, durante las primeras semanas se recomienda evitar ciertas posiciones de flexión o rotación extrema de la cadera que podrían favorecer una luxación, según la técnica quirúrgica utilizada e indicación específica del cirujano.",
      },
    ],
    relatedConditions: ["d-coxartrosis", "d-fractura-cadera"],
    lastReviewed: "2026-12-15",
    image: "/images/services/protesis-cadera.jpg",
    seo: {
      title: "Prótesis de Cadera (Artroplastia Total de Cadera)",
      description: "Prótesis de cadera para artrosis avanzada o fractura, con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["prótesis de cadera", "artroplastia de cadera", "artrosis de cadera", "ortopedista"],
    },
  },
  {
    id: "sv-artroscopia-rodilla",
    slug: "artroscopia-rodilla",
    name: "Artroscopia de Rodilla",
    description:
      "Procedimiento mínimamente invasivo que permite diagnosticar y tratar lesiones de meniscos, ligamentos y cartílago dentro de la rodilla.",
    longDescription:
      "La artroscopia de rodilla utiliza una cámara miniatura e instrumental especializado introducidos a través de pequeñas incisiones para visualizar directamente el interior de la articulación y tratar lesiones meniscales, de cartílago o ligamentarias. Es ampliamente utilizada tanto en lesiones deportivas como en artrosis temprana, con una recuperación considerablemente más rápida que la cirugía abierta de rodilla.",
    type: "ambulatorio",
    anesthesiaType: "Regional",
    duration: "30 a 90 minutos",
    recoveryTime: "2 a 6 semanas, según la lesión tratada",
    isPainful: false,
    benefits: [
      "Incisiones mínimas y cicatrices pequeñas",
      "Procedimiento ambulatorio en la mayoría de los casos",
      "Permite diagnóstico y tratamiento en el mismo procedimiento",
      "Recuperación más rápida que la cirugía abierta",
    ],
    postOpRecommendations: [
      "Elevar y aplicar hielo en la rodilla las primeras 48 horas",
      "Iniciar fisioterapia según el tipo de lesión tratada",
      "Uso de muletas durante los primeros días si así se indica",
    ],
    faqs: [
      {
        question: "¿Qué lesiones se tratan con artroscopia de rodilla?",
        answer:
          "Principalmente lesiones de menisco, lesiones condrales (cartílago) y algunas lesiones ligamentarias, además de permitir limpieza articular en ciertos casos de artrosis temprana.",
      },
      {
        question: "¿Cuánto tiempo de incapacidad implica una artroscopia de rodilla?",
        answer:
          "Para trabajos de oficina, muchos pacientes se reincorporan en 1-2 semanas; en trabajos de esfuerzo físico o que exigen estar de pie el tiempo suele ser mayor, según la lesión tratada.",
      },
    ],
    relatedConditions: ["d-gonartrosis", "d-lesiones-deportivas"],
    lastReviewed: "2026-12-15",
    image: "/images/services/artroscopia-rodilla.jpg",
    seo: {
      title: "Artroscopia de Rodilla",
      description: "Artroscopia de rodilla para lesiones de menisco y ligamentos, con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["artroscopia de rodilla", "lesión de menisco", "cirugía de rodilla mínimamente invasiva"],
    },
  },
  {
    id: "sv-reconstruccion-lca",
    slug: "reconstruccion-lca",
    name: "Reconstrucción de Ligamento Cruzado Anterior",
    description:
      "Procedimiento artroscópico que reconstruye el ligamento cruzado anterior roto con un injerto, para restaurar la estabilidad de la rodilla.",
    longDescription:
      "Cuando el ligamento cruzado anterior se rompe por completo, generalmente durante actividad deportiva, no cicatriza por sí solo. La reconstrucción artroscópica sustituye el ligamento dañado por un injerto (tendón) que se fija al hueso con anclajes, devolviendo la estabilidad necesaria para actividades que impliquen giros, pivotes o cambios bruscos de dirección.",
    type: "hospitalario",
    anesthesiaType: "Regional o general",
    duration: "1 a 2 horas",
    recoveryTime: "6 a 9 meses para retorno deportivo completo",
    isPainful: true,
    benefits: [
      "Restaura la estabilidad funcional de la rodilla",
      "Permite el retorno a actividades deportivas de pivote",
      "Técnica artroscópica con incisiones mínimas",
    ],
    postOpRecommendations: [
      "Programa de rehabilitación estructurado por fases",
      "Uso de férula o inmovilizador según indicación inicial",
      "Retorno gradual al deporte solo tras confirmar fuerza y estabilidad",
    ],
    faqs: [
      {
        question: "¿Es obligatorio operar una ruptura de ligamento cruzado anterior?",
        answer:
          "No en todos los casos: en pacientes con baja demanda funcional o que no practican deportes de pivote, el manejo conservador con fortalecimiento muscular puede ser suficiente; en deportistas o con inestabilidad significativa, la reconstrucción es la opción recomendada.",
      },
      {
        question: "¿Qué tipo de injerto se usa para reconstruir el ligamento?",
        answer:
          "Se utiliza con mayor frecuencia un injerto de tendón del propio paciente (autoinjerto), aunque en casos seleccionados puede considerarse un injerto de donante; la elección se individualiza según el caso.",
      },
    ],
    relatedConditions: ["d-lesiones-deportivas"],
    lastReviewed: "2026-12-15",
    image: "/images/services/reconstruccion-lca.jpg",
    seo: {
      title: "Reconstrucción de Ligamento Cruzado Anterior",
      description: "Reconstrucción artroscópica de ligamento cruzado anterior, con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["ligamento cruzado anterior", "reconstrucción de LCA", "cirugía de rodilla deportiva"],
    },
  },
  {
    id: "sv-infiltracion-epidural",
    slug: "infiltracion-epidural",
    name: "Infiltración Epidural de Columna",
    description:
      "Procedimiento guiado por imagen que aplica medicamento antiinflamatorio directamente en el espacio epidural, para aliviar el dolor por compresión de un nervio espinal.",
    longDescription:
      "La infiltración epidural se realiza con guía fluoroscópica para dirigir con precisión la aguja hasta el espacio epidural, cerca de la raíz nerviosa comprimida por una hernia de disco, estenosis del canal lumbar u otra causa de dolor radicular. Es una herramienta tanto diagnóstica como terapéutica dentro del manejo escalonado del dolor de columna, antes de considerar un procedimiento quirúrgico.",
    type: "ambulatorio",
    anesthesiaType: "Anestesia local en el sitio de punción",
    duration: "15 a 30 minutos",
    recoveryTime: "Mismo día, actividades normales al día siguiente",
    isPainful: false,
    benefits: [
      "Procedimiento ambulatorio de corta duración",
      "Alivio del dolor radicular sin cirugía",
      "Guiado por imagen para máxima precisión",
    ],
    postOpRecommendations: [
      "Reposo relativo el día del procedimiento",
      "Evitar conducir el resto del día si se usó sedación",
      "Reportar cualquier síntoma neurológico nuevo de inmediato",
    ],
    faqs: [
      {
        question: "¿Cuántas infiltraciones puedo recibir?",
        answer:
          "El número se individualiza según la respuesta de cada paciente, pero por lo general se espacian varias semanas entre aplicaciones y se limita el número total al año para evitar efectos no deseados.",
      },
      {
        question: "¿La infiltración epidural duele?",
        answer:
          "El sitio de punción se adormece con anestesia local antes de avanzar la aguja guiada por imagen, por lo que la mayoría de los pacientes refiere solo presión, no dolor intenso, durante el procedimiento.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-lumbalgia", "d-estenosis-canal-lumbar", "d-ciatica"],
    lastReviewed: "2026-12-15",
    image: "/images/services/infiltracion-epidural.jpg",
    seo: {
      title: "Infiltración Epidural de Columna",
      description: "Infiltración epidural guiada por imagen para dolor de columna, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["infiltración epidural", "bloqueo de columna", "tratamiento de dolor lumbar"],
    },
  },
  {
    id: "sv-reparacion-manguito-rotador",
    slug: "reparacion-manguito-rotador",
    name: "Reparación Artroscópica de Manguito Rotador",
    description:
      "Reparación quirúrgica, por artroscopia, de un tendón desgarrado del manguito rotador del hombro, para restaurar fuerza y movilidad.",
    longDescription:
      "Mediante pequeñas incisiones y una cámara artroscópica, se reinserta el tendón desgarrado del manguito rotador al hueso del húmero utilizando anclajes especializados. Esta técnica evita la cirugía abierta tradicional, reduciendo el dolor postoperatorio y favoreciendo una rehabilitación más temprana, siempre que el desgarro y la calidad del tejido lo permitan.",
    type: "hospitalario",
    anesthesiaType: "Regional (bloqueo interescalénico) o general",
    duration: "1 a 2 horas",
    recoveryTime: "4 a 6 meses para recuperación funcional completa",
    isPainful: true,
    benefits: [
      "Técnica artroscópica con incisiones mínimas",
      "Restaura la fuerza y función del hombro",
      "Menor dolor postoperatorio que la cirugía abierta",
    ],
    postOpRecommendations: [
      "Uso de cabestrillo durante el periodo inicial indicado",
      "Programa de rehabilitación progresivo por fases",
      "Evitar levantar peso con el brazo operado hasta ser autorizado",
    ],
    faqs: [
      {
        question: "¿Cuánto tiempo debo usar el cabestrillo después de la cirugía?",
        answer:
          "Generalmente entre 4 y 6 semanas, dependiendo del tamaño del desgarro reparado y de lo que indique el cirujano según la evolución de cada paciente.",
      },
      {
        question: "¿Recuperaré toda la fuerza del hombro después de la cirugía?",
        answer:
          "La mayoría de los pacientes recupera una función adecuada para sus actividades cotidianas y deportivas moderadas, aunque la recuperación completa de la fuerza puede tomar varios meses y depende del tamaño del desgarro reparado.",
      },
    ],
    relatedConditions: ["d-tendinitis-hombro"],
    lastReviewed: "2026-12-15",
    image: "/images/services/reparacion-manguito-rotador.jpg",
    seo: {
      title: "Reparación Artroscópica de Manguito Rotador",
      description: "Reparación artroscópica de manguito rotador para dolor y debilidad de hombro, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["manguito rotador", "cirugía de hombro", "reparación artroscópica de hombro"],
    },
  },
  {
    id: "sv-liberacion-tunel-carpiano",
    slug: "liberacion-tunel-carpiano",
    name: "Liberación del Túnel Carpiano",
    description:
      "Procedimiento quirúrgico ambulatorio que libera la presión sobre el nervio mediano en la muñeca, aliviando el hormigueo, adormecimiento y dolor de mano.",
    longDescription:
      "La liberación del túnel carpiano consiste en seccionar el ligamento que comprime el nervio mediano a su paso por la muñeca, ampliando el espacio disponible y eliminando la presión sobre el nervio. Es un procedimiento ambulatorio, de corta duración, indicado cuando los síntomas persisten o hay debilidad pese al manejo conservador con férula e infiltraciones.",
    type: "ambulatorio",
    anesthesiaType: "Anestesia local",
    duration: "15 a 30 minutos",
    recoveryTime: "1 a 2 semanas para actividades ligeras",
    isPainful: false,
    benefits: [
      "Procedimiento ambulatorio de corta duración",
      "Alivio rápido del hormigueo y dolor nocturno",
      "Previene el daño permanente del nervio mediano",
    ],
    postOpRecommendations: [
      "Mantener la mano elevada las primeras 48 horas",
      "Evitar cargar peso con la mano operada durante las primeras semanas",
      "Iniciar movimientos suaves de los dedos desde el primer día",
    ],
    faqs: [
      {
        question: "¿Vuelve a aparecer el síndrome del túnel carpiano después de la cirugía?",
        answer:
          "Es poco frecuente, aunque puede ocurrir especialmente si persisten los factores de riesgo (movimientos repetitivos, condiciones médicas de base); por eso se recomienda ajustar también los hábitos que lo provocaron.",
      },
      {
        question: "¿Puedo usar la mano para actividades ligeras justo después de la cirugía?",
        answer:
          "Sí, se recomienda mover los dedos desde el primer día para evitar rigidez, aunque se debe evitar cargar peso o hacer fuerza con esa mano durante las primeras semanas mientras cicatriza la herida.",
      },
    ],
    relatedConditions: ["d-tunel-carpiano"],
    lastReviewed: "2026-12-15",
    image: "/images/services/liberacion-tunel-carpiano.jpg",
    seo: {
      title: "Liberación del Túnel Carpiano",
      description: "Cirugía de liberación del túnel carpiano para hormigueo y adormecimiento de la mano, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["túnel carpiano cirugía", "liberación del nervio mediano", "cirugía de mano"],
    },
  },
];
