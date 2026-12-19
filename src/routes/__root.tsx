import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "robots", content: "noindex, nofollow" },
      ],
      links: [
        { rel: "icon", type: "image/svg+xml", href: "/geladinhos-icon.svg" },
      ],
    }),
    shellComponent: Shell,
    component: Root,
    notFoundComponent: () => (
      <main lang="pt-BR">
        <h1>Página não encontrada</h1>
        <Link to="/">Voltar ao início</Link>
      </main>
    ),
    errorComponent: () => (
      <main lang="pt-BR">
        <h1>Não foi possível carregar a página</h1>
        <a href="/">Voltar ao início</a>
      </main>
    ),
  },
);

function Shell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Root() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
