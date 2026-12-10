import bridge from '@vkontakte/vk-bridge'
import { getLaunchParams } from '@/shared/api'
import { env } from '@/shared/config'

export function shouldRunApplication({ vk, devLaunchParams }: { vk: boolean; devLaunchParams: boolean }) {
  return vk || devLaunchParams
}

export function isApplicationHost() {
  return shouldRunApplication({
    vk: bridge.isEmbedded() || bridge.isWebView(),
    devLaunchParams: env.isDev && getLaunchParams() !== '',
  })
}
