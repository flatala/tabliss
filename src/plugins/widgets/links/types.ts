import { API } from "../../types";

export type Link = {
  name?: string;
  icon?: string;
  url: string;
};

export type Layout = "horizontal" | "vertical";

export const defaultGlassTransparency = 40;

export type Data = {
  columns: number;
  layout?: Layout;
  glassTransparency?: number;
  links: Link[];
  visible: boolean;
  linkOpenStyle: boolean;
};

export type Props = API<Data>;

export const defaultData: Data = {
  columns: 1,
  layout: "horizontal",
  glassTransparency: defaultGlassTransparency,
  links: [{ url: "https://example.com" }],
  visible: true,
  linkOpenStyle: false,
};
