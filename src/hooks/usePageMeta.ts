import { useEffect } from "react";

function setMetaContent(selector: string, attrName: "name" | "property", attrValue: string, content: string) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    setMetaContent('meta[property="og:title"]', "property", "og:title", title);
    if (description) {
      setMetaContent('meta[name="description"]', "name", "description", description);
      setMetaContent('meta[property="og:description"]', "property", "og:description", description);
    }
  }, [title, description]);
}
