export type EmbedPreset = {
  id: string;
  label: string;
  url: string;
  width: number;
  height: number;
};

export const embedPresets: EmbedPreset[] = [
  {
    id: "spotify-lofi",
    label: "Spotify — Lofi Beats",
    url: "https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0ExPn?utm_source=generator&theme=0",
    width: 352,
    height: 152,
  },
  {
    id: "spotify-focus",
    label: "Spotify — Deep Focus",
    url: "https://open.spotify.com/embed/playlist/37i9dQZF1DWZeKCadgRdKQ?utm_source=generator&theme=0",
    width: 352,
    height: 152,
  },
  {
    id: "youtube-lofi",
    label: "YouTube — Lofi Girl Radio",
    url: "https://www.youtube.com/embed/jfKfPfyJRdk",
    width: 360,
    height: 202,
  },
  {
    id: "windy-radar",
    label: "Windy — Weather Radar",
    url: "https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&zoom=5&overlay=wind&product=ecmwf&level=surface&lat=52.23&lon=21.01",
    width: 420,
    height: 260,
  },
  {
    id: "pomofocus",
    label: "Pomofocus — Pomodoro Timer",
    url: "https://pomofocus.io/",
    width: 380,
    height: 300,
  },
];
