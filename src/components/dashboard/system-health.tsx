import { Panel } from './panel'
import { HealthMetric } from './health-metric'
import { SYSTEM_HEALTH } from './dashboard.data'

export function SystemHealth() {
  return (
    <Panel
      title='System Health'
      subtitle='Current system performance and operational status.'
    >
      <div className='grid grid-cols-1 gap-4 xl:grid-cols-3'>
        {SYSTEM_HEALTH.map((metric) => (
          <HealthMetric
            key={metric.label}
            label={metric.label}
            value={metric.value}
          />
        ))}
      </div>
    </Panel>
  )
}
