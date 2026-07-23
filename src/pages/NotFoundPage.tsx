import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Logo } from '@/components/brand/logo'

export default function NotFoundPage() {
  return (
    <main className='flex min-h-svh flex-col bg-white px-6 py-6 sm:px-10 sm:py-8'>
      <Helmet>
        <title>Page not found · Dasamonie</title>
      </Helmet>

      <Logo />

      <div className='flex flex-1 flex-col items-center justify-center gap-3 text-center'>
        <p className='font-heading text-6xl font-bold leading-none text-brand-500 sm:text-7xl'>
          404
        </p>
        <h1 className='text-lg font-bold text-foreground sm:text-xl'>
          Page not found
        </h1>
        <p className='max-w-sm text-sm text-muted-foreground'>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to='/'
          className='mt-4 rounded-full bg-navy-700 px-6 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Back to Dashboard
        </Link>
      </div>
    </main>
  )
}
