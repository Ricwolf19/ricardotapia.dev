import type es from "../../messages/es.json";
import type { ContactSubject, ProjectCategory } from "@/types";

/** Category filters for /projects; "all" means no filter. */
export type WorkFilter = "all" | ProjectCategory;

export const workFilters: {
  value: WorkFilter;
  messageKey: `filter${string}` & keyof typeof es.work;
}[] = [
  { value: "all", messageKey: "filterAll" },
  { value: "saas", messageKey: "filterSaas" },
  { value: "erp", messageKey: "filterErp" },
  { value: "ecommerce", messageKey: "filterEcommerce" },
  { value: "platform", messageKey: "filterPlatform" },
  { value: "marketing", messageKey: "filterMarketing" },
  { value: "oss", messageKey: "filterOss" },
  { value: "game", messageKey: "filterGame" },
];

/**
 * Contact form topics, in the order the select lists them. One list for the two
 * forms and the server action's validation; labels are `contact.form.subjects.<id>`.
 */
export const contactSubjects = [
  "project",
  "job",
  "consulting",
  "collaboration",
  "other",
] as const satisfies readonly ContactSubject[];
