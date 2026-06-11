import { cn } from '@/lib/utils'
import { SETTINGS_SECTIONS, type SettingsSection } from './settings.data'

interface SettingsNavProps {
  active: SettingsSection
  onChange: (section: SettingsSection) => void
}

export function SettingsNav({ active, onChange }: SettingsNavProps) {
  return (
    <nav className='flex flex-col gap-3 rounded-[16px] bg-card p-4 sm:p-6'>
      {SETTINGS_SECTIONS.map((section) => (
        <button
          key={section}
          type='button'
          aria-current={section === active ? 'page' : undefined}
          onClick={() => onChange(section)}
          className={cn(
            'rounded-[8px] px-5 py-3.5 text-left text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
            section === active
              ? 'bg-navy-700 text-white'
              : 'text-foreground hover:bg-muted',
          )}
        >
          {section}
        </button>
      ))}
    </nav>
  )
}
