import { sections, type SiteSection } from "./sections";

const inGroup = <G extends SiteSection["group"]>(group: G) =>
  sections.filter((s): s is Extract<SiteSection, { group: G }> => s.group === group);

/** Site navigation, grouped the way the sidebar and the mobile overlay draw it. */
export const siteNav = { primary: inGroup("primary"), secondary: inGroup("secondary") };
