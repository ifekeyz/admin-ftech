import { useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader, useMediaQuery } from '@/hooks'
import {
  ReportList,
  GenerateReportForm,
  ReportResultDialog,
  getReportResult,
  type ReportName,
  type ReportResult,
} from '@/components/reports'

export default function ReportsPage() {
  usePageHeader('Reports & Analytics', 'Generate and export system reports')

  const [selected, setSelected] = useState<ReportName>('Transaction Report')
  const [result, setResult] = useState<ReportResult | null>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const isSideBySide = useMediaQuery('(min-width: 1024px)')

  const handleSelect = (report: ReportName) => {
    setSelected(report)
    if (!isSideBySide) {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <Helmet>
        <title>Reports · Dasamonie</title>
      </Helmet>

      <div className='grid grid-cols-1 gap-6 rounded-[16px] bg-card p-5 sm:p-6 lg:grid-cols-2'>
        <ReportList selected={selected} onSelect={handleSelect} />
        <div ref={formRef} className='scroll-mt-4'>
          <GenerateReportForm
            report={selected}
            onGenerate={() => setResult(getReportResult(selected))}
          />
        </div>
      </div>

      <ReportResultDialog
        result={result}
        onOpenChange={(open) => !open && setResult(null)}
        onExport={() => console.log('[report]', 'export', selected)}
      />
    </>
  )
}
