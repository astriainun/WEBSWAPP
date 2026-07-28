/// <reference types="vite/client" />
/// <reference types="@react-three/fiber" />

declare module "*.webp" {
  const value: string;
  export default value;
}

declare module "*.png" {
  const value: string;
  export default value;
}

declare module "*.jpg" {
  const value: string;
  export default value;
}

declare module "*.jpeg" {
  const value: string;
  export default value;
}

declare module "react-dom/client" {
  import { ReactNode } from "react";
  export function createRoot(
    container: Element | DocumentFragment | null,
    options?: any,
  ): {
    render(children: ReactNode): void;
    unmount(): void;
  };
}
