import { Outlet } from 'react-router-dom'

function AuthLayout() {
  return (
    <main className="dark min-h-screen flex items-center justify-center bg-vault-bg p-vault-md">
      <div className="w-full max-w-vault-auth">
        <Outlet />
      </div>
    </main>
  )
}

export default AuthLayout
