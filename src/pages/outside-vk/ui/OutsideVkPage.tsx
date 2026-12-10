import { env } from '@/shared/config'

export function OutsideVkPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-brand-bg px-4 py-8">
      <section className="w-full max-w-[420px] rounded-3xl bg-white p-6">
        <p className="text-[13px] font-semibold text-brand-primary">StudSpace</p>
        <h1 className="mt-2 text-[26px] font-bold leading-8">Вы открыли сайт в браузере</h1>
        <p className="mt-3 text-[15px] leading-6 text-brand-muted">
          Это мини-приложение ВКонтакте для бронирования студенческих залов. Здесь же смотрят расписание и мероприятия. В обычном браузере войти нельзя: приложение узнаёт вас только внутри ВКонтакте.
        </p>
        <a href={env.vkMiniAppUrl} className="primary-action mt-6 w-full cursor-pointer no-underline">Перейти</a>
        <p className="mt-3 text-center text-[13px] text-brand-muted">Кнопка откроет мини-приложение в ВК</p>
      </section>
    </main>
  )
}
