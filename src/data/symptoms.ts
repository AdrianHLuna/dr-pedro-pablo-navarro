import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "sy-dolor-lumbar",
    slug: "dolor-lumbar",
    name: "Dolor Lumbar",
    colloquialNames: ["Dolor de espalda baja", "Dolor de cintura"],
    description:
      "El dolor lumbar es la molestia localizada en la zona baja de la espalda, una de las causas más frecuentes de consulta ortopédica. Puede originarse en músculos, ligamentos, articulaciones o discos de la columna, y su intensidad y patrón ayudan a orientar el diagnóstico hacia causas mecánicas simples o hacia condiciones que requieren evaluación especializada, como una hernia de disco o estenosis del canal lumbar.",
    causes: [
      "Lumbalgia mecánica por sobrecarga muscular o postural",
      "Hernia de disco lumbar",
      "Estenosis del canal lumbar",
      "Espondilolistesis",
      "Fractura vertebral por osteoporosis",
    ],
    alarmSigns: [
      "Pérdida del control de esfínteres (orina o heces)",
      "Debilidad progresiva en una o ambas piernas",
      "Adormecimiento en la zona genital o interna de los muslos",
      "Dolor lumbar tras un traumatismo importante",
      "Fiebre asociada al dolor de espalda",
    ],
    whyConsult:
      "Si el dolor lumbar persiste más de 2-3 semanas, se irradia a la pierna, o se acompaña de hormigueo o debilidad, es momento de una valoración con especialista en columna para identificar la causa exacta y evitar que se vuelva crónico.",
    faqs: [
      {
        question: "¿Cuándo el dolor lumbar es una urgencia?",
        answer:
          "Cuando se acompaña de pérdida del control de esfínteres, debilidad progresiva en las piernas o adormecimiento en la zona genital — estas señales requieren atención de urgencia inmediata, nunca manejo por WhatsApp o a distancia.",
      },
      {
        question: "¿El reposo en cama ayuda a mejorar el dolor lumbar?",
        answer:
          "El reposo prolongado en cama en realidad puede retrasar la recuperación; se recomienda mantenerse en movimiento dentro de lo tolerable, salvo indicación específica distinta del especialista.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-lumbalgia", "d-fractura-vertebral-osteoporosis", "d-estenosis-canal-lumbar", "d-escoliosis", "d-espondilolistesis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-lumbar.jpg",
    seo: {
      title: "Dolor Lumbar: Causas y Cuándo Consultar",
      description: "Dolor lumbar: causas frecuentes, señales de alarma y cuándo consultar a un especialista en columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["dolor lumbar", "dolor de espalda baja", "especialista en columna Tuxtla Gutiérrez"],
    },
  },
  {
    id: "sy-dolor-rodilla",
    slug: "dolor-rodilla",
    name: "Dolor en Rodilla",
    colloquialNames: ["Dolor de rodilla"],
    description:
      "El dolor de rodilla puede originarse por desgaste articular progresivo (artrosis), una lesión deportiva aguda o sobreuso. Su localización exacta, si aparece al subir/bajar escaleras, y si se acompaña de inflamación o inestabilidad son datos clave para orientar el diagnóstico y definir si el tratamiento será conservador o quirúrgico.",
    causes: [
      "Gonartrosis (desgaste del cartílago)",
      "Lesiones deportivas (meniscales o ligamentarias)",
      "Sobreuso o sobrecarga articular",
      "Tendinitis alrededor de la rodilla",
    ],
    alarmSigns: [
      "Imposibilidad de apoyar la pierna tras un traumatismo",
      "Deformidad visible de la rodilla",
      "Inflamación súbita e intensa con fiebre",
      "Bloqueo articular que impide mover la rodilla",
    ],
    whyConsult:
      "Si el dolor de rodilla limita caminar, subir escaleras o persiste más de 2 semanas, o si hubo un episodio de inestabilidad o \"falseo\" durante actividad física, conviene una valoración ortopédica para descartar lesión estructural.",
    faqs: [
      {
        question: "¿El dolor de rodilla al subir escaleras siempre es artrosis?",
        answer:
          "Es un patrón característico de la gonartrosis, pero también puede deberse a problemas de la rótula o tendinitis; una evaluación clínica e imagen confirman la causa exacta.",
      },
      {
        question: "¿Debo dejar de hacer ejercicio si me duele la rodilla?",
        answer:
          "No necesariamente — depende de la causa. Muchas veces se recomienda modificar el tipo de actividad (menor impacto) en vez de suspenderla por completo, bajo guía del especialista.",
      },
    ],
    relatedConditions: ["d-gonartrosis", "d-lesiones-deportivas", "d-fractura-femur-tibia"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-rodilla.jpg",
    seo: {
      title: "Dolor en Rodilla: Causas y Cuándo Consultar",
      description: "Dolor de rodilla: causas frecuentes y cuándo consultar a un ortopedista en Tuxtla Gutiérrez, Chiapas, con el Dr. Pedro Pablo Navarro.",
      keywords: ["dolor de rodilla", "dolor en rodilla al caminar", "ortopedista Tuxtla Gutiérrez"],
    },
  },
  {
    id: "sy-dolor-cadera",
    slug: "dolor-cadera",
    name: "Dolor en Cadera",
    colloquialNames: ["Dolor de cadera"],
    description:
      "El dolor de cadera puede sentirse en la ingle, el muslo o incluso irradiarse hacia la rodilla, y su origen más frecuente en adultos mayores es el desgaste articular (coxartrosis). En pacientes que sufren una caída, el dolor intenso de cadera con incapacidad para caminar obliga a descartar una fractura de cadera de inmediato.",
    causes: [
      "Coxartrosis (desgaste del cartílago de cadera)",
      "Fractura de cadera tras una caída",
      "Bursitis de cadera",
      "Problemas referidos desde la columna lumbar",
    ],
    alarmSigns: [
      "Incapacidad para apoyar la pierna tras una caída",
      "Acortamiento o rotación anormal de la pierna",
      "Dolor intenso de inicio súbito sin causa clara",
      "Fiebre asociada al dolor de cadera",
    ],
    whyConsult:
      "Si el dolor de cadera aparece tras una caída y no se puede caminar con normalidad, se debe buscar atención de urgencia de inmediato por la posibilidad de una fractura; si es un dolor progresivo sin caída, una valoración ortopédica programada es lo indicado.",
    faqs: [
      {
        question: "¿El dolor de cadera siempre viene de la cadera misma?",
        answer:
          "No siempre. Problemas de la columna lumbar, como hernias de disco o estenosis, pueden manifestarse como dolor referido hacia la cadera o el muslo, por lo que la evaluación debe considerar ambas posibilidades.",
      },
      {
        question: "¿Qué estudios se piden para el dolor de cadera?",
        answer:
          "Generalmente se inicia con una radiografía simple de cadera; si no es concluyente o se sospecha una causa articular temprana, puede complementarse con resonancia magnética.",
      },
    ],
    relatedConditions: ["d-fractura-cadera", "d-coxartrosis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-cadera.jpg",
    seo: {
      title: "Dolor en Cadera: Causas y Cuándo Consultar",
      description: "Dolor de cadera: causas frecuentes, señales de alarma tras una caída y cuándo consultar, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["dolor de cadera", "dolor en la ingle", "ortopedista Tuxtla Gutiérrez"],
    },
  },
  {
    id: "sy-adormecimiento-extremidades",
    slug: "adormecimiento-extremidades",
    name: "Adormecimiento de Brazos y Piernas",
    colloquialNames: ["Se me duerme el brazo", "Se me duerme la pierna"],
    description:
      "El adormecimiento de brazos o piernas suele indicar que un nervio está siendo comprimido en algún punto de su trayecto, ya sea en la columna (hernia de disco, estenosis del canal) o en un sitio más periférico, como la muñeca en el síndrome del túnel carpiano. Identificar el patrón exacto (qué dedos, qué zona, con qué posiciones mejora o empeora) ayuda a localizar el origen del problema.",
    causes: [
      "Hernia de disco cervical o lumbar",
      "Estenosis del canal lumbar",
      "Síndrome del túnel carpiano",
      "Ciática",
    ],
    alarmSigns: [
      "Adormecimiento que aparece junto con debilidad progresiva",
      "Pérdida de control de esfínteres",
      "Adormecimiento que afecta ambas piernas de forma simultánea y progresiva",
      "Inicio súbito asociado a un traumatismo importante",
    ],
    whyConsult:
      "Si el adormecimiento es persistente, progresivo, o se acompaña de debilidad para mover la extremidad, conviene una evaluación especializada para identificar y tratar la causa antes de que el daño del nervio se vuelva permanente.",
    faqs: [
      {
        question: "¿El adormecimiento ocasional de una pierna al sentarme es grave?",
        answer:
          "El adormecimiento breve por una mala postura al sentarse (que mejora al cambiar de posición) suele ser benigno; la preocupación aumenta cuando es persistente, recurrente sin causa postural clara, o se acompaña de debilidad.",
      },
      {
        question: "¿Qué especialista debo consultar por adormecimiento de brazos o piernas?",
        answer:
          "Si el patrón apunta a la columna (se asocia a dolor de cuello o espalda), un especialista en columna es la primera opción; si se limita a la mano, también puede evaluarse como síndrome del túnel carpiano.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-estenosis-canal-lumbar", "d-ciatica", "d-tunel-carpiano"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/adormecimiento-extremidades.jpg",
    seo: {
      title: "Adormecimiento de Brazos y Piernas: Causas",
      description: "Adormecimiento de brazos y piernas: posibles causas y cuándo consultar a un especialista en columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["adormecimiento de brazos", "adormecimiento de piernas", "hormigueo en extremidades"],
    },
  },
  {
    id: "sy-hormigueo-extremidades",
    slug: "hormigueo-extremidades",
    name: "Hormigueo en Brazos y Piernas",
    colloquialNames: ["Hormigueo", "Sensación de \"toque eléctrico\""],
    description:
      "El hormigueo en brazos o piernas es una sensación anormal (parestesia) que suele acompañar a la compresión de un nervio, ya sea en la columna o en un punto más distal de su trayecto. Cuando el hormigueo sigue un trayecto específico de la extremidad, suele ayudar a identificar qué raíz nerviosa o qué nervio periférico está comprometido.",
    causes: [
      "Hernia de disco con compresión de raíz nerviosa",
      "Ciática",
      "Síndrome del túnel carpiano",
      "Mala postura prolongada (causa transitoria y benigna)",
    ],
    alarmSigns: [
      "Hormigueo que se acompaña de debilidad progresiva",
      "Hormigueo en ambas piernas junto con dificultad para caminar",
      "Pérdida de control de esfínteres",
    ],
    whyConsult:
      "Si el hormigueo es persistente, recurrente o sigue un trayecto específico del brazo o la pierna, una valoración especializada ayuda a identificar el nervio comprometido y a iniciar tratamiento antes de que aparezca debilidad.",
    faqs: [
      {
        question: "¿Qué diferencia hay entre hormigueo y adormecimiento?",
        answer:
          "El hormigueo es una sensación de \"piquetes\" u \"hormigas\", mientras que el adormecimiento implica pérdida parcial de la sensibilidad; ambos pueden presentarse juntos y suelen compartir el mismo tipo de causa nerviosa.",
      },
      {
        question: "¿El hormigueo ocasional en los dedos siempre es preocupante?",
        answer:
          "No. Un hormigueo breve y ocasional, sobre todo tras mantener una postura fija, suele ser benigno; la evaluación se recomienda cuando es frecuente, sigue un trayecto específico o se acompaña de debilidad.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-ciatica", "d-tunel-carpiano"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/hormigueo-extremidades.jpg",
    seo: {
      title: "Hormigueo en Brazos y Piernas: Causas",
      description: "Hormigueo en brazos y piernas: posibles causas y cuándo consultar a un especialista, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["hormigueo en brazos", "hormigueo en piernas", "parestesias"],
    },
  },
  {
    id: "sy-dolor-cuello",
    slug: "dolor-cuello",
    name: "Dolor de Cuello (Cervicalgia)",
    colloquialNames: ["Dolor cervical", "Tortícolis"],
    description:
      "El dolor de cuello puede originarse por tensión muscular (la causa más común y benigna) o por compresión de una raíz nerviosa cervical, como ocurre en una hernia de disco cervical. Cuando el dolor se irradia hacia el hombro o el brazo, o se acompaña de hormigueo en la mano, conviene descartar un origen discal.",
    causes: [
      "Tensión muscular cervical por postura o estrés",
      "Hernia de disco cervical",
      "Artrosis de las articulaciones cervicales",
    ],
    alarmSigns: [
      "Dolor cervical tras un traumatismo importante",
      "Debilidad en un brazo asociada al dolor de cuello",
      "Dolor cervical con fiebre o rigidez severa de nuca",
    ],
    whyConsult:
      "Si el dolor de cuello se irradia al brazo, se acompaña de hormigueo en la mano, o persiste más de 2-3 semanas pese a manejo conservador, es momento de una valoración especializada de columna.",
    faqs: [
      {
        question: "¿El dolor de cuello por mala postura es igual que una hernia cervical?",
        answer:
          "No. El dolor por tensión muscular suele ser localizado y mejorar con estiramientos y cambios posturales, mientras que la hernia cervical típicamente irradia dolor, hormigueo o debilidad hacia el brazo o la mano.",
      },
      {
        question: "¿Qué puedo hacer en casa para el dolor de cuello leve?",
        answer:
          "Estiramientos suaves, calor local y evitar posturas prolongadas con el cuello flexionado (como mirar el celular hacia abajo) suelen ayudar; si no mejora en 1-2 semanas, conviene una valoración profesional.",
      },
    ],
    relatedConditions: ["d-hernia-disco"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-cuello.jpg",
    seo: {
      title: "Dolor de Cuello (Cervicalgia): Causas",
      description: "Dolor de cuello o cervicalgia: causas frecuentes y cuándo consultar a un especialista en columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["dolor de cuello", "cervicalgia", "dolor cervical", "especialista en columna"],
    },
  },
  {
    id: "sy-dolor-irradiado-pierna",
    slug: "dolor-irradiado-pierna",
    name: "Dolor Irradiado a la Pierna (Ciática)",
    colloquialNames: ["Dolor que baja por la pierna", "Ciática"],
    description:
      "El dolor que se irradia desde la espalda baja hacia la pierna, siguiendo el trayecto del nervio ciático, es uno de los síntomas más característicos de compresión de una raíz nerviosa lumbar. Su patrón (qué parte de la pierna, si llega hasta el pie, qué lo mejora o empeora) ayuda a identificar la causa exacta.",
    causes: [
      "Hernia de disco lumbar",
      "Estenosis del canal lumbar",
      "Espondilolistesis",
    ],
    alarmSigns: [
      "Debilidad progresiva de la pierna o el pie",
      "Pérdida de control de esfínteres",
      "Dolor intenso de inicio súbito que impide caminar por completo",
    ],
    whyConsult:
      "Si el dolor irradiado a la pierna persiste más de 4-6 semanas, es muy intenso, o se acompaña de debilidad para mover el pie, conviene una valoración especializada para definir el tratamiento adecuado.",
    faqs: [
      {
        question: "¿El dolor que baja por la pierna siempre viene de la espalda?",
        answer:
          "En la gran mayoría de los casos sí, por compresión de una raíz nerviosa lumbar, aunque en ocasiones menos frecuentes puede originarse por espasmo del músculo piriforme sin compresión discal.",
      },
      {
        question: "¿Qué tan rápido debo buscar atención si el dolor baja por la pierna?",
        answer:
          "Si es tolerable, una valoración en los primeros días es razonable; si es muy intenso, impide caminar, o se acompaña de debilidad del pie, la evaluación debe ser lo antes posible.",
      },
    ],
    relatedConditions: ["d-hernia-disco", "d-espondilolistesis", "d-ciatica"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-irradiado-pierna.jpg",
    seo: {
      title: "Dolor Irradiado a la Pierna (Ciática): Causas",
      description: "Dolor que baja por la pierna (ciática): causas y cuándo consultar a un especialista en columna en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["dolor irradiado a la pierna", "ciática", "dolor que baja por la pierna"],
    },
  },
  {
    id: "sy-rigidez-articular",
    slug: "rigidez-articular",
    name: "Rigidez Articular",
    colloquialNames: ["Articulaciones tiesas", "Dificultad para moverse al despertar"],
    description:
      "La rigidez articular es la dificultad para iniciar el movimiento de una articulación, típicamente más marcada al despertar o tras periodos prolongados sin moverse, y que mejora conforme se usa la articulación. Es un síntoma característico de la artrosis (rodilla, cadera) y también puede acompañar a condiciones de la columna como la escoliosis.",
    causes: [
      "Gonartrosis",
      "Coxartrosis",
      "Lumbalgia mecánica crónica",
      "Escoliosis",
    ],
    alarmSigns: [
      "Rigidez acompañada de inflamación intensa y fiebre",
      "Rigidez que empeora de forma rápida en pocos días",
    ],
    whyConsult:
      "Si la rigidez articular es persistente, limita las actividades cotidianas, o se acompaña de dolor progresivo, una valoración ortopédica ayuda a definir la causa y el tratamiento más adecuado.",
    faqs: [
      {
        question: "¿La rigidez matutina de pocos minutos es normal?",
        answer:
          "Cierta rigidez breve al despertar, que mejora en pocos minutos con el movimiento, puede ser habitual; cuando dura más de 30 minutos o limita las actividades, conviene evaluarla con un especialista.",
      },
      {
        question: "¿Estirar ayuda a la rigidez articular?",
        answer:
          "Sí, el estiramiento suave y regular, junto con mantenerse en movimiento, suele mejorar la rigidez articular de origen artrósico o mecánico; evitar el sedentarismo prolongado también ayuda.",
      },
    ],
    relatedConditions: [
      "d-lumbalgia",
      "d-gonartrosis",
      "d-coxartrosis",
      "d-escoliosis",
      "d-tendinitis-hombro",
      "d-fractura-muneca",
      "d-fractura-clavicula-hombro",
    ],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/rigidez-articular.jpg",
    seo: {
      title: "Rigidez Articular: Causas y Cuándo Consultar",
      description: "Rigidez articular: causas frecuentes en rodilla, cadera y columna, y cuándo consultar, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["rigidez articular", "articulaciones tiesas", "rigidez de rodilla"],
    },
  },
  {
    id: "sy-debilidad-piernas",
    slug: "debilidad-piernas",
    name: "Debilidad en Piernas",
    colloquialNames: ["Piernas débiles", "Se me doblan las piernas"],
    description:
      "La debilidad en las piernas, cuando no se explica por falta de condición física, suele indicar un problema de origen nervioso en la columna lumbar, como una hernia de disco o estenosis del canal que comprime las raíces nerviosas que controlan los músculos de la pierna. Es un síntoma que requiere evaluación oportuna porque, si no se trata, puede dejar secuelas permanentes.",
    causes: [
      "Estenosis del canal lumbar",
      "Hernia de disco con compresión radicular severa",
      "Espondilolistesis con compromiso nervioso",
    ],
    alarmSigns: [
      "Debilidad que progresa en cuestión de horas o pocos días",
      "Debilidad en ambas piernas de forma simultánea",
      "Pérdida de control de esfínteres asociada",
    ],
    whyConsult:
      "La debilidad progresiva en las piernas es una señal que debe evaluarse con prontitud por un especialista en columna, ya que la compresión nerviosa prolongada puede dejar daño permanente si no se trata a tiempo.",
    faqs: [
      {
        question: "¿La debilidad en piernas por un problema de columna se puede revertir?",
        answer:
          "Depende del tiempo de evolución: entre más pronto se identifique y trate la compresión nerviosa que la origina, mayor es la probabilidad de recuperación completa de la fuerza muscular.",
      },
      {
        question: "¿Qué diferencia hay entre debilidad por falta de condición y debilidad neurológica?",
        answer:
          "La debilidad por falta de condición mejora con ejercicio progresivo; la de origen neurológico suele ser más brusca, a veces asimétrica, y puede acompañarse de adormecimiento o alteración de reflejos, lo que amerita evaluación especializada.",
      },
    ],
    relatedConditions: ["d-estenosis-canal-lumbar"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/debilidad-piernas.jpg",
    seo: {
      title: "Debilidad en Piernas: Causas y Cuándo Consultar",
      description: "Debilidad en las piernas: posibles causas de columna y cuándo buscar atención especializada en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["debilidad en piernas", "piernas débiles", "especialista en columna"],
    },
  },
  {
    id: "sy-crujidos-articulares",
    slug: "crujidos-articulares",
    name: "Chasquidos o Crujidos Articulares",
    colloquialNames: ["Tronido de rodilla", "Crepitación"],
    description:
      "Los chasquidos o crujidos al mover una articulación (crepitación) son frecuentes en la rodilla y la cadera, y cuando se acompañan de dolor o inflamación suelen reflejar desgaste del cartílago articular. Un crujido aislado sin dolor rara vez tiene significado clínico, pero su combinación con otros síntomas sí orienta hacia artrosis.",
    causes: [
      "Gonartrosis",
      "Coxartrosis",
      "Irregularidades superficiales del cartílago articular",
    ],
    alarmSigns: [
      "Crujidos asociados a bloqueo articular súbito",
      "Crujidos con inflamación intensa y dolor creciente",
    ],
    whyConsult:
      "Si los crujidos articulares se acompañan de dolor, inflamación o limitación para mover la articulación, conviene una valoración ortopédica para evaluar el estado del cartílago.",
    faqs: [
      {
        question: "¿Los crujidos de rodilla sin dolor son peligrosos?",
        answer:
          "En general no: muchas personas presentan crujidos articulares ocasionales sin ningún problema de fondo. La preocupación aumenta cuando se acompañan de dolor, inflamación o limitación funcional.",
      },
      {
        question: "¿Los crujidos de rodilla significan que ya tengo artrosis?",
        answer:
          "No por sí solos: la crepitación sin dolor es común a cualquier edad; el diagnóstico de artrosis requiere evaluación clínica y, con frecuencia, una radiografía que muestre el desgaste real del cartílago.",
      },
    ],
    relatedConditions: ["d-gonartrosis", "d-coxartrosis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/crujidos-articulares.jpg",
    seo: {
      title: "Chasquidos o Crujidos Articulares: Causas",
      description: "Chasquidos o crujidos en rodilla y cadera: cuándo son normales y cuándo consultar, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["crujidos de rodilla", "chasquidos articulares", "crepitación de rodilla"],
    },
  },
  {
    id: "sy-dificultad-caminar-escaleras",
    slug: "dificultad-caminar-escaleras",
    name: "Dificultad para Caminar o Subir Escaleras",
    colloquialNames: ["Me cuesta subir escaleras", "Camino con dificultad"],
    description:
      "La dificultad para caminar distancias largas o subir y bajar escaleras suele reflejar un problema articular de rodilla o cadera (artrosis) o, cuando aparece junto con dolor en ambas piernas que mejora al sentarse, puede indicar estenosis del canal lumbar. Identificar el patrón exacto ayuda a diferenciar entre un origen articular y uno neurológico.",
    causes: [
      "Gonartrosis",
      "Coxartrosis",
      "Estenosis del canal lumbar",
      "Secuela de fractura de cadera",
    ],
    alarmSigns: [
      "Dificultad para caminar de aparición súbita",
      "Debilidad asociada que progresa rápidamente",
      "Dolor intenso que impide por completo el apoyo de la pierna",
    ],
    whyConsult:
      "Si la dificultad para caminar o subir escaleras ha ido en aumento, limita las actividades cotidianas, o se acompaña de dolor persistente, conviene una valoración especializada para identificar la causa.",
    faqs: [
      {
        question: "¿Cómo sé si mi dificultad para caminar viene de la rodilla o de la columna?",
        answer:
          "Si mejora al sentarse o inclinarse hacia adelante y se acompaña de dolor en ambas piernas, suele apuntar a la columna (estenosis); si el dolor está localizado en la articulación y empeora al subir escaleras específicamente, suele ser de origen articular.",
      },
      {
        question: "¿Usar bastón es un signo de que la situación es grave?",
        answer:
          "No necesariamente — un bastón o andadera bien indicados pueden mejorar la seguridad y la independencia mientras se define y trata la causa de fondo, sin que eso signifique que la condición no tenga solución.",
      },
    ],
    relatedConditions: [
      "d-fractura-cadera",
      "d-gonartrosis",
      "d-coxartrosis",
      "d-estenosis-canal-lumbar",
      "d-fractura-tobillo",
      "d-fractura-femur-tibia",
    ],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dificultad-caminar-escaleras.jpg",
    seo: {
      title: "Dificultad para Caminar o Subir Escaleras: Causas",
      description: "Dificultad para caminar o subir escaleras: posibles causas articulares y de columna, con el Dr. Pedro Pablo Navarro en Tuxtla Gutiérrez.",
      keywords: ["dificultad para caminar", "dificultad para subir escaleras", "dolor al caminar"],
    },
  },
  {
    id: "sy-dolor-post-actividad-fisica",
    slug: "dolor-post-actividad-fisica",
    name: "Dolor Después de Actividad Física o Deportes",
    colloquialNames: ["Dolor al hacer ejercicio", "Dolor después de entrenar"],
    description:
      "El dolor que aparece o empeora después de actividad física o deportiva puede reflejar desde una sobrecarga muscular simple hasta una lesión estructural (ligamentaria, meniscal o tendinosa) que requiere evaluación. La localización del dolor y si se acompaña de inflamación, inestabilidad o un episodio específico de lesión ayudan a orientar el diagnóstico.",
    causes: [
      "Lesiones deportivas (ligamentarias, meniscales)",
      "Tendinitis del hombro u otras tendinopatías por sobreuso",
      "Sobrecarga muscular por entrenamiento sin periodos de recuperación adecuados",
    ],
    alarmSigns: [
      "Dolor intenso inmediato tras un movimiento específico con sensación de \"tronido\"",
      "Inflamación importante que aparece en minutos",
      "Imposibilidad de continuar la actividad por dolor o inestabilidad",
    ],
    whyConsult:
      "Si el dolor posterior a la actividad física persiste más de una semana, se acompaña de inflamación notoria o inestabilidad articular, conviene una valoración ortopédica antes de retomar el ejercicio.",
    faqs: [
      {
        question: "¿Todo dolor muscular después de ejercitarme es motivo de consulta?",
        answer:
          "No. El dolor muscular leve que mejora en 2-3 días (dolor muscular de aparición tardía) es normal; la consulta se recomienda cuando el dolor es articular, persiste, se acompaña de inflamación o limita el movimiento.",
      },
      {
        question: "¿Debo dejar de hacer deporte si me duele después de entrenar?",
        answer:
          "No siempre es necesario suspenderlo por completo; muchas veces basta con ajustar la intensidad o la técnica mientras se evalúa la causa, salvo que haya señales de alarma como inestabilidad o inflamación importante.",
      },
    ],
    relatedConditions: [
      "d-lesiones-deportivas",
      "d-tendinitis-hombro",
      "d-fractura-muneca",
      "d-fractura-tobillo",
      "d-fractura-clavicula-hombro",
    ],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-post-actividad-fisica.jpg",
    seo: {
      title: "Dolor Después de Actividad Física: Causas",
      description: "Dolor después de hacer ejercicio o deporte: posibles causas y cuándo consultar a un ortopedista en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["dolor después de ejercicio", "dolor al hacer deporte", "lesión deportiva"],
    },
  },
];
