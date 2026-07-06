import { useState } from 'react'
import EyeOnIcon from '@/assets/svgs/EyeOnIcon'
import EyeOffIcon from '@/assets/svgs/EyeOffIcon'

interface KycPhotoRevealProps {
  photoUrl: string | null
}

export function KycPhotoReveal({ photoUrl }: KycPhotoRevealProps) {
  const [revealed, setRevealed] = useState(false)

  if (!photoUrl) {
    return (
      <div className='flex items-center justify-between py-3.5'>
        <span className='text-sm text-muted-foreground'>
          Verification photo:
        </span>
        <span className='text-sm font-medium text-foreground'>
          Not available
        </span>
      </div>
    )
  }

  return (
    <div className='py-3.5'>
      <button
        type='button'
        onClick={() => setRevealed((v) => !v)}
        className='flex w-full items-center justify-between outline-none'
      >
        <span className='text-sm text-muted-foreground'>
          Verification photo:
        </span>
        <span className='inline-flex items-center gap-1.5 text-sm font-medium text-brand-600'>
          <span className='size-4'>
            {revealed ? <EyeOffIcon /> : <EyeOnIcon />}
          </span>
          {revealed ? 'Hide' : 'Reveal'}
        </span>
      </button>
      {revealed && (
        <img
          src={photoUrl}
          alt='User verification'
          className='mt-3 h-36 w-full rounded-[10px] object-cover'
        />
      )}
    </div>
  )
}
