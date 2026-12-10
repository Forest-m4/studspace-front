interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_API_PROXY_TARGET: string
  readonly VITE_DEV_LAUNCH_PARAMS?: string
  readonly VITE_VK_MINI_APP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
