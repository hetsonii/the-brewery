/// <reference types="vite/client" />

declare interface ImportMetaEnv {
  readonly VITE_EMAILJS_PUBLIC_KEY: string;
  // add other env variables here if needed
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
}
/// <reference types="vite/client" />
