import type { Config } from "tailwindcss";

const config: Config = {
  plugins: [
    require("@tailwindcss/typography"),
    require("tailwindcss-animate"),
  ],
};

export default config;