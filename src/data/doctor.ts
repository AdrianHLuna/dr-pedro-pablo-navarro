import type { DoctorProfile } from "@/types/schema";

// Dr. Pedro Pablo Navarro Ruiz — Ortopedia y Traumatología, alta especialidad
// en Cirugía de Columna (Universidad La Salle). Tuxtla Gutiérrez, Chiapas
// (inferido del LADA 961 y confirmado con el usuario, 2026-12-15 — el intake
// no traía Ciudad/Estado). Catálogo clínico ampliado con el conocimiento
// médico real de Ortopedia/Columna sobre las 5-6 entidades que sí trajo el
// intake (AGENTS.md §3: ampliar con contenido clínico general válido no
// cuenta como fabricar información — nunca se inventan cifras, cédulas,
// precios ni testimonios).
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
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Torre+VP+Medica%2C+Boulevard+Belisario+Dominguez%2C+Tuxtla+Gutierrez%2C+Chiapas",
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
    },
    {
      name: "Miembro de la Asociación Mexicana de Cirujanos de Columna",
      institution: "Asociación Mexicana de Cirujanos de Columna",
    },
    {
      name: "Miembro del Colegio de Ortopedia y Traumatología del Estado de Chiapas",
      institution: "Colegio de Ortopedia y Traumatología del Estado de Chiapas",
    },
  ],
  education: [
    {
      degree: "Médico Cirujano",
      institution: "Universidad Autónoma de Chiapas",
    },
    {
      degree: "Especialidad en Ortopedia y Traumatología",
      institution: "Benemérita Universidad Autónoma de Puebla",
    },
    {
      degree: "Alta Especialidad en Cirugía de Columna",
      institution: "Universidad La Salle",
    },
  ],
  sameAs: [],
};
