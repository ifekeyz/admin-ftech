import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  AuditFilters,
  AuditTable,
  AuditDetailDrawer,
  AUDIT_LOGS,
  getAuditDetail,
  type AuditFilterValues,
  type AuditRow,
  type AuditDetail,
} from '@/components/audit-logs'

export default function AuditLogsPage() {
  usePageHeader('Audit Logs', 'Track all system activities and changes')

  const [filters, setFilters] = useState<Pick<AuditFilterValues, 'search' | 'action'>>({
    search: '',
    action: '',
  })
  const [selected, setSelected] = useState<AuditDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    const term = filters.search.trim().toLowerCase()
    return AUDIT_LOGS.filter((log) => {
      const matchesSearch = !term || log.user.toLowerCase().includes(term)
      const matchesAction = !filters.action || log.action === filters.action
      return matchesSearch && matchesAction
    })
  }, [filters])

  const handleView = (row: AuditRow) => {
    setSelected(getAuditDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Audit Logs · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        <AuditFilters
          onApply={(values) =>
            setFilters({ search: values.search, action: values.action })
          }
          onReset={() => setFilters({ search: '', action: '' })}
        />

        <div className='rounded-[16px] bg-card p-5 sm:p-6'>
          <AuditTable rows={rows} onView={handleView} />
        </div>
      </div>

      <AuditDetailDrawer
        audit={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
