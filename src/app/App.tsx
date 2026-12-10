import { RouterProvider } from 'react-router-dom'
import { SessionProvider } from '@/entities/user/model/session'
import { OutsideVkPage } from '@/pages/outside-vk'
import { isApplicationHost } from '@/shared/lib/vk-host'
import { router } from './routes/router'
import './styles/index.css'
export function App() {
  if (!isApplicationHost()) return <OutsideVkPage />
  return <SessionProvider><RouterProvider router={router} /></SessionProvider>
}
