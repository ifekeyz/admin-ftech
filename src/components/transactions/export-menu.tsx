import { ChevronDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { EXPORT_FORMATS } from './transactions.data'

interface ExportMenuProps {
  onExport: (format: string) => void
}

export function ExportMenu({ onExport }: ExportMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className='inline-flex items-center gap-2 rounded-full bg-navy-700 px-6 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'>
        Export
        <ChevronDown className='size-4' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='min-w-[160px]'>
        {EXPORT_FORMATS.map((format) => (
          <DropdownMenuItem
            key={format}
            onClick={() => onExport(format)}
            className='cursor-pointer px-3 py-2.5 text-sm'
          >
            {format}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
