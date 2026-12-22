import { NewSiteForm } from '@/components/dashboard/new-site-form'

export const metadata = { title: 'New site — Oja' }

export default function NewSitePage() {
  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-3xl font-bold tracking-tight">Launch a new site</h1>
        <p className="text-muted-foreground">You can change any of this later.</p>
      </header>
      <NewSiteForm />
    </>
  )
}
