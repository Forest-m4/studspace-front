import { Avatar } from '@/shared/ui'
import type { User } from '@/entities/user'

export interface AppHeaderProps {
  user: User
  onProfileClick?: () => void
}

export function AppHeader({ user, onProfileClick }: AppHeaderProps) {
  const fullName = `${user.firstName} ${user.lastName}`

  return (
    <div className="bg-white rounded-2xl p-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onProfileClick}
          className="rounded-full cursor-pointer"
          aria-label="Открыть профиль"
        >
          <Avatar name={fullName} size="md" />
        </button>
        <span className="text-[24px] font-bold text-[#1f1a3d] leading-8">
          Привет, {user.firstName}!
        </span>
      </div>
    </div>
  )
}
