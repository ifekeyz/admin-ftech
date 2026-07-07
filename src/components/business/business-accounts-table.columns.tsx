import { type ResponsiveColumn } from '@/components/common'
import { KycBadge, tierLabel } from '@/components/users'
import type { BusinessAccountRow } from '@/types/business'
import { REG_TYPE_LABELS } from './business-labels.data'
import { BusinessStatusBadge } from './business-status-badge'
import { BusinessRiskText } from './business-risk-text'
import { BusinessNameLink } from './business-name-link'

export const BUSINESS_ACCOUNTS_COLUMNS: ResponsiveColumn<BusinessAccountRow>[] =
  [
    {
      key: 'businessName',
      header: 'Business name',
      primary: true,
      render: (r) => <BusinessNameLink row={r} />,
    },
    {
      key: 'accountNumber',
      header: 'Account number',
      render: (r) => r.accountNumber,
    },
    {
      key: 'regType',
      header: 'Reg type',
      collapsible: true,
      render: (r) => REG_TYPE_LABELS[r.regType],
    },
    {
      key: 'kycStage',
      header: 'KYC status',
      collapsible: true,
      render: (r) => <KycBadge tier={tierLabel(r.kycStage)} />,
    },
    {
      key: 'walletsHeld',
      header: 'Wallets held',
      collapsible: true,
      render: (r) => r.walletsHeld.join(', '),
    },
    {
      key: 'risk',
      header: 'Risk',
      render: (r) => <BusinessRiskText level={r.risk} />,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <BusinessStatusBadge status={r.status} />,
    },
  ]
