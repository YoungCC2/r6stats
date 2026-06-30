import type { Config } from "tailwindcss";
import { getIconCollections, iconsPlugin } from "@egoist/tailwindcss-icons";

export default <Config>{
  content: ["src/**/*.{wxml,js,ts}"],
  theme: {
    extend: {
      colors: {
        primary: "#1ba784",
        "primary-dark": "#207f4c",
        "primary-light": "#55bb8a",
        accent: "#bacf65",
      },
    },
  },
  plugins: [
    iconsPlugin({
      collections: getIconCollections(["mdi"]),
    }),
  ],
  corePlugins: {
    preflight: false,
    container: false,
  },
};
