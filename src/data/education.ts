import type { Education } from "@/types";

/**
 * Formal education, ordered from most recent to oldest for direct rendering
 * in EducationTimeline.
 */
export const education: Education[] = [
  {
    id: "edu-utch-ing",
    school: "Universidad Tecnológica de Chihuahua",
    degree: {
      es: "Ingeniería en Desarrollo y Gestión de Software",
      en: "B.Eng. in Software Development and Management",
    },
    startDate: "2024",
    endDate: "2026",
    isCurrent: false,
  },
  {
    id: "edu-utch-tsu",
    school: "Universidad Tecnológica de Chihuahua",
    degree: {
      es: "TSU en Tecnologías de la Información, área Desarrollo de Software Multiplataforma",
      en: "Associate Degree (TSU) in IT, Multiplatform Software Development",
    },
    startDate: "2022",
    endDate: "2024",
    isCurrent: false,
  },
];
