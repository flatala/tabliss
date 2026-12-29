import { API } from "../../types";

export type Data = {
  url: string;
  width: number;
  height: number;
  borderRadius: number;
  opacity: number;
};

export type Props = API<Data>;

export const defaultData: Data = {
  url: "https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0ExPn?utm_source=generator&theme=0",
  width: 352,
  height: 152,
  borderRadius: 16,
  opacity: 95,
};
