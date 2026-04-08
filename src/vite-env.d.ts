/// <reference types="vite/client" />

// Ensure TS knows about Vite's `import.meta.env` in this repo's lint/typecheck setup.
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

