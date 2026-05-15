import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

let router: ReturnType<typeof createTanStackRouter> | null = null;

export function createRouter() {
  const newRouter = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
  });

  return newRouter;
}

export const getRouter = () => {
  if (typeof window === "undefined") {
    return createRouter();
  }

  if (!router) {
    router = createRouter();
  }

  return router;
};

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
