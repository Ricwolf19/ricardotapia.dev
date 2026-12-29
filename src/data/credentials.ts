import type { Credential } from "@/types";
import { same } from "@/lib/localize";

/**
 * Degrees, certificates and certifications shown on /certifications. Files
 * live in public/credentials/. Adding a credential is one entry here: give it
 * `status: "planned"` or `"in-progress"` first, then flip to `"earned"` and
 * attach `files` once it exists.
 */
export const credentials: Credential[] = [
  {
    id: "ai-coding",
    preview: "/credentials/previews/ai-coding.jpg",
    title: same("AI Coding Crash Course"),
    issuer: "AI Hero · Matt Pocock",
    docType: "certificate",
    status: "earned",
    issuedDate: "2026-12",
    featured: true,
    // The issuer's own copy of the certificate; AI Hero has no separate lookup page.
    verifyUrl:
      "https://res.cloudinary.com/total-typescript/image/upload/v1797980737/certificate/2f67aa9f-504b-42a7-95b3-4e96fc0f423a/ai-coding-crash-course.png",
    files: [
      {
        url: "/credentials/ai-coding-crash-course.jpeg",
        fileName: "ai-coding-crash-course.jpeg",
        mimeType: "image/jpeg",
      },
    ],
  },
  {
    id: "js-hard-parts",
    preview: "/credentials/previews/js-hard-parts.jpg",
    title: same("JavaScript: The Hard Parts, v3"),
    issuer: "Master.dev · Will Sentance",
    docType: "certificate",
    status: "earned",
    issuedDate: "2026-12",
    featured: true,
    // The QR on the document: the profile lists the course as 100% watched.
    verifyUrl: "https://master.dev/u/Ricwolf19/",
    files: [
      {
        url: "/credentials/javascript-hard-parts-v3.pdf",
        fileName: "javascript-hard-parts-v3.pdf",
        mimeType: "application/pdf",
      },
      {
        id: "ingenieria",
        preview: "/credentials/previews/ingenieria.jpg",
        title: {
          es: "Ingeniería en Desarrollo y Gestión de Software",
          en: "B.Eng. in Software Development and Management",
        },
        issuer: "Universidad Tecnológica de Chihuahua",
        docType: "degree",
        status: "earned",
        startDate: "2024",
        endDate: "2026",
        // The QR on the document.
        verifyUrl:
          "https://proyecta.utch.edu.mx/titulo/zP5kIWr%2FnJ%2Boi4m0X9DaforA1sNmkPD0IsF7B%2FTdbyE%3D",
        files: [
          {
            url: "/credentials/titulo-ingenieria.pdf",
            fileName: "titulo-ingenieria.pdf",
            mimeType: "application/pdf",
          },
        ],
      },
      {
        id: "tsu",
        preview: "/credentials/previews/tsu.jpg",
        title: {
          es: "TSU en Tecnologías de la Información, área Desarrollo de Software Multiplataforma",
          en: "Associate Degree (TSU) in IT, Multiplatform Software Development",
        },
        issuer: "Universidad Tecnológica de Chihuahua",
        docType: "degree",
        status: "earned",
        startDate: "2022",
        endDate: "2024",
        // The QR on the document.
        verifyUrl:
          "https://proyecta.utch.edu.mx/titulo/MU8OeAOBcDhnf%2F4mn8KRtIrA1sNmkPD0IsF7B%2FTdbyE%3D",
        files: [
          {
            url: "/credentials/titulo-tsu.pdf",
            fileName: "titulo-tsu.pdf",
            mimeType: "application/pdf",
          },
        ],
      },
      {
        id: "fullstack",
        preview: "/credentials/previews/fullstack.jpg",
        title: {
          es: "Diplomado en Programación Full Stack (126 h)",
          en: "Full-Stack Programming Diploma (126 h)",
        },
        issuer: "CENALTEC Chihuahua · Chihuahua IT Cluster",
        docType: "certificate",
        status: "earned",
        issuedDate: "2023-04",
        files: [
          {
            url: "/credentials/full-stack-foundations.jpeg",
            fileName: "full-stack-foundations.jpeg",
            mimeType: "image/jpeg",
          },
          {
            url: "/credentials/full-stack-agradecimiento.jpeg",
            fileName: "full-stack-agradecimiento.jpeg",
            mimeType: "image/jpeg",
          },
        ],
      },
    ],
  },
];

export const earnedCredentials = credentials.filter((c) => c.status === "earned");

/** In progress first (the news), then planned. */
export const upcomingCredentials = [
  ...credentials.filter((c) => c.status === "in-progress"),
  ...credentials.filter((c) => c.status === "planned"),
];

/** Home preview: upcoming first, then earned, capped at four. */
export const credentialHighlights = [...upcomingCredentials, ...earnedCredentials].slice(0, 4);

export const getCredentialById = (id: string): Credential | undefined =>
  credentials.find((c) => c.id === id);
