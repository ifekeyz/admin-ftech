import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  SettingsNav,
  FeeConfiguration,
  FeatureFlags,
  SystemConfiguration,
  type SettingsSection,
} from '@/components/settings'

export default function SettingsPage() {
  usePageHeader('Settings', 'Manage system configuration and operational controls')

  const [section, setSection] = useState<SettingsSection>('Fee Configuration')

  return (
    <>
      <Helmet>
        <title>Settings · Dasamonie</title>
      </Helmet>

      <div className='grid grid-cols-1 gap-5 lg:grid-cols-[300px_1fr]'>
        <SettingsNav active={section} onChange={setSection} />

        <div className='rounded-[16px] bg-card p-5 sm:p-8'>
          {section === 'Fee Configuration' && <FeeConfiguration />}
          {section === 'Feature Flags' && <FeatureFlags />}
          {section === 'System Configuration' && <SystemConfiguration />}
        </div>
      </div>
    </>
  )
}
