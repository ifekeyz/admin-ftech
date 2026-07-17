import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface TruncateTooltipProps {
  value: string
}

export function TruncateTooltip({ value }: TruncateTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger className='block max-w-full truncate text-left'>
        {value}
      </TooltipTrigger>
      <TooltipContent>{value}</TooltipContent>
    </Tooltip>
  )
}
