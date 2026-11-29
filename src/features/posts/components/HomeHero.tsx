import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/context/AuthContext/useAuth'

export function HomeHero() {
  const { user, isAuthenticated, isInitializing } = useAuth()

  // avoid flashing the guest banner while the session is being restored
  if (isInitializing) return <Skeleton className="h-24 w-full rounded-2xl" />

  if (isAuthenticated && user) {
    return (
      <section className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.username}</h1>
        <p className="text-muted-foreground">Here’s what’s new on Kisaru.</p>
      </section>
    )
  }

  return (
    <section className="rounded-2xl border bg-linear-to-br from-primary/10 via-background to-background p-8 md:p-12">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
        Stories worth reading, written by people who care.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        Kisaru is a community publishing platform. Read freely, join the conversation, or start writing.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/register" className={buttonVariants({ size: 'lg' })}>
          Get started
        </Link>
        <Link to="/login" className={buttonVariants({ size: 'lg', variant: 'outline' })}>
          Log in
        </Link>
      </div>
    </section>
  )
}