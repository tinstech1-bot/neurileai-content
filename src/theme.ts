import { loadFont as loadDisplay } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadBody } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";

const display = loadDisplay("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const body = loadBody("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["400", "500"], subsets: ["latin"] });

export const F = { display: display.fontFamily, body: body.fontFamily, mono: mono.fontFamily };

// Same palette as the website: pearl white, violet-black ink, violet→cyan brand light.
export const C = {
  night: "#07060d",
  night2: "#12101f",
  pearl: "#f5f5f8",
  paper: "#ffffff",
  ink: "#15131f",
  ink2: "#4a4760",
  ink3: "#6b6880",
  line: "#e4e3ec",
  iris: "#5b4bdb",
  cyan: "#0f9fc0",
  mint: "#1b8a5f",
  red: "#e5484d",
  chat: "#efeae2",
  me: "#e6f5ec",
  grad: "linear-gradient(120deg, #8b7bff 0%, #6aa8ff 50%, #42d4ff 100%)"
};
