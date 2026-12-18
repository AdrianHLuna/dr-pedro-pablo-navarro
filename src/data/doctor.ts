import type { DoctorProfile } from "@/types/schema";

// Dr. Pedro Pablo Navarro Ruiz — Ortopedia y Traumatología, alta especialidad
// en Cirugía de Columna (Universidad La Salle). Tuxtla Gutiérrez, Chiapas
// (inferido del LADA 961 y confirmado con el usuario, 2026-12-15 — el intake
// no traía Ciudad/Estado). Catálogo clínico ampliado con el conocimiento
// médico real de Ortopedia/Columna sobre las 5-6 entidades que sí trajo el
// intake (AGENTS.md §3: ampliar con contenido clínico general válido no
// cuenta como fabricar información — nunca se inventan cifras, cédulas,
// precios ni testimonios).
const googleReviewsUrl =
  "https://www.google.com/maps/place/Dr+Pedro+Pablo+Navarro+Ruiz+%7C+Traumat%C3%B3logo+Ortopedista+%7C+Especialista+en+Columna/@16.7558159,-93.1390267,17z/data=!4m8!3m7!1s0x85ecd9cca4a337f1:0x94d1fed8ee63a20c!8m2!3d16.7558159!4d-93.1364518!9m1!1b1!16s%2Fg%2F11_1rv153s!5m1!1e4?entry=ttu";

export const doctor: DoctorProfile = {
  name: "Pedro Pablo Navarro Ruiz",
  title: "Dr.",
  specialty: "Ortopedia y Traumatología",
  specialistTitle: "Ortopedia y Traumatología",
  subspecialty: "Cirugía de Columna",
  cedula: "9939922",
  cedulaInstitucion: "UNACH",
  cedulaEspecialidad: "12728626",
  cedulaEspecialidadInstitucion: "BUAP",
  // cofepris: no confirmado en el intake — formatCredentials() ya muestra
  // "cofepris:En trámite" en vez de omitir el segmento (AGENTS.md §3).
  phone: "+529612294376",
  whatsapp: "+529612294376",
  // Línea de urgencias real, distinta de citas/WhatsApp (AGENTS.md §4).
  emergencyPhone: "+529612035558",
  // email: no confirmado en el intake — nunca se inventa (lección de
  // dra-thamara-garcia). Campo opcional en este schema, guardado en toda
  // la UI y el JSON-LD.
  address: "Consultorio 506, Torre VP Médica, Boulevard Belisario Domínguez",
  city: "Tuxtla Gutiérrez",
  state: "Chiapas",
  country: "México",
  googleMapsUrl: googleReviewsUrl,
  geo: { latitude: 16.7558159, longitude: -93.1364518 },
  // consultationPrice: valor centinela 1 — no hay precio real confirmado
  // (AGENTS.md §4: priceRange/paymentAccepted nunca se emiten mientras el
  // valor sea este centinela).
  consultationPrice: 1,
  paymentMethods: ["Efectivo", "Transferencia"],
  insurances: ["Acepta todas las aseguradoras médicas — pago directo"],
  schedule: "9:00 a 14:00 h",
  acceptingNewPatients: true,
  // photo: sin foto real todavía — el Hero/About reservan igual el espacio
  // grande (lección de Blanca/Emmanuel, 2026-12-08), nunca se fabrica una ruta.
  bio: "El Dr. Pedro Pablo Navarro Ruiz es especialista en Ortopedia y Traumatología con alta especialidad en Cirugía de Columna por la Universidad La Salle. Ha atendido a más de 3,000 pacientes y realizado más de 500 procedimientos y cirugías, con adiestramiento específico en cirugía endoscópica de columna. Es miembro certificado del Consejo Mexicano de Ortopedia y Traumatología, de la Asociación Mexicana de Cirujanos de Columna y del Colegio de Ortopedia y Traumatología del Estado de Chiapas. Atiende en Tuxtla Gutiérrez, Chiapas.",
  philosophy:
    "La columna sostiene cada movimiento del cuerpo: un diagnóstico preciso y una técnica mínimamente invasiva son la diferencia entre una cirugía que limita y una que devuelve movilidad real.",
  experience: [],
  stats: [
    { label: "Pacientes atendidos", value: "+3,000" },
    { label: "Cirugías y procedimientos realizados", value: "+500" },
  ],
  certifications: [
    {
      name: "Certificado por el Consejo Mexicano de Ortopedia y Traumatología",
      institution: "Consejo Mexicano de Ortopedia y Traumatología",
      acronym: "CMOT",
      logo: "/images/institutions/cmot.png",
    },
    {
      name: "Miembro de la Asociación Mexicana de Cirujanos de Columna",
      institution: "Asociación Mexicana de Cirujanos de Columna",
      acronym: "AMCICO",
      logo: "/images/institutions/amcico.png",
    },
    {
      name: "Miembro del Colegio de Ortopedia y Traumatología del Estado de Chiapas",
      institution: "Colegio de Ortopedia y Traumatología del Estado de Chiapas",
      acronym: "COTECH",
      logo: "/images/institutions/cotech.png",
    },
  ],
  education: [
    {
      degree: "Médico Cirujano",
      institution: "Universidad Autónoma de Chiapas",
      acronym: "UNACH",
      logo: "/images/institutions/unach.png",
    },
    {
      degree: "Especialidad en Ortopedia y Traumatología",
      institution: "Benemérita Universidad Autónoma de Puebla",
      acronym: "BUAP",
      logo: "/images/institutions/buap.png",
    },
    {
      degree: "Alta Especialidad en Cirugía de Columna",
      institution: "Universidad La Salle",
      acronym: "ULSA",
      logo: "/images/institutions/ulsa.png",
    },
  ],
  googleRating: { value: 5.0, count: 22 },
  testimonials: [
    {
      id: "rev-google-1",
      patientName: "Tanya Champo Nieto",
      rating: 5,
      text: "Estamos muy agradecidos por la atención que el dr Navarro nos brindó, su profesionalismo y si calidad humana lo distingue. Gracias por la confianza y seguridad que nos brindó durante todo el proceso de la cirugía de columna de mi papá y la cirugía de rodilla de mi esposo, en ambos el resultado fue excelente. Es admirable encontrar especialistas tan comprometidos con sus pacientes. ¡Totalmente recomendado!",
      sourceUrl: googleReviewsUrl,
      date: "2026-12",
    },
    {
      id: "rev-google-2",
      patientName: "Luz Alvarez",
      rating: 5,
      text: "Estoy muy agradecida con el doctor por su profesionalismo y atención. Me realizó una cirugía de hernia en la columna y mi recuperación fue muy rápida. El resultado fue muy satisfactorio, quedé muy bien y me siento feliz de haber estado en sus manos. Sin duda, lo recomiendo ampliamente.",
      sourceUrl: googleReviewsUrl,
      date: "2026-12",
    },
    {
      id: "rev-google-3",
      patientName: "Elvy María Martínez Islas",
      rating: 5,
      text: "Excelente médico. Su diagnóstico fue acertado y la atención que recibí fue excelente. Agradezco mucho su profesionalismo y su calidad humana. Lo recomiendo con toda confianza.",
      sourceUrl: googleReviewsUrl,
      date: "2026-12",
    },
    {
      id: "rev-google-4",
      patientName: "María José Ahumada Arreola",
      rating: 5,
      text: "Excelente doctor, operó a mi mamá del hombro y su recuperación fue muy rápida y todo quedó súper bien. Muy preparado y atento con su atención.",
      sourceUrl: googleReviewsUrl,
      date: "2026-12",
    },
    {
      id: "rev-google-5",
      patientName: "Martha Cecilia Islas Olmos",
      rating: 5,
      text: "Excelente Traumatólogo. atiende en forma humana. con ética profesional para su diagnóstico y recomendaciones. Lo recomiendo totalmente",
      sourceUrl: googleReviewsUrl,
      date: "2026-12",
    },
    {
      id: "rev-google-6",
      patientName: "Alberto Lopez",
      rating: 5,
      text: "Me fue de 10 con el Doctor Navarro Ruiz, su consulta fue muy profesional y paciente para escucharme, hoy me siento como nuevo.",
      sourceUrl: googleReviewsUrl,
      date: "2026-12",
    },
  ],
  sameAs: [googleReviewsUrl],
};
