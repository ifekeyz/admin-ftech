import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import {
  EmptyState,
  ResponsiveTable,
  type ResponsiveColumn,
} from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type {
  BusinessTransactionRow,
  BusinessTxnStatus,
  BusinessTxnType,
} from '@/types/business'
import {
  BUSINESS_TXN_STATUS_LABELS,
  BUSINESS_TXN_STATUS_STYLES,
  BUSINESS_TXN_TYPE_LABELS,
} from './business-labels.data'

const COLUMNS: ResponsiveColumn<BusinessTransactionRow>[] = [
  { key: 'id', header: 'Txn ID', primary: true, render: (r) => r.id },
  {
    key: 'dateTime',
    header: 'Date / time',
    collapsible: true,
    render: (r) => r.dateTime,
  },
  {
    key: 'type',
    header: 'Type',
    render: (r) => BUSINESS_TXN_TYPE_LABELS[r.type],
  },
  {
    key: 'channel',
    header: 'Channel',
    collapsible: true,
    render: (r) => r.channel,
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (r) => `${r.amount} ${r.currency}`,
  },
  {
    key: 'counterparty',
    header: 'Counterparty',
    collapsible: true,
    render: (r) => r.counterparty,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => (
      <span
        className={cn('font-semibold', BUSINESS_TXN_STATUS_STYLES[r.status])}
      >
        {BUSINESS_TXN_STATUS_LABELS[r.status]}
      </span>
    ),
  },
]

const triggerClass =
  'h-11! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-3 text-sm'

interface BusinessTransactionsTabProps {
  transactions: BusinessTransactionRow[]
}

export function BusinessTransactionsTab({
  transactions,
}: BusinessTransactionsTabProps) {
  const [type, setType] = useState<BusinessTxnType | 'all'>('all')
  const [status, setStatus] = useState<BusinessTxnStatus | 'all'>('all')

  const rows = useMemo(
    () =>
      transactions.filter((t) => {
        if (type !== 'all' && t.type !== type) return false
        if (status !== 'all' && t.status !== status) return false
        return true
      }),
    [transactions, type, status],
  )

  return (
    <div className='flex flex-col gap-4'>
      <div className='grid grid-cols-2 gap-3 sm:max-w-md'>
        <Select
          value={type}
          onValueChange={(v) =>
            setType((v ?? 'all') as BusinessTxnType | 'all')
          }
        >
          <SelectTrigger aria-label='Filter by type' className={triggerClass}>
            <SelectValue placeholder='All Types'>
              {(value: string | null) =>
                value && value !== 'all'
                  ? BUSINESS_TXN_TYPE_LABELS[value as BusinessTxnType]
                  : 'All Types'
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={'all'}>All Types</SelectItem>
            {(Object.keys(BUSINESS_TXN_TYPE_LABELS) as BusinessTxnType[]).map(
              (t) => (
                <SelectItem key={t} value={t}>
                  {BUSINESS_TXN_TYPE_LABELS[t]}
                </SelectItem>
              ),
            )}
          </SelectContent>
        </Select>

        <Select
          value={status}
          onValueChange={(v) =>
            setStatus((v ?? 'all') as BusinessTxnStatus | 'all')
          }
        >
          <SelectTrigger aria-label='Filter by status' className={triggerClass}>
            <SelectValue placeholder='All Statuses'>
              {(value: string | null) =>
                value && value !== 'all'
                  ? BUSINESS_TXN_STATUS_LABELS[value as BusinessTxnStatus]
                  : 'All Statuses'
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={'all'}>All Statuses</SelectItem>
            {(
              Object.keys(BUSINESS_TXN_STATUS_LABELS) as BusinessTxnStatus[]
            ).map((s) => (
              <SelectItem key={s} value={s}>
                {BUSINESS_TXN_STATUS_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title='No transactions found.'
          description='No transactions match your filters.'
        />
      ) : (
        <ResponsiveTable
          columns={COLUMNS}
          rows={rows}
          getRowKey={(r) => r.id}
          minWidth={820}
        />
      )}
    </div>
  )
}
