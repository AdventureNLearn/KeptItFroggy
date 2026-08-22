import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { useLayoutEffect } from "react";
import { AuthProvider } from "@/lib/auth/provider";
import { FrogDock } from "@/components/frog-dock";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { PinBar } from "@/components/masthead";
import { applyTheme, useTheme } from "@/kept/theme";
import appCss from "../styles.css?url";

const APP_NAME = "Kept";

const THEME_BOOT = `(function(){try{var t=JSON.parse(localStorage.getItem("kept-theme")||"{}").state;if(t&&t.theme==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){}})();`;

function RootShell() {
  const theme = useTheme((s) => s.theme);
  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);
  return (
    <html lang="en" className={theme === "dark" ? "dark" : undefined} suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased">
        <PreviewHostBridge />
        <AuthProvider>
          <PinBar />
          <Outlet />
          <FrogDock />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#f3eee4" },
      { name: "description", content: "Every legislature. Their words, their record. Did they keep their word?" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap",
      },
    ],
  }),
  component: RootShell,
});
