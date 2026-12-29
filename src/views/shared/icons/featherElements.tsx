import icons from "feather-icons/dist/icons.json";
import React from "react";

const TAG_RE = /<([a-z]+)\s+([^>]*?)\/?\s*>/g;
const ATTR_RE = /([a-zA-Z0-9:-]+)="([^"]*)"/g;

const ALLOWED_TAGS = new Set([
  "path",
  "circle",
  "line",
  "polyline",
  "polygon",
  "rect",
  "ellipse",
]);

const ATTR_MAP: Record<string, string> = {
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
};

const cache = new Map<string, React.ReactNode[]>();

export function renderFeatherElements(name: string): React.ReactNode[] | null {
  const cached = cache.get(name);
  if (cached) return cached;

  const markup = icons[name];
  if (!markup) return null;

  const nodes: React.ReactNode[] = [];
  let match: RegExpExecArray | null;
  let index = 0;

  TAG_RE.lastIndex = 0;
  while ((match = TAG_RE.exec(markup)) !== null) {
    const [, tag, rawAttrs] = match;
    if (!ALLOWED_TAGS.has(tag)) continue;

    const props: Record<string, string | number> = { key: index++ };
    let attrMatch: RegExpExecArray | null;
    ATTR_RE.lastIndex = 0;
    while ((attrMatch = ATTR_RE.exec(rawAttrs)) !== null) {
      const [, attrName, attrVal] = attrMatch;
      props[ATTR_MAP[attrName] ?? attrName] = attrVal;
    }

    nodes.push(React.createElement(tag, props));
  }

  cache.set(name, nodes);
  return nodes;
}
