interface AccountLockedBannerProps {
  onUnlock: () => void
}

export function AccountLockedBanner({ onUnlock }: AccountLockedBannerProps) {
  return (
    <div className='flex flex-col gap-4 sm:gap-6 rounded-[8px] border border-[#FF383C] bg-[#FF383C1A] p-4 sm:p-6'>
      <p className='text-sm sm:text-base text-foreground'>
        This account is currently locked due to failed login attempts.
      </p>
      <button
        type='button'
        onClick={onUnlock}
        className='w-full rounded-[8px] bg-navy-700 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
      >
        Unlock Account
      </button>
    </div>
  )
}
