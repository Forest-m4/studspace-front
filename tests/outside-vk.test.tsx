import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { OutsideVkPage } from '@/pages/outside-vk'
import { env } from '@/shared/config'
import { shouldRunApplication } from '@/shared/lib/vk-host'

afterEach(cleanup)

it('explains the browser visit and links into the VK mini app', () => {
  render(<OutsideVkPage />)
  expect(screen.getByRole('heading', { name: 'Вы открыли сайт в браузере' }).textContent).toContain('браузере')
  expect(screen.getByText(/мини-приложение ВКонтакте/)).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Перейти' }).getAttribute('href')).toBe('https://vk.ru/app54926187')
  expect(env.vkMiniAppUrl).toBe('https://vk.ru/app54926187')
})

it('runs the app inside VK and during local development with signed params', () => {
  expect(shouldRunApplication({ vk: true, devLaunchParams: false })).toBe(true)
  expect(shouldRunApplication({ vk: false, devLaunchParams: true })).toBe(true)
  expect(shouldRunApplication({ vk: false, devLaunchParams: false })).toBe(false)
})
