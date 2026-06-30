import type { PortfolioKpi } from '@/types/savings'

interface KpiTileProps {
  label: string
  value: string | number
  sub?: string
}

function KpiTile({ label, value, sub }: KpiTileProps) {
  return (
    <div className='flex flex-col gap-1 rounded-[12px] bg-card p-5'>
      <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
        {label}
      </span>
      <span className='text-xl font-bold text-foreground'>{value}</span>
      {sub && <span className='text-xs text-muted-foreground'>{sub}</span>}
    </div>
  )
}

interface PortfolioKpiStripProps {
  kpi: PortfolioKpi
}

export function PortfolioKpiStrip({ kpi }: PortfolioKpiStripProps) {
  return (
    <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6'>
      <KpiTile label='Total AUM' value={kpi.totalAum} />
      <KpiTile
        label='Net Flow'
        value={kpi.netFlowToday}
        sub={`7d: ${kpi.netFlow7d}`}
      />
      <KpiTile
        label='Active Savers'
        value={kpi.activeSavers.toLocaleString()}
      />
      <KpiTile
        label='W/D Ratio'
        value={kpi.withdrawalDepositRatio}
        sub='target < 0.7'
      />
      <KpiTile label='Pending Requests' value={kpi.pendingWithdrawalRequests} />
      <KpiTile label='Maturity Exceptions' value={kpi.maturityExceptions} />
    </div>
  )
}
