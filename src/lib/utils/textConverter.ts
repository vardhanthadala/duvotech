import { marked } from "marked";

export const markdownify = (content: string, div?: boolean): string => {
  if (!content) return "";
  return (div ? marked.parse(content) : marked.parseInline(content)) as string;
};

export const slugify = (content: string): string => {
  return content
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const humanize = (content: string): string => {
  return content
    .replace(/^[\s_]+|[\s_]+$/g, "")
    .replace(/[_\s]+/g, " ")
    .replace(/^[a-z]/, (m) => m.toUpperCase());
};

export const plainify = (content: string): string => {
  return content.replace(/(<([^>]+)>)/gi, "");
};
