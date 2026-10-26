import type { Metadata } from "next";
// @ts-ignore Next.js loads this stylesheet at runtime.
import "./globals.css";
export const metadata: Metadata = {
  title: "TAAC | Transport Operations",
  description: "Multi-school transport management platform",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('taac-theme')||'light';var d=t==='system'?((window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'):t;document.documentElement.dataset.theme=d;}catch(e){document.documentElement.dataset.theme='light';}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
