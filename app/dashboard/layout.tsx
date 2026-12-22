import { DashboardNav } from '@/components/dashboard/dashboard-nav'
import { requireUser } from '@/lib/session'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser()

  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <DashboardNav userName={user.name} userEmail={user.email} />
      <main className="flex-1 px-4 py-8 md:px-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">{children}</div>
      </main>
    </div>
  )
}
