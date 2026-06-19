import { Outlet } from 'react-router-dom'
import { SuccessModal } from '@/components/common'

export function RootLayout() {
  return (
    <>
      <Outlet />
      <SuccessModal />
    </>
  )
}
