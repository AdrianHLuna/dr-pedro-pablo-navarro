import type { MedicalCondition } from "@/types/schema";

export const diseases: MedicalCondition[] = [
  {
    id: "d-hernia-disco",
    slug: "hernia-disco",
    name: "Hernia de Disco (Lumbar y Cervical)",
    technicalName: "Hernia discal",
    colloquialNames: ["Disco herniado", "Disco roto", "Pinzamiento de nervio"],
    description:
      "La hernia de disco ocurre cuando el núcleo gelatinoso de un disco intervertebral se desplaza a través de una fisura en su anillo externo y comprime una raíz nerviosa cercana. Es más frecuente en la columna lumbar (zona baja de la espalda) y, con menor frecuencia, en la columna cervical (cuello). La compresión del nervio es lo que genera dolor irradiado, hormigueo o adormecimiento hacia brazos o piernas, dependiendo del nivel afectado.",
    symptoms: [
      "Dolor lumbar o cervical que empeora al sentarse o toser",
      "Dolor que se irradia hacia una pierna (ciática) o un brazo",
      "Hormigueo o adormecimiento en la extremidad afectada",
      "Debilidad muscular en la pierna o el brazo correspondiente",
      "Limitación para inclinarse o girar el tronco",
    ],
    causes: [
      "Desgaste natural del disco intervertebral por la edad",
      "Levantar objetos pesados con técnica inadecuada",
      "Movimientos repetitivos de flexión y rotación de la columna",
      "Traumatismos directos sobre la columna",
      "Predisposición genética a discos más vulnerables",
    ],
    riskFactors: [
      "Exceso de peso corporal",
      "Trabajo que exige cargar peso de forma repetida",
      "Sedentarismo y debilidad de la musculatura abdominal/lumbar",
      "Tabaquismo (acelera la degeneración discal)",
      "Edad entre 30 y 50 años",
    ],
    complications: [
      "Dolor crónico si no se trata oportunamente",
      "Debilidad muscular progresiva en la extremidad afectada",
      "Síndrome de cauda equina (urgencia quirúrgica, poco frecuente)",
      "Pérdida de control de esfínteres en casos graves",
    ],
    treatments: [
      "Manejo inicial con reposo relativo y fisioterapia",
      "Infiltración epidural para control del dolor",
      "Discectomía endoscópica cuando el manejo conservador no es suficiente",
      "Cirugía de columna mínimamente invasiva en casos seleccionados",
      "Cirugía endoscópica de columna para hernias de difícil acceso",
    ],
    faqs: [
      {
        question: "¿Una hernia de disco siempre requiere cirugía?",
        answer:
          "No. La mayoría de los casos mejora con fisioterapia, manejo del dolor e infiltraciones. La cirugía se reserva para dolor persistente que no responde a tratamiento conservador, debilidad progresiva o datos de urgencia neurológica.",
      },
      {
        question: "¿Cuánto tiempo toma la recuperación de una discectomía endoscópica?",
        answer:
          "Al ser una técnica mínimamente invasiva, muchos pacientes caminan el mismo día y retoman actividades ligeras en 1-2 semanas, con recuperación completa progresiva en las semanas siguientes según indicación médica.",
      },
      {
        question: "¿Puedo prevenir una hernia de disco?",
        answer:
          "Se reduce el riesgo fortaleciendo la musculatura del tronco, usando técnica correcta al levantar peso, manteniendo un peso saludable y evitando el sedentarismo prolongado, aunque no existe una prevención absoluta.",
      },
    ],
    relatedServices: ["sv-discectomia-endoscopica-lumbar", "sv-cirugia-columna-minima-invasiva", "sv-cirugia-endoscopica-columna", "sv-infiltracion-epidural"],
    relatedSymptoms: ["sy-dolor-lumbar", "sy-dolor-cuello", "sy-hormigueo-extremidades", "sy-adormecimiento-extremidades", "sy-dolor-irradiado-pierna"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/hernia-disco.jpg",
    seo: {
      title: "Hernia de Disco: Causas, Síntomas y Tratamiento",
      description: "Hernia de disco lumbar y cervical: síntomas, causas y opciones de tratamiento con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["hernia de disco", "disco herniado", "dolor lumbar", "cirugía de columna Tuxtla Gutiérrez"],
    },
  },
  {
    id: "d-lumbalgia",
    slug: "lumbalgia",
    name: "Lumbalgia Mecánica Crónica",
    technicalName: "Lumbalgia crónica",
    colloquialNames: ["Dolor de espalda baja crónico", "Dolor de cintura"],
    description:
      "La lumbalgia mecánica crónica es el dolor persistente (más de 12 semanas) en la zona baja de la espalda, originado por sobrecarga muscular, ligamentaria o articular de la columna lumbar, sin que exista necesariamente una lesión estructural grave. Es una de las causas más frecuentes de consulta ortopédica y de columna, y su manejo combina rehabilitación, control del dolor y, en casos seleccionados, procedimientos mínimamente invasivos.",
    symptoms: [
      "Dolor sordo y persistente en la zona lumbar",
      "Rigidez matutina que mejora con el movimiento",
      "Dolor que empeora al permanecer sentado por tiempo prolongado",
      "Espasmo muscular paravertebral",
      "Molestia que se intensifica con esfuerzos físicos",
    ],
    causes: [
      "Sobrecarga mecánica repetida de la columna lumbar",
      "Debilidad de la musculatura estabilizadora del tronco",
      "Posturas inadecuadas prolongadas (sedestación, trabajo de escritorio)",
      "Degeneración discal o articular asociada a la edad",
    ],
    riskFactors: [
      "Sedentarismo",
      "Sobrepeso",
      "Trabajo con posturas estáticas prolongadas",
      "Estrés y tensión muscular crónica",
    ],
    complications: [
      "Limitación funcional progresiva",
      "Dependencia de analgésicos sin resolver la causa",
      "Desarrollo de compensaciones posturales que generan dolor en otras zonas",
    ],
    treatments: [
      "Programa de fisioterapia y fortalecimiento del core",
      "Infiltración epidural en casos de dolor refractario",
      "Cirugía de columna mínimamente invasiva solo si se identifica una causa estructural corregible",
    ],
    faqs: [
      {
        question: "¿La lumbalgia crónica es lo mismo que una hernia de disco?",
        answer:
          "No necesariamente. La lumbalgia mecánica suele originarse en músculos, ligamentos y articulaciones de la columna, mientras que la hernia de disco implica compresión directa de una raíz nerviosa. Ambas pueden coexistir y se distinguen con evaluación clínica e imagen.",
      },
      {
        question: "¿Cuándo debo consultar a un especialista en columna por dolor lumbar?",
        answer:
          "Si el dolor lumbar persiste más de 6 semanas pese a reposo y analgesia básica, se irradia a la pierna, o se acompaña de hormigueo o debilidad, es momento de una valoración especializada.",
      },
      {
        question: "¿El ejercicio ayuda o empeora la lumbalgia crónica?",
        answer:
          "Ayuda: el fortalecimiento gradual del core y la espalda baja, guiado por fisioterapia, es parte central del tratamiento; lo que se evita es el reposo prolongado y los esfuerzos bruscos sin preparación previa.",
      },
    ],
    relatedServices: ["sv-infiltracion-epidural", "sv-cirugia-columna-minima-invasiva"],
    relatedSymptoms: ["sy-dolor-lumbar", "sy-rigidez-articular"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/lumbalgia.jpg",
    seo: {
      title: "Lumbalgia Crónica: Causas y Tratamiento",
      description: "Qué es la lumbalgia mecánica crónica, sus causas y cómo se trata con el Dr. Pedro Pablo Navarro, especialista en columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["lumbalgia", "dolor de espalda baja", "dolor lumbar crónico", "especialista en columna"],
    },
  },
  {
    id: "d-fractura-cadera",
    slug: "fractura-cadera",
    name: "Fractura de Cadera",
    technicalName: "Fractura de fémur proximal",
    colloquialNames: ["Rotura de cadera"],
    description:
      "La fractura de cadera es la rotura del extremo superior del fémur, con frecuencia asociada a caídas en personas mayores con hueso debilitado por osteoporosis, aunque también ocurre por traumatismos de alta energía en pacientes jóvenes. Requiere atención quirúrgica oportuna: entre más pronto se estabiliza, menor es el riesgo de complicaciones por inmovilidad prolongada.",
    symptoms: [
      "Dolor intenso en la ingle o el muslo tras una caída",
      "Incapacidad para caminar o apoyar la pierna afectada",
      "Acortamiento o rotación anormal de la pierna",
      "Inflamación y moretón en la zona de la cadera",
    ],
    causes: [
      "Caídas, especialmente en personas mayores",
      "Traumatismos de alta energía (accidentes automovilísticos, caídas de altura)",
      "Fragilidad ósea por osteoporosis",
    ],
    riskFactors: [
      "Osteoporosis",
      "Edad avanzada",
      "Problemas de equilibrio o visión que aumentan el riesgo de caídas",
      "Sedentarismo y baja masa muscular",
    ],
    complications: [
      "Inmovilidad prolongada y sus riesgos asociados (trombosis, infecciones respiratorias)",
      "Pérdida de independencia funcional",
      "Necrosis avascular de la cabeza femoral en algunos casos",
    ],
    treatments: [
      "Osteosíntesis de fracturas (fijación con placas, tornillos o clavo intramedular)",
      "Prótesis de cadera cuando la fractura no es viable de reparar",
      "Rehabilitación temprana para recuperar la marcha",
    ],
    faqs: [
      {
        question: "¿Toda fractura de cadera necesita una prótesis?",
        answer:
          "No. Depende del tipo y ubicación exacta de la fractura: muchas se resuelven con osteosíntesis (fijación interna), reservando la prótesis de cadera para fracturas que comprometen el riego sanguíneo de la cabeza femoral.",
      },
      {
        question: "¿Qué tan urgente es operar una fractura de cadera?",
        answer:
          "Lo ideal es operar dentro de las primeras 24 a 48 horas: la cirugía temprana reduce de forma significativa el riesgo de complicaciones asociadas a la inmovilidad prolongada, especialmente en pacientes mayores.",
      },
      {
        question: "¿Se puede prevenir una fractura de cadera?",
        answer:
          "Se reduce el riesgo tratando la osteoporosis de fondo, mejorando el equilibrio y la fuerza muscular, y adaptando el hogar para evitar caídas, aunque no existe una prevención absoluta en personas mayores frágiles.",
      },
    ],
    relatedServices: ["sv-osteosintesis-fracturas", "sv-protesis-cadera"],
    relatedSymptoms: ["sy-dolor-cadera", "sy-dificultad-caminar-escaleras"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/fractura-cadera.jpg",
    seo: {
      title: "Fractura de Cadera: Tratamiento Quirúrgico",
      description: "Fractura de cadera: causas, riesgos y tratamiento quirúrgico oportuno con el Dr. Pedro Pablo Navarro, ortopedista y traumatólogo en Tuxtla Gutiérrez.",
      keywords: ["fractura de cadera", "fractura de fémur", "traumatólogo Tuxtla Gutiérrez", "prótesis de cadera"],
    },
  },
  {
    id: "d-fractura-vertebral-osteoporosis",
    slug: "fractura-vertebral-osteoporosis",
    name: "Fractura Vertebral por Osteoporosis",
    technicalName: "Fractura vertebral por compresión osteoporótica",
    colloquialNames: ["Aplastamiento vertebral", "Fractura por compresión"],
    description:
      "La fractura vertebral por osteoporosis ocurre cuando una vértebra debilitada por pérdida de densidad ósea se colapsa parcialmente, generalmente tras un esfuerzo mínimo (toser, agacharse) o una caída leve. Es muy frecuente en personas mayores, sobre todo mujeres posmenopáusicas, y puede pasar desapercibida hasta que el dolor se vuelve persistente o aparece una pérdida de estatura notable.",
    symptoms: [
      "Dolor de espalda de inicio súbito, a veces sin traumatismo claro",
      "Dolor que empeora al estar de pie o caminar y mejora al recostarse",
      "Pérdida gradual de estatura",
      "Aumento de la curvatura de la espalda alta (joroba)",
    ],
    causes: [
      "Pérdida de densidad ósea por osteoporosis",
      "Esfuerzos mínimos sobre una vértebra ya debilitada",
      "Caídas de baja energía",
    ],
    riskFactors: [
      "Osteoporosis diagnosticada o no diagnosticada",
      "Menopausia",
      "Uso prolongado de corticoesteroides",
      "Edad avanzada y bajo índice de masa corporal",
    ],
    complications: [
      "Dolor crónico si no se trata",
      "Deformidad progresiva de la columna",
      "Fracturas vertebrales adicionales en cascada",
    ],
    treatments: [
      "Vertebroplastia para estabilizar la vértebra y aliviar el dolor",
      "Manejo de la osteoporosis de fondo junto con el médico tratante",
      "Rehabilitación postural",
    ],
    faqs: [
      {
        question: "¿Qué es la vertebroplastia y cómo ayuda en esta fractura?",
        answer:
          "Es un procedimiento mínimamente invasivo en el que se inyecta cemento óseo dentro de la vértebra fracturada para estabilizarla de inmediato, lo que suele aliviar el dolor de forma notable en poco tiempo.",
      },
      {
        question: "¿Cómo sé si mi dolor de espalda es por una fractura vertebral y no solo lumbalgia?",
        answer:
          "El inicio súbito del dolor, sobre todo tras un esfuerzo mínimo en una persona con osteoporosis conocida, es una señal de alarma que amerita una radiografía o resonancia para descartar fractura vertebral.",
      },
      {
        question: "¿Esta fractura puede dejar deformidad permanente?",
        answer:
          "Si no se trata, el colapso de la vértebra puede aumentar la curvatura de la espalda; la vertebroplastia oportuna ayuda a estabilizar la vértebra y limitar la progresión de la deformidad.",
      },
    ],
    relatedServices: ["sv-vertebroplastia"],
    relatedSymptoms: ["sy-dolor-lumbar"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/fractura-vertebral-osteoporosis.jpg",
    seo: {
      title: "Fractura Vertebral por Osteoporosis: Vertebroplastia",
      description: "Fractura vertebral por osteoporosis: síntomas y tratamiento con vertebroplastia, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["fractura vertebral", "osteoporosis", "vertebroplastia", "cirujano de columna"],
    },
  },
  {
    id: "d-gonartrosis",
    slug: "gonartrosis",
    name: "Gonartrosis (Artrosis de Rodilla)",
    technicalName: "Osteoartrosis de rodilla",
    colloquialNames: ["Desgaste de rodilla", "Artrosis de rodilla"],
    description:
      "La gonartrosis es el desgaste progresivo del cartílago de la rodilla, que provoca dolor, rigidez e inflamación al caminar o subir escaleras. Es una de las causas más frecuentes de limitación para caminar en adultos mayores de 50 años, y su tratamiento va desde medidas conservadoras hasta la colocación de una prótesis de rodilla cuando el desgaste es avanzado.",
    symptoms: [
      "Dolor en la rodilla al caminar, subir o bajar escaleras",
      "Rigidez articular, especialmente al levantarse tras estar sentado",
      "Inflamación visible en la rodilla",
      "Chasquidos o crujidos al mover la articulación",
      "Limitación progresiva para flexionar o extender la rodilla",
    ],
    causes: [
      "Desgaste natural del cartílago articular con la edad",
      "Lesiones previas de rodilla mal tratadas",
      "Sobrecarga articular por exceso de peso",
      "Desalineación de la pierna (rodillas en varo o valgo)",
    ],
    riskFactors: [
      "Edad mayor a 50 años",
      "Sobrepeso u obesidad",
      "Antecedente de lesiones deportivas en la rodilla",
      "Trabajo que exige estar de rodillas o cargar peso con frecuencia",
    ],
    complications: [
      "Deformidad progresiva de la rodilla",
      "Limitación severa para caminar",
      "Dependencia de apoyos para la movilidad",
    ],
    treatments: [
      "Manejo inicial con fisioterapia y control de peso",
      "Artroscopia de rodilla en casos seleccionados",
      "Prótesis de rodilla (artroplastia total) en artrosis avanzada",
    ],
    faqs: [
      {
        question: "¿Cuándo es momento de considerar una prótesis de rodilla?",
        answer:
          "Cuando el dolor limita las actividades cotidianas pese a fisioterapia, control de peso y manejo médico, y las imágenes muestran desgaste avanzado del cartílago, la prótesis de rodilla suele ofrecer la mejor mejoría funcional.",
      },
      {
        question: "¿La artrosis de rodilla tiene cura?",
        answer:
          "El desgaste del cartílago no se revierte, pero sí se controla: el objetivo del tratamiento es reducir el dolor, mantener la movilidad y, cuando es necesario, reemplazar la articulación dañada con una prótesis.",
      },
      {
        question: "¿Bajar de peso ayuda realmente a la artrosis de rodilla?",
        answer:
          "Sí, de forma significativa: cada kilogramo de peso corporal se traduce en varias veces más carga sobre la rodilla al caminar, por lo que la reducción de peso disminuye el dolor y enlentece la progresión del desgaste.",
      },
    ],
    relatedServices: ["sv-protesis-rodilla", "sv-artroscopia-rodilla"],
    relatedSymptoms: ["sy-dolor-rodilla", "sy-crujidos-articulares", "sy-dificultad-caminar-escaleras", "sy-rigidez-articular"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/gonartrosis.jpg",
    seo: {
      title: "Gonartrosis (Artrosis de Rodilla): Síntomas y Tratamiento",
      description: "Artrosis de rodilla: causas, síntomas y tratamiento, incluyendo prótesis de rodilla, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["artrosis de rodilla", "gonartrosis", "prótesis de rodilla", "desgaste de rodilla"],
    },
  },
  {
    id: "d-coxartrosis",
    slug: "coxartrosis",
    name: "Coxartrosis (Artrosis de Cadera)",
    technicalName: "Osteoartrosis de cadera",
    colloquialNames: ["Desgaste de cadera", "Artrosis de cadera"],
    description:
      "La coxartrosis es el desgaste progresivo del cartílago de la articulación de la cadera, que genera dolor en la ingle o el muslo, rigidez y dificultad para caminar o calzarse. Cuando el manejo conservador deja de ser suficiente, la prótesis de cadera es el tratamiento que devuelve mayor funcionalidad a los pacientes.",
    symptoms: [
      "Dolor en la ingle que puede irradiarse al muslo o la rodilla",
      "Rigidez de la cadera, sobre todo por las mañanas",
      "Dificultad para calzarse o subir al automóvil",
      "Cojera al caminar distancias largas",
      "Chasquidos articulares al mover la cadera",
    ],
    causes: [
      "Desgaste progresivo del cartílago articular",
      "Displasia de cadera no corregida desde la infancia",
      "Traumatismos previos de cadera",
      "Necrosis avascular de la cabeza femoral",
    ],
    riskFactors: [
      "Edad avanzada",
      "Sobrepeso",
      "Antecedente familiar de artrosis de cadera",
      "Actividades de alto impacto repetitivo",
    ],
    complications: [
      "Dolor crónico incapacitante",
      "Cojera persistente",
      "Atrofia muscular del miembro afectado",
    ],
    treatments: [
      "Fisioterapia y manejo analgésico en etapas iniciales",
      "Prótesis de cadera (artroplastia total) en artrosis avanzada",
    ],
    faqs: [
      {
        question: "¿Cuánto dura una prótesis de cadera?",
        answer:
          "Los implantes actuales tienen una vida útil promedio de 15 a 20 años o más, dependiendo del nivel de actividad del paciente y los cuidados postoperatorios, por lo que la mayoría de los pacientes no requiere un segundo recambio.",
      },
      {
        question: "¿Se puede caminar normalmente después de una prótesis de cadera?",
        answer:
          "Sí. La mayoría de los pacientes recupera una marcha funcional sin dolor en las semanas posteriores a la cirugía, siguiendo el programa de rehabilitación indicado por el equipo médico.",
      },
      {
        question: "¿Qué pasa si postergo la cirugía de cadera por mucho tiempo?",
        answer:
          "El dolor y la limitación suelen empeorar con el tiempo, y la debilidad muscular acumulada por evitar el movimiento puede hacer la recuperación posterior más lenta, por lo que no conviene postergarla indefinidamente una vez indicada.",
      },
    ],
    relatedServices: ["sv-protesis-cadera"],
    relatedSymptoms: ["sy-dolor-cadera", "sy-crujidos-articulares", "sy-dificultad-caminar-escaleras", "sy-rigidez-articular"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/coxartrosis.jpg",
    seo: {
      title: "Coxartrosis (Artrosis de Cadera): Síntomas y Tratamiento",
      description: "Artrosis de cadera: causas, síntomas y tratamiento con prótesis de cadera, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["artrosis de cadera", "coxartrosis", "prótesis de cadera", "dolor de cadera"],
    },
  },
  {
    id: "d-lesiones-deportivas",
    slug: "lesiones-deportivas",
    name: "Lesiones Deportivas",
    technicalName: "Lesiones musculoesqueléticas de origen deportivo",
    colloquialNames: ["Lesión de rodilla deportiva", "Lesión al hacer ejercicio"],
    description:
      "Las lesiones deportivas agrupan los daños a ligamentos, meniscos, tendones o hueso que ocurren durante la práctica de ejercicio o deporte, siendo la rodilla una de las articulaciones más afectadas (lesiones de ligamento cruzado anterior y meniscales). Un diagnóstico oportuno con evaluación clínica e imagen permite definir si el manejo será conservador o quirúrgico.",
    symptoms: [
      "Dolor agudo al momento de la lesión",
      "Inflamación inmediata de la articulación afectada",
      "Sensación de inestabilidad o \"falseo\" de la rodilla",
      "Dificultad para apoyar la extremidad",
      "Dolor que persiste después de la actividad física",
    ],
    causes: [
      "Movimientos de giro o cambio de dirección brusco",
      "Golpes directos durante la práctica deportiva",
      "Sobreuso sin periodos adecuados de recuperación",
      "Técnica deportiva inadecuada",
    ],
    riskFactors: [
      "Falta de calentamiento previo",
      "Condición física insuficiente para el deporte practicado",
      "Lesiones previas no rehabilitadas por completo",
      "Superficies de juego irregulares",
    ],
    complications: [
      "Inestabilidad articular crónica",
      "Artrosis postraumática a largo plazo",
      "Lesiones recurrentes por rehabilitación incompleta",
    ],
    treatments: [
      "Rehabilitación y fisioterapia dirigida",
      "Artroscopia de rodilla para lesiones meniscales o ligamentarias",
      "Reconstrucción de ligamento cruzado anterior cuando hay inestabilidad significativa",
    ],
    faqs: [
      {
        question: "¿Toda lesión deportiva de rodilla requiere cirugía?",
        answer:
          "No. Muchas lesiones meniscales pequeñas o esguinces ligamentarios leves mejoran con fisioterapia. La cirugía se indica cuando hay inestabilidad significativa, bloqueo articular o fracaso del tratamiento conservador.",
      },
      {
        question: "¿Cuándo puedo volver a hacer deporte después de una reconstrucción de ligamento cruzado anterior?",
        answer:
          "El regreso al deporte suele ocurrir entre 6 y 9 meses después de la cirugía, una vez que el programa de rehabilitación confirma fuerza, estabilidad y control neuromuscular adecuados.",
      },
      {
        question: "¿Cómo distingo un esguince leve de una lesión que requiere evaluación?",
        answer:
          "Si la inflamación y el dolor ceden en pocos días y se puede apoyar la extremidad con normalidad, suele ser leve; si hay inestabilidad, bloqueo articular o el dolor no mejora en una semana, conviene una evaluación ortopédica.",
      },
    ],
    relatedServices: ["sv-artroscopia-rodilla", "sv-reconstruccion-lca"],
    relatedSymptoms: ["sy-dolor-rodilla", "sy-dolor-post-actividad-fisica"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/lesiones-deportivas.jpg",
    seo: {
      title: "Lesiones Deportivas: Diagnóstico y Tratamiento",
      description: "Lesiones deportivas de rodilla y ligamentos: diagnóstico y tratamiento con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["lesiones deportivas", "lesión de rodilla", "ligamento cruzado anterior", "ortopedista deportivo"],
    },
  },
  {
    id: "d-estenosis-canal-lumbar",
    slug: "estenosis-canal-lumbar",
    name: "Estenosis del Canal Lumbar",
    technicalName: "Estenosis de canal espinal lumbar",
    colloquialNames: ["Canal lumbar estrecho", "Compresión de nervios en la espalda baja"],
    description:
      "La estenosis del canal lumbar es el estrechamiento del espacio por donde pasan los nervios dentro de la columna lumbar, generalmente por cambios degenerativos relacionados con la edad (crecimiento óseo, engrosamiento de ligamentos). Produce un patrón característico de dolor y debilidad en las piernas que aparece al caminar y mejora al sentarse o inclinarse hacia adelante.",
    symptoms: [
      "Dolor o calambres en ambas piernas al caminar",
      "Mejoría del dolor al sentarse o inclinarse hacia adelante",
      "Adormecimiento o debilidad en las piernas con la marcha prolongada",
      "Dolor lumbar asociado",
      "Dificultad para caminar distancias largas",
    ],
    causes: [
      "Degeneración de las articulaciones de la columna relacionada con la edad",
      "Engrosamiento de ligamentos vertebrales",
      "Formación de espolones óseos (osteofitos)",
      "Hernias de disco asociadas",
    ],
    riskFactors: [
      "Edad mayor a 60 años",
      "Artrosis de columna preexistente",
      "Antecedente de cirugías previas de columna",
    ],
    complications: [
      "Limitación progresiva para caminar",
      "Debilidad persistente en las piernas",
      "Pérdida de calidad de vida por dolor crónico",
    ],
    treatments: [
      "Fisioterapia y manejo postural inicial",
      "Infiltración epidural para control del dolor",
      "Artrodesis vertebral o cirugía de columna mínimamente invasiva para descomprimir los nervios",
    ],
    faqs: [
      {
        question: "¿Por qué el dolor de la estenosis lumbar mejora al sentarme?",
        answer:
          "Al sentarse o inclinarse hacia adelante, el canal espinal se amplía ligeramente, lo que reduce la compresión de los nervios y alivia el dolor — es un patrón característico que ayuda a distinguir esta condición de otras causas de dolor lumbar.",
      },
      {
        question: "¿La estenosis del canal lumbar siempre requiere cirugía?",
        answer:
          "No en todos los casos. Si los síntomas son leves y no limitan la marcha de forma importante, se maneja con fisioterapia e infiltraciones; la cirugía se reserva para casos con limitación funcional significativa.",
      },
      {
        question: "¿La estenosis del canal lumbar es lo mismo que una hernia de disco?",
        answer:
          "No. La estenosis es un estrechamiento generalizado del canal por cambios degenerativos, mientras que la hernia de disco es la protrusión focal de un disco específico; ambas pueden coexistir en el mismo paciente.",
      },
    ],
    relatedServices: ["sv-artrodesis-vertebral", "sv-cirugia-columna-minima-invasiva", "sv-infiltracion-epidural"],
    relatedSymptoms: ["sy-dolor-lumbar", "sy-adormecimiento-extremidades", "sy-debilidad-piernas", "sy-dificultad-caminar-escaleras"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/estenosis-canal-lumbar.jpg",
    seo: {
      title: "Estenosis del Canal Lumbar: Síntomas y Tratamiento",
      description: "Estenosis del canal lumbar: qué es, sus síntomas y tratamiento, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["estenosis del canal lumbar", "canal lumbar estrecho", "dolor al caminar", "cirujano de columna"],
    },
  },
  {
    id: "d-escoliosis",
    slug: "escoliosis",
    name: "Escoliosis",
    technicalName: "Escoliosis del adulto/idiopática",
    colloquialNames: ["Columna torcida", "Desviación de columna"],
    description:
      "La escoliosis es una curvatura lateral anormal de la columna vertebral. Puede originarse en la adolescencia (idiopática) o desarrollarse en la edad adulta por degeneración de los discos y articulaciones. Las curvas leves solo requieren vigilancia, mientras que las curvas progresivas o dolorosas pueden beneficiarse de tratamiento especializado de columna.",
    symptoms: [
      "Asimetría visible en los hombros o la cadera",
      "Dolor de espalda asociado a la curvatura",
      "Fatiga de la espalda tras estar de pie por periodos prolongados",
      "En casos avanzados, dificultad respiratoria",
    ],
    causes: [
      "Causa idiopática (desconocida) en la mayoría de los casos de inicio juvenil",
      "Degeneración de discos y articulaciones en la escoliosis del adulto",
      "Alteraciones congénitas de la columna (menos frecuente)",
    ],
    riskFactors: [
      "Antecedente familiar de escoliosis",
      "Sexo femenino (mayor frecuencia en escoliosis idiopática)",
      "Osteoporosis y degeneración articular en adultos mayores",
    ],
    complications: [
      "Progresión de la curva si no se vigila adecuadamente",
      "Dolor crónico de espalda",
      "Compromiso respiratorio en curvas muy severas",
    ],
    treatments: [
      "Observación periódica en curvas leves",
      "Rehabilitación y fortalecimiento postural",
      "Artrodesis vertebral o cirugía de columna mínimamente invasiva en curvas progresivas o dolorosas",
    ],
    faqs: [
      {
        question: "¿Toda escoliosis necesita cirugía?",
        answer:
          "No. La mayoría de las curvas leves solo se vigilan periódicamente. La cirugía se considera cuando la curva progresa de forma significativa, genera dolor incapacitante o compromete la función respiratoria.",
      },
      {
        question: "¿La escoliosis del adulto es distinta a la de la adolescencia?",
        answer:
          "Sí. La escoliosis idiopática aparece típicamente en la adolescencia y suele estabilizarse al terminar el crecimiento, mientras que la escoliosis del adulto se relaciona con desgaste degenerativo de la columna y puede progresar con la edad.",
      },
      {
        question: "¿Cómo se da seguimiento a una escoliosis leve?",
        answer:
          "Con radiografías periódicas de columna para medir el grado de la curva (ángulo de Cobb) a lo largo del tiempo, comparando mediciones sucesivas para detectar oportunamente cualquier progresión significativa.",
      },
    ],
    relatedServices: ["sv-artrodesis-vertebral", "sv-cirugia-columna-minima-invasiva"],
    relatedSymptoms: ["sy-dolor-lumbar", "sy-rigidez-articular"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/escoliosis.jpg",
    seo: {
      title: "Escoliosis: Causas, Síntomas y Tratamiento",
      description: "Escoliosis en adolescentes y adultos: causas, síntomas y tratamiento, con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["escoliosis", "columna torcida", "cirugía de columna", "especialista en columna Chiapas"],
    },
  },
  {
    id: "d-espondilolistesis",
    slug: "espondilolistesis",
    name: "Espondilolistesis",
    technicalName: "Espondilolistesis lumbar",
    colloquialNames: ["Vértebra desplazada", "Deslizamiento vertebral"],
    description:
      "La espondilolistesis es el deslizamiento de una vértebra sobre la que está debajo de ella, generalmente en la columna lumbar baja. Puede originarse por una fractura de estrés en la parte posterior de la vértebra (frecuente en deportistas jóvenes) o por degeneración articular en adultos mayores, y su gravedad se mide por el grado de desplazamiento.",
    symptoms: [
      "Dolor lumbar que puede irradiarse a las piernas",
      "Rigidez de la espalda baja",
      "Sensación de inestabilidad al moverse",
      "En casos avanzados, cambios en la postura o la marcha",
    ],
    causes: [
      "Fractura de estrés en la parte posterior de la vértebra (espondilólisis)",
      "Degeneración de las articulaciones facetarias en adultos mayores",
      "Predisposición genética a la debilidad del arco vertebral",
    ],
    riskFactors: [
      "Práctica de deportes con hiperextensión repetida de la espalda (gimnasia, levantamiento de pesas)",
      "Edad avanzada (forma degenerativa)",
      "Antecedente familiar",
    ],
    complications: [
      "Progresión del deslizamiento vertebral",
      "Compresión de raíces nerviosas con dolor irradiado",
      "Inestabilidad lumbar crónica",
    ],
    treatments: [
      "Fisioterapia y fortalecimiento del core en grados leves",
      "Cirugía endoscópica de columna para descompresión en casos seleccionados",
      "Artrodesis vertebral para estabilizar el segmento en deslizamientos significativos",
    ],
    faqs: [
      {
        question: "¿La espondilolistesis empeora con el tiempo?",
        answer:
          "Puede progresar, especialmente en etapas de crecimiento o cuando hay inestabilidad significativa, por lo que el seguimiento con imágenes periódicas es importante para decidir si se requiere tratamiento quirúrgico.",
      },
      {
        question: "¿Puedo hacer ejercicio si tengo espondilolistesis?",
        answer:
          "Sí, con un programa dirigido de fortalecimiento del core y evitando actividades de alto impacto o hiperextensión repetida de la espalda, siempre bajo supervisión del especialista en columna.",
      },
      {
        question: "¿Cómo se mide la gravedad de una espondilolistesis?",
        answer:
          "Se clasifica en grados según el porcentaje de desplazamiento de una vértebra sobre la otra, visible en radiografías; los grados leves suelen vigilarse, mientras que los grados mayores con inestabilidad se consideran para cirugía.",
      },
    ],
    relatedServices: ["sv-artrodesis-vertebral", "sv-cirugia-endoscopica-columna"],
    relatedSymptoms: ["sy-dolor-lumbar", "sy-dolor-irradiado-pierna"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/espondilolistesis.jpg",
    seo: {
      title: "Espondilolistesis: Qué Es y Cómo se Trata",
      description: "Espondilolistesis (deslizamiento vertebral): causas, síntomas y tratamiento con el Dr. Pedro Pablo Navarro, cirujano de columna en Tuxtla Gutiérrez.",
      keywords: ["espondilolistesis", "deslizamiento vertebral", "cirugía de columna", "dolor lumbar"],
    },
  },
  {
    id: "d-ciatica",
    slug: "ciatica",
    name: "Ciática (Radiculopatía Lumbar)",
    technicalName: "Radiculopatía lumbar",
    colloquialNames: ["Ciática", "Nervio ciático inflamado"],
    description:
      "La ciática es el dolor que se irradia desde la zona lumbar hacia la pierna siguiendo el trayecto del nervio ciático, causado por la compresión de una raíz nerviosa lumbar. La causa más frecuente es una hernia de disco, aunque también puede originarse por estenosis del canal lumbar u otras condiciones degenerativas de la columna.",
    symptoms: [
      "Dolor que recorre desde la espalda baja hasta la pierna, a veces hasta el pie",
      "Hormigueo o sensación de \"toque eléctrico\" en la pierna",
      "Adormecimiento en el trayecto del nervio",
      "Debilidad para flexionar el pie o la pierna",
      "Dolor que empeora al estar sentado por tiempo prolongado",
    ],
    causes: [
      "Hernia de disco lumbar",
      "Estenosis del canal lumbar",
      "Espondilolistesis",
      "Espasmo del músculo piriforme (compresión no discal, menos frecuente)",
    ],
    riskFactors: [
      "Trabajo que exige cargar peso o permanecer sentado por periodos largos",
      "Sedentarismo",
      "Sobrepeso",
      "Edad entre 30 y 60 años",
    ],
    complications: [
      "Dolor crónico si no se identifica y trata la causa",
      "Debilidad muscular progresiva",
      "Limitación funcional para caminar o permanecer sentado",
    ],
    treatments: [
      "Fisioterapia y manejo analgésico inicial",
      "Infiltración epidural dirigida a la raíz nerviosa afectada",
      "Discectomía endoscópica lumbar cuando la causa es una hernia de disco que no responde a tratamiento conservador",
    ],
    faqs: [
      {
        question: "¿La ciática se quita sola?",
        answer:
          "Muchos episodios leves mejoran en semanas con manejo conservador, pero si el dolor es intenso, persiste más de 6 semanas o se acompaña de debilidad, es necesario identificar y tratar la causa específica.",
      },
      {
        question: "¿Qué diferencia hay entre ciática y hernia de disco?",
        answer:
          "La ciática es el síntoma (dolor irradiado a la pierna por compresión del nervio ciático); la hernia de disco es una de sus causas más frecuentes, aunque no la única — también puede originarse por estenosis del canal u otras condiciones de columna.",
      },
      {
        question: "¿Caminar empeora la ciática?",
        answer:
          "Depende de la causa: en la mayoría de los casos caminar distancias tolerables no daña el nervio y puede ayudar a la circulación, aunque si el dolor se intensifica claramente al caminar conviene ajustar la actividad y consultar al especialista.",
      },
    ],
    relatedServices: ["sv-discectomia-endoscopica-lumbar", "sv-infiltracion-epidural"],
    relatedSymptoms: ["sy-dolor-irradiado-pierna", "sy-hormigueo-extremidades", "sy-adormecimiento-extremidades"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/ciatica.jpg",
    seo: {
      title: "Ciática (Radiculopatía Lumbar): Causas y Tratamiento",
      description: "Ciática: por qué el dolor se irradia a la pierna, sus causas y tratamiento, con el Dr. Pedro Pablo Navarro, especialista en columna en Chiapas.",
      keywords: ["ciática", "dolor que baja a la pierna", "radiculopatía lumbar", "especialista en columna"],
    },
  },
  {
    id: "d-tunel-carpiano",
    slug: "tunel-carpiano",
    name: "Síndrome del Túnel Carpiano",
    technicalName: "Síndrome del túnel del carpo",
    colloquialNames: ["Nervio mediano atrapado", "Adormecimiento de la mano"],
    description:
      "El síndrome del túnel carpiano es la compresión del nervio mediano a su paso por la muñeca, lo que produce hormigueo, adormecimiento y dolor en los dedos, especialmente por la noche. Es muy frecuente en personas que realizan movimientos repetitivos de la muñeca, y en casos persistentes se resuelve con un procedimiento quirúrgico sencillo y de recuperación rápida.",
    symptoms: [
      "Hormigueo y adormecimiento en el pulgar, índice y dedo medio",
      "Dolor en la muñeca que puede irradiarse al antebrazo",
      "Síntomas que empeoran durante la noche",
      "Debilidad para sujetar objetos con firmeza",
      "Sensación de torpeza en la mano",
    ],
    causes: [
      "Movimientos repetitivos de flexión/extensión de la muñeca",
      "Inflamación de los tendones que comparten el espacio del túnel carpiano",
      "Retención de líquidos (embarazo, hipotiroidismo)",
      "Predisposición anatómica a un túnel carpiano más estrecho",
    ],
    riskFactors: [
      "Trabajo manual repetitivo o uso prolongado de teclado/mouse",
      "Embarazo",
      "Diabetes o hipotiroidismo",
      "Antecedente familiar",
    ],
    complications: [
      "Debilidad permanente de la mano si no se trata a tiempo",
      "Atrofia del músculo de la base del pulgar en casos avanzados",
      "Pérdida de sensibilidad fina en los dedos",
    ],
    treatments: [
      "Férula nocturna de muñeca en etapas iniciales",
      "Infiltración local para reducir la inflamación",
      "Liberación del túnel carpiano (cirugía) en casos persistentes o con debilidad",
    ],
    faqs: [
      {
        question: "¿La cirugía de túnel carpiano es muy invasiva?",
        answer:
          "No. Es un procedimiento ambulatorio de corta duración, realizado con anestesia local, en el que se libera el ligamento que comprime el nervio mediano — la mayoría de los pacientes regresa a actividades ligeras en pocos días.",
      },
      {
        question: "¿Por qué el hormigueo empeora por las noches?",
        answer:
          "Al dormir, la muñeca suele quedar flexionada, lo que aumenta la presión sobre el nervio mediano dentro del túnel carpiano y explica por qué los síntomas son más intensos durante la noche.",
      },
      {
        question: "¿La férula de muñeca cura el túnel carpiano?",
        answer:
          "La férula alivia los síntomas al mantener la muñeca en posición neutra, especialmente por las noches, pero no corrige la causa estructural de fondo; en casos persistentes, la liberación quirúrgica resuelve la compresión de forma definitiva.",
      },
    ],
    relatedServices: ["sv-liberacion-tunel-carpiano"],
    relatedSymptoms: ["sy-hormigueo-extremidades", "sy-adormecimiento-extremidades"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/tunel-carpiano.jpg",
    seo: {
      title: "Síndrome del Túnel Carpiano: Síntomas y Tratamiento",
      description: "Síndrome del túnel carpiano: por qué se adormece la mano y cómo se trata, con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez.",
      keywords: ["túnel carpiano", "adormecimiento de la mano", "liberación del túnel carpiano", "ortopedista"],
    },
  },
  {
    id: "d-tendinitis-hombro",
    slug: "tendinitis-hombro",
    name: "Tendinitis del Hombro (Síndrome de Manguito Rotador)",
    technicalName: "Tendinopatía del manguito rotador",
    colloquialNames: ["Hombro doloroso", "Desgarro de manguito rotador"],
    description:
      "La tendinitis del hombro afecta a los tendones del manguito rotador, el grupo muscular que estabiliza la articulación del hombro y permite levantar el brazo. Puede ir desde una inflamación leve hasta un desgarro parcial o completo del tendón, siendo más frecuente en personas que realizan movimientos repetitivos por encima de la cabeza o practican deportes de lanzamiento.",
    symptoms: [
      "Dolor en la parte externa del hombro al levantar el brazo",
      "Dolor nocturno al recostarse sobre el hombro afectado",
      "Debilidad para levantar o rotar el brazo",
      "Rigidez progresiva del hombro",
      "Dolor que aparece o empeora después de actividad física",
    ],
    causes: [
      "Movimientos repetitivos por encima de la cabeza (trabajo o deporte)",
      "Desgaste natural del tendón relacionado con la edad",
      "Traumatismo directo sobre el hombro",
      "Pinzamiento del tendón bajo el acromion",
    ],
    riskFactors: [
      "Deportes de lanzamiento o natación",
      "Trabajo manual con brazos elevados de forma repetida",
      "Edad mayor a 40 años",
      "Antecedente de lesiones previas de hombro",
    ],
    complications: [
      "Progresión de la tendinitis a un desgarro completo del tendón",
      "Hombro congelado (rigidez severa) si no se trata la limitación de movimiento",
      "Debilidad funcional persistente del brazo",
    ],
    treatments: [
      "Fisioterapia y fortalecimiento del manguito rotador",
      "Infiltración local para control de la inflamación",
      "Reparación artroscópica del manguito rotador en desgarros significativos",
    ],
    faqs: [
      {
        question: "¿Toda tendinitis de hombro termina en cirugía?",
        answer:
          "No. La mayoría responde a fisioterapia, reposo relativo de la actividad que la provoca e infiltraciones. La cirugía se reserva para desgarros confirmados por imagen que no mejoran con tratamiento conservador.",
      },
      {
        question: "¿Cómo se repara un desgarro del manguito rotador?",
        answer:
          "Mediante artroscopia: a través de pequeñas incisiones se reinserta el tendón dañado al hueso con anclajes, lo que permite una recuperación con menor dolor e incisiones más pequeñas que la cirugía abierta tradicional.",
      },
      {
        question: "¿Puedo seguir trabajando con tendinitis de hombro?",
        answer:
          "Depende de la actividad: trabajos con movimientos repetitivos por encima de la cabeza suelen necesitar ajustes temporales, mientras se completa el tratamiento, para evitar que la inflamación progrese a un desgarro.",
      },
    ],
    relatedServices: ["sv-reparacion-manguito-rotador"],
    relatedSymptoms: ["sy-dolor-post-actividad-fisica", "sy-rigidez-articular"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/tendinitis-hombro.jpg",
    seo: {
      title: "Tendinitis del Hombro: Manguito Rotador",
      description: "Tendinitis de hombro y lesiones del manguito rotador: síntomas y tratamiento con el Dr. Pedro Pablo Navarro, ortopedista en Tuxtla Gutiérrez.",
      keywords: ["tendinitis de hombro", "manguito rotador", "dolor de hombro", "ortopedista Tuxtla Gutiérrez"],
    },
  },
  {
    id: "d-fractura-muneca",
    slug: "fractura-muneca",
    name: "Fractura de Muñeca (Radio Distal)",
    technicalName: "Fractura de extremo distal del radio",
    colloquialNames: ["Muñeca rota", "Fractura de Colles", "Fractura de radio"],
    description:
      "La fractura de muñeca suele afectar el extremo distal del radio y ocurre con frecuencia al caer y apoyar la mano extendida para protegerse. Es una de las fracturas más comunes tanto en personas activas tras caídas deportivas como en adultos mayores con fragilidad ósea. Una valoración ortopédica oportuna con radiografías define si basta con inmovilización o si conviene estabilizar el hueso con cirugía para evitar rigidez y deformidad permanente.",
    symptoms: [
      "Dolor inmediato e intenso en la muñeca tras una caída",
      "Inflamación rápida y hematoma alrededor de la articulación",
      "Deformidad visible en la muñeca o pérdida del contorno normal",
      "Dificultad o imposibilidad para mover la mano y los dedos",
      "Sensibilidad marcada al palpar el extremo del antebrazo",
    ],
    causes: [
      "Caída con apoyo sobre la mano extendida",
      "Impactos directos durante actividades deportivas o ciclismo",
      "Accidentes de tránsito o caídas desde altura",
      "Debilidad ósea asociada a osteoporosis en adultos mayores",
    ],
    riskFactors: [
      "Osteoporosis o baja densidad ósea",
      "Práctica de deportes con riesgo de caídas (patinaje, fútbol, ciclismo)",
      "Superficies resbalosas y caídas domésticas",
      "Edad mayor a 50 años",
    ],
    complications: [
      "Rigidez persistente de la muñeca o los dedos si no se rehabilita adecuadamente",
      "Consolidación en mala posición con limitación funcional",
      "Artrosis postraumática cuando la fractura involucra la superficie articular",
      "Compresión secundaria del nervio mediano (síndrome del túnel carpiano)",
    ],
    treatments: [
      "Reducción cerrada e inmovilización con yeso o férula en fracturas estables y bien alineadas",
      "Osteosíntesis con placa y tornillos en fracturas desplazadas, inestables o intraarticulares",
      "Rehabilitación temprana de dedos y muñeca para recuperar fuerza y movilidad",
    ],
    faqs: [
      {
        question: "¿Toda fractura de muñeca necesita cirugía?",
        answer:
          "No. Las fracturas sin desplazamiento o que mantienen buena alineación tras una reducción cerrada suelen tratarse con inmovilización y seguimiento radiográfico; la cirugía se reserva para fracturas desplazadas, inestables o que afectan la articulación.",
      },
      {
        question: "¿Cuánto tiempo tarda en sanar una fractura de muñeca?",
        answer:
          "La consolidación inicial suele tomar alrededor de 6 semanas, aunque la recuperación completa de la fuerza y el rango de movimiento puede llevar entre 2 y 4 meses según la complejidad de la fractura y la rehabilitación.",
      },
      {
        question: "¿Cómo sé si mi muñeca está fracturada o solo es un esguince?",
        answer:
          "El dolor intenso tras una caída con apoyo de la mano, la inflamación rápida o cualquier deformidad ameritan una radiografía: muchas fracturas de radio distal no muestran deformidad evidente al principio y solo se confirman por imagen.",
      },
    ],
    relatedServices: ["sv-osteosintesis-fracturas"],
    relatedSymptoms: ["sy-dolor-post-actividad-fisica", "sy-rigidez-articular"],
    lastReviewed: "2026-12-18",
    image: "/images/diseases/fractura-muneca.jpg",
    seo: {
      title: "Fractura de Muñeca (Radio Distal): Tratamiento",
      description: "Fractura de muñeca (radio distal): síntomas, urgencias y tratamiento con yeso u osteosíntesis con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["fractura de muñeca", "fractura de radio distal", "traumatólogo Tuxtla Gutiérrez", "muñeca rota"],
    },
  },
  {
    id: "d-fractura-tobillo",
    slug: "fractura-tobillo",
    name: "Fractura de Tobillo",
    technicalName: "Fractura maleolar de tobillo",
    colloquialNames: ["Tobillo roto", "Fractura de maléolo"],
    description:
      "La fractura de tobillo consiste en la rotura de uno o más huesos que forman la articulación del tobillo (extremo inferior de la tibia y el peroné), con frecuencia acompañada de lesión ligamentaria tras una torcedura severa, caída o accidente deportivo. Restaurar con precisión la congruencia articular es fundamental para recuperar la marcha sin dolor y prevenir desgaste prematuro del tobillo.",
    symptoms: [
      "Dolor agudo e inmediato tras una torcedura o golpe",
      "Imposibilidad para apoyar el pie y dar pasos",
      "Inflamación importante y moretón extenso alrededor del tobillo",
      "Deformidad o inestabilidad evidente de la articulación",
      "Dolor localizado al presionar sobre los huesos laterales del tobillo",
    ],
    causes: [
      "Torceduras forzadas del tobillo al caminar, correr o bajar escalones",
      "Caídas con apoyo irregular del pie",
      "Lesiones deportivas de impacto o contacto",
      "Accidentes de motocicleta o automovilísticos",
    ],
    riskFactors: [
      "Deportes con saltos y cambios bruscos de dirección",
      "Calzado inestable o superficies irregulares",
      "Antecedente de esguinces repetidos con inestabilidad previa",
      "Fragilidad ósea en adultos mayores",
    ],
    complications: [
      "Artrosis postraumática del tobillo si la articulación queda mal alineada",
      "Rigidez articular o inflamación residual prolongada",
      "Inestabilidad crónica para caminar en terreno irregular",
    ],
    treatments: [
      "Inmovilización con bota ortopédica o yeso en fracturas estables sin desplazamiento",
      "Osteosíntesis de fracturas con placas y tornillos en fracturas desplazadas o inestables",
      "Fisioterapia progresiva para recuperar movilidad, equilibrio y apoyo seguro",
    ],
    faqs: [
      {
        question: "¿Cómo diferencio una fractura de tobillo de un esguince grave?",
        answer:
          "Ambos producen dolor e inflamación inmediata, por lo que no se distinguen solo a simple vista. La incapacidad para apoyar el pie o el dolor directo sobre el hueso obligan a tomar radiografías para confirmar o descartar fractura.",
      },
      {
        question: "¿Cuándo podré volver a caminar después de una fractura de tobillo?",
        answer:
          "Depende del tipo de fractura y de si requirió fijación quirúrgica: generalmente se inicia un periodo sin apoyo de 4 a 6 semanas, seguido de carga progresiva guiada por controles radiográficos y rehabilitación.",
      },
      {
        question: "¿Qué pasa si no se opera una fractura de tobillo desplazada?",
        answer:
          "Si la articulación consolida desalineada, incluso unos milímetros de desplazamiento alteran la distribución de carga y aumentan considerablemente el riesgo de dolor crónico y desgaste temprano del cartílago.",
      },
    ],
    relatedServices: ["sv-osteosintesis-fracturas"],
    relatedSymptoms: ["sy-dificultad-caminar-escaleras", "sy-dolor-post-actividad-fisica"],
    lastReviewed: "2026-12-18",
    image: "/images/diseases/fractura-tobillo.jpg",
    seo: {
      title: "Fractura de Tobillo: Síntomas y Tratamiento",
      description: "Fractura de tobillo: cómo distinguirla de un esguince, síntomas y opciones de tratamiento con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["fractura de tobillo", "tobillo roto", "osteosíntesis de tobillo", "traumatólogo Chiapas"],
    },
  },
  {
    id: "d-fractura-clavicula-hombro",
    slug: "fractura-clavicula-hombro",
    name: "Fractura de Clavícula y Hombro",
    technicalName: "Fractura de clavícula y húmero proximal",
    colloquialNames: ["Clavícula rota", "Hombro fracturado"],
    description:
      "Las fracturas de clavícula y del extremo superior del hombro (húmero proximal) suelen producirse por caídas directas sobre el hombro, accidentes en bicicleta o motocicleta, o golpes deportivos. Muchas fracturas poco desplazadas consolidan bien con inmovilización, mientras que los desplazamientos importantes, el acortamiento marcado o las fracturas articulares del hombro se benefician de fijación quirúrgica para recuperar la fuerza y el movimiento del brazo.",
    symptoms: [
      "Dolor agudo sobre la clavícula o el hombro que empeora al mover el brazo",
      "Prominencia, escalón o deformidad visible bajo la piel",
      "Inflamación y hematoma que puede descender hacia el brazo o el tórax",
      "Incapacidad para levantar el brazo afectado",
      "Sensación de chasquido o movimiento anormal del hueso al intentar mover el hombro",
    ],
    causes: [
      "Caídas directas sobre el costado del hombro",
      "Accidentes de ciclismo, motocicleta o deportes de contacto",
      "Caídas domésticas sobre el brazo extendido en adultos mayores",
    ],
    riskFactors: [
      "Práctica de deportes de contacto o ciclismo",
      "Osteoporosis (especialmente en fracturas de húmero proximal)",
      "Actividades laborales con riesgo de caídas",
    ],
    complications: [
      "Falta de consolidación ósea (pseudoartrosis) en fracturas muy desplazadas",
      "Rigidez del hombro por inmovilización prolongada sin rehabilitación",
      "Molestia persistente al cargar peso o usar tirantes por consolidación con deformidad",
    ],
    treatments: [
      "Inmovilización con cabestrillo y control radiográfico en fracturas alineadas",
      "Osteosíntesis con placa anatómica y tornillos en fracturas desplazadas, acortadas o con riesgo sobre la piel",
      "Programa de fisioterapia escalonada para prevenir rigidez del hombro",
    ],
    faqs: [
      {
        question: "¿Cuándo se opera una fractura de clavícula?",
        answer:
          "Se considera cirugía cuando el desplazamiento o acortamiento es importante, existen varios fragmentos, hay riesgo de lesión en la piel o se trata de pacientes activos que requieren restaurar la anatomía exacta del hombro.",
      },
      {
        question: "¿Cuánto tiempo se usa el cabestrillo en una fractura de clavícula u hombro?",
        answer:
          "Por lo general entre 3 y 6 semanas según la evolución clínica y las radiografías de control, iniciando movimientos pendulares suaves del hombro en cuanto el especialista lo autoriza para evitar rigidez.",
      },
      {
        question: "¿Una fractura de clavícula mal pegada puede afectar el movimiento del brazo?",
        answer:
          "Un ligero abultamiento cosmético suele ser bien tolerado, pero un acortamiento o angulación importante puede provocar fatiga, debilidad y limitación al elevar el brazo, por lo que conviene evaluar desde el inicio si requiere fijación.",
      },
    ],
    relatedServices: ["sv-osteosintesis-fracturas"],
    relatedSymptoms: ["sy-dolor-post-actividad-fisica", "sy-rigidez-articular"],
    lastReviewed: "2026-12-18",
    image: "/images/diseases/fractura-clavicula-hombro.jpg",
    seo: {
      title: "Fractura de Clavícula y Hombro: Tratamiento",
      description: "Fractura de clavícula y hombro: causas, señales de alarma y cuándo requiere cirugía con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["fractura de clavícula", "fractura de hombro", "húmero proximal", "traumatólogo Tuxtla Gutiérrez"],
    },
  },
  {
    id: "d-fractura-femur-tibia",
    slug: "fractura-femur-tibia",
    name: "Fractura de Fémur y Tibia",
    technicalName: "Fractura diafisaria o articular de fémur y tibia",
    colloquialNames: ["Pierna rota", "Fractura de espinilla", "Fractura de muslo"],
    description:
      "Las fracturas de fémur y tibia comprometen los huesos largos que soportan todo el peso del cuerpo al caminar. Suelen deberse a traumatismos de alta energía (accidentes viales, caídas de altura o impactos deportivos fuertes) o a caídas de menor energía en hueso debilitado. Por su impacto en la movilidad, la gran mayoría requiere estabilización quirúrgica oportuna mediante osteosíntesis para restaurar la longitud y alineación de la pierna y permitir movilización temprana.",
    symptoms: [
      "Dolor intenso en el muslo o la pierna inmediatamente después del traumatismo",
      "Imposibilidad absoluta para apoyar la pierna o ponerse de pie",
      "Deformidad, angulación o acortamiento visible de la extremidad",
      "Inflamación marcada y aumento de volumen rápido en la zona afectada",
      "En fracturas expuestas, herida abierta sobre el sitio de la fractura (urgencia inmediata)",
    ],
    causes: [
      "Accidentes de motocicleta o automovilísticos",
      "Caídas desde altura o atropellamientos",
      "Impactos directos de alta energía en deportes",
      "Caídas de baja energía en pacientes con osteoporosis o prótesis previas",
    ],
    riskFactors: [
      "Conducción en motocicleta o actividades de alto impacto",
      "Osteoporosis o fragilidad ósea",
      "Trabajos en altura sin equipo de protección adecuado",
    ],
    complications: [
      "Síndrome compartimental o lesión vascular/nerviosa en traumatismos graves",
      "Infección ósea, especialmente en fracturas expuestas si se retrasa la atención",
      "Retardo de consolidación o consolidación con desalineación de la pierna",
      "Complicaciones por reposo prolongado si no se estabiliza oportunamente",
    ],
    treatments: [
      "Estabilización quirúrgica con clavo intramedular o placas y tornillos (osteosíntesis de fracturas)",
      "Manejo de urgencia y limpieza quirúrgica inmediata en caso de fractura expuesta",
      "Rehabilitación temprana y programa de apoyo progresivo según control radiográfico",
    ],
    faqs: [
      {
        question: "¿Por qué la mayoría de las fracturas de fémur y tibia se operan?",
        answer:
          "Porque son huesos de carga sometidos a fuerzas musculares muy intensas: la fijación interna con clavo intramedular o placa mantiene la alineación exacta, controla el dolor y permite iniciar la rehabilitación mucho antes que una inmovilización prolongada.",
      },
      {
        question: "¿Qué debo hacer si sospecho una fractura de pierna tras un accidente?",
        answer:
          "No intentar apoyar la pierna ni alinear el hueso por cuenta propia; inmovilizar la extremidad en la posición en que se encuentra y acudir de inmediato a urgencias, especialmente si hay herida abierta, palidez o adormecimiento del pie.",
      },
      {
        question: "¿Cuánto tiempo toma volver a caminar con normalidad?",
        answer:
          "La movilización asistida suele empezar en los primeros días tras la cirugía, con carga parcial progresiva según el patrón de la fractura; la consolidación ósea sólida suele lograrse entre 3 y 6 meses con seguimiento radiográfico.",
      },
    ],
    relatedServices: ["sv-osteosintesis-fracturas"],
    relatedSymptoms: ["sy-dificultad-caminar-escaleras", "sy-dolor-rodilla"],
    lastReviewed: "2026-12-18",
    image: "/images/diseases/fractura-femur-tibia.jpg",
    seo: {
      title: "Fractura de Fémur y Tibia: Tratamiento Quirúrgico",
      description: "Fractura de fémur y tibia: atención traumatológica oportuna y fijación con osteosíntesis con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["fractura de fémur", "fractura de tibia", "pierna rota", "osteosíntesis Tuxtla Gutiérrez"],
    },
  },
];
