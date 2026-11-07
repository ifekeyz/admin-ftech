import type { ComponentType } from 'react'
import DashboardIcon from '@/assets/svgs/DashboardIcon'
import UsersIcon from '@/assets/svgs/UsersIcon'
import KycIcon from '@/assets/svgs/KycIcon'
import CardsIcon from '@/assets/svgs/CardsIcon'
import TransactionsIcon from '@/assets/svgs/TransactionsIcon'
// import LoansIcon from '@/assets/svgs/LoansIcon'
import ComplianceIcon from '@/assets/svgs/ComplianceIcon'
import ReportsIcon from '@/assets/svgs/ReportsIcon'
import AuditLogsIcon from '@/assets/svgs/AuditLogsIcon'
import SettingsIcon from '@/assets/svgs/SettingsIcon'
import AdminUserIcon from '@/assets/svgs/AdminUserIcon'
import SavingsIcon from '@/assets/svgs/SavingsIcon'
import NotificationsIcon from '@/assets/svgs/NotificationsIcon'

export interface SubNavLink {
  label: string
  to: string
  end?: boolean
}

export interface NavItem {
  label: string
  to: string
  Icon: ComponentType
  end?: boolean
  subLinks?: SubNavLink[]
}

export const NAV_SECTIONS: NavItem[][] = [
  [
    { label: 'Dashboard', to: '/', Icon: DashboardIcon, end: true },
    {
      label: 'Users',
      to: '/users',
      Icon: UsersIcon,
      subLinks: [
        { label: 'Individual Accounts', to: '/users', end: true },
        { label: 'Business Accounts', to: '/users/business' },
      ],
    },
    { label: 'KYC', to: '/kyc', Icon: KycIcon },
    { label: 'Cards', to: '/cards', Icon: CardsIcon },
    {
      label: 'SoftPOS',
      to: '/softpos',
      Icon: CardsIcon,
      subLinks: [
        { label: 'Overview', to: '/softpos', end: true },
        { label: 'Merchants', to: '/softpos/merchants' },
      ],
    },
    {
      label: 'Transactions',
      to: '/transactions',
      Icon: TransactionsIcon,
      subLinks: [
        { label: 'All Transactions', to: '/transactions', end: true },
        { label: 'Failed & Pending', to: '/transactions/failed-pending' },
        { label: 'Held Funds', to: '/transactions/held-funds' },
        { label: 'Value-Added Services', to: '/transactions/vas' },
      ],
    },
    // { label: 'Loans', to: '/loans', Icon: LoansIcon },
    {
      label: 'Savings',
      to: '/savings',
      Icon: SavingsIcon,
      subLinks: [
        { label: 'Portfolio Overview', to: '/savings', end: true },
        { label: 'Upcoming Withdrawals', to: '/savings/upcoming-withdrawals' },
        { label: 'Withdrawal Requests', to: '/savings/withdrawal-requests' },
      ],
    },
  ],
  [
    { label: 'Compliance', to: '/compliance', Icon: ComplianceIcon },
    { label: 'Reports', to: '/reports', Icon: ReportsIcon },
    {
      label: 'Notifications',
      to: '/notifications',
      Icon: NotificationsIcon,
      subLinks: [
        { label: 'In-app Notifications', to: '/notifications', end: true },
        { label: 'Email Campaigns', to: '/notifications/email-campaigns' },
      ],
    },
    {
      label: 'Field Agents',
      to: '/field-agents',
      Icon: ReportsIcon,
      subLinks: [
        { label: 'Agent Directory', to: '/field-agents', end: true },
        { label: 'Performance Reports', to: '/field-agents/reports' },
        {
          label: 'Register State Manager',
          to: '/field-agents/register-state-manager',
        },
      ],
    },
    {
      label: 'Registrations',
      to: '/registrations',
      Icon: AuditLogsIcon,
      subLinks: [
        { label: 'CAC', to: '/registrations', end: true },
        { label: 'Business', to: '/registrations/business' },
        { label: 'Company', to: '/registrations/company' },
      ],
    },
  ],
  [
    { label: 'Admin User', to: '/admin-users', Icon: AdminUserIcon },
    { label: 'Audit Logs', to: '/audit-logs', Icon: AuditLogsIcon },
    {
      label: 'Settings',
      to: '/settings',
      Icon: SettingsIcon,
      subLinks: [
        { label: 'Fee Configuration', to: '/settings', end: true },
        { label: 'Feature Flags', to: '/settings/feature-flags' },
        { label: 'System Configuration', to: '/settings/system-configuration' },
        { label: 'Email Settings', to: '/settings/email' },
        { label: 'Provider Balances', to: '/settings/provider-balances' },
        { label: 'Test Users', to: '/settings/test-users' },
      ],
    },
  ],
]

export const NAV_ITEMS: NavItem[] = NAV_SECTIONS.flat()
