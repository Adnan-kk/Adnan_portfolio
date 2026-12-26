import {
  type SimpleIcon,
  siAnthropic,
  siBootstrap,
  siBrevo,
  siCpanel,
  siCss,
  siElementor,
  siFigma,
  siFilezilla,
  siGit,
  siGodaddy,
  siGoogle,
  siGoogleanalytics,
  siGooglegemini,
  siHostinger,
  siGooglesearchconsole,
  siHtml5,
  siJavascript,
  siMeta,
  siMysql,
  siNextdotjs,
  siPhp,
  siReact,
  siShopify,
  siWoocommerce,
  siWordpress,
  siYoast,
} from "simple-icons";
import { Clapperboard, Droplet, Share2, type LucideIcon, MessageSquareText, Palette, Rocket, Server, SquareCode, SquareTerminal, Webhook } from "lucide-react";

// Brand marks come from Simple Icons (CC0). Tools without a free mark get a
// neutral outline icon rather than a look-alike logo.
const brands: Record<string, SimpleIcon> = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  Bootstrap: siBootstrap,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  WordPress: siWordpress,
  WooCommerce: siWoocommerce,
  Shopify: siShopify,
  Elementor: siElementor,
  PHP: siPhp,
  MySQL: siMysql,
  "Yoast SEO": siYoast,
  "Search Console": siGooglesearchconsole,
  Analytics: siGoogleanalytics,
  "Meta Ads": siMeta,
  Brevo: siBrevo,
  Git: siGit,
  Figma: siFigma,
  cPanel: siCpanel,
  FileZilla: siFilezilla,
  Hostinger: siHostinger,
  GoDaddy: siGodaddy,
  "Claude Code": siAnthropic,
  Gemini: siGooglegemini,
  "Google AI Studio": siGoogle,
};

const fallbacks: Record<string, LucideIcon> = {
  Liquid: Droplet,
  "REST APIs": Webhook,
  "VS Code": SquareCode,
  Canva: Palette,
  ChatGPT: MessageSquareText,
  Codex: SquareTerminal,
  Antigravity: Rocket,
  "Google Flow": Clapperboard,
  "Social Media": Share2,
  Bluehost: Server,
  "GoViral Host": Server,
};

// Brand colours too dark to read on the dark theme are drawn in white.
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 70 ? "#ffffff" : `#${hex}`;
}

export default function TechIcon({ name, size = 16, mono = false }: { name: string; size?: number; mono?: boolean }) {
  const brand = brands[name];
  if (brand) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0" fill={mono ? "currentColor" : readable(brand.hex)}>
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = fallbacks[name] ?? SquareCode;
  return <Icon size={size} aria-hidden="true" className="shrink-0" strokeWidth={1.8} />;
}
