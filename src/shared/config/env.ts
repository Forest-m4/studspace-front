export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  devLaunchParams: import.meta.env.VITE_DEV_LAUNCH_PARAMS ?? '',
  vkMiniAppUrl: import.meta.env.VITE_VK_MINI_APP_URL || 'https://vk.ru/app54926187',
  isDev: import.meta.env.DEV,
} as const
