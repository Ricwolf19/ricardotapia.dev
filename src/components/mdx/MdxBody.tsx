import { serialize } from "next-mdx-remote/serialize";
import rehypePrettyCode from "rehype-pretty-code";
import { MdxContent } from "./MdxContent";

/** Compiles an MDX source on the server and renders it. @see AGENTS.md#mdx-case-studies */
export const MdxBody = async ({ source }: { source: string }) => (
  <MdxContent
    source={await serialize(source, {
      mdxOptions: { rehypePlugins: [[rehypePrettyCode, { theme: "github-dark-dimmed" }]] },
    })}
  />
);
