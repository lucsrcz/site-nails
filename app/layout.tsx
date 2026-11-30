import type { Metadata } from "next";
import { fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nayara Oliveira Estúdio — Fibra de Vidro, Molde F1 & Gel",
  description:
    "Nayara Oliveira Estúdio (@nayara_designernail): especialista em fibra de vidro, método molde F1, esmaltação em gel, blindagem e curso Florescendo no Molde F1.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-white text-ink antialiased">
        {/* Flags Chromium browsers (the only ones that render SVG filters in backdrop-filter) before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var u=navigator.userAgent;if(/Chrome\\//.test(u)&&!/CriOS|FxiOS|Firefox/.test(u)&&window.CSS&&CSS.supports("backdrop-filter","url(#liquid-glass-distortion) blur(1px)")){document.documentElement.setAttribute("data-liquid","1")}}catch(e){}})();',
          }}
        />
        {/* Liquid Glass refraction filter: distorts whatever is behind glass buttons like water drops */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
          style={{ position: "absolute", pointerEvents: "none" }}
        >
          <defs>
            <filter
              id="liquid-glass-distortion"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.02"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feGaussianBlur in="noise" stdDeviation="2" result="softNoise" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="softNoise"
                scale="42"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
