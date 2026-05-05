import KPICard from '../components/KPICard'
import ExceptionRow from '../components/ExceptionRow'
import AgentCard from '../components/AgentCard'
// Note: You will need to create these data files later, or comment them out if they cause an error right now!
// import { kpiData } from '../data/kpis'
// import { exceptions } from '../data/exceptions'
// import { agents } from '../data/agents'

export default function Dashboard() {
  // Temporary mock data so your screen doesn't crash while we test styling
  // Inside your Dashboard component, replace the temp arrays with these:
  const tempKPIs = [
    { label: 'OEE %', value: '87.4%', status: 'good' },
    { label: 'OTIF %', value: '94.2%', status: 'warning' },
    { label: 'Open Exceptions', value: '3', status: 'critical' },
    { label: 'Active Agents', value: '6', status: 'active' }
  ]

  const tempExceptions = [
    { id: 'EX-101', timestamp: '10:42 AM', severity: 'critical', issue: 'Motor Temp High - Potential Failure', location: 'Plant Alpha - Line 4' },
    { id: 'EX-102', timestamp: '11:15 AM', severity: 'warning', issue: 'Raw Material Delay (Steel)', location: 'Supplier Node B' },
    { id: 'EX-103', timestamp: '12:05 PM', severity: 'active', issue: 'Weather Reroute Initiated', location: 'Logistics Route 7' }
  ]

  const tempAgents = [
    { id: '1', role: 'Predictive Maintenance', status: 'active', task: 'Analyzing vibration data' },
    { id: '2', role: 'Logistics Router', status: 'processing', task: 'Calculating weather reroutes' },
    { id: '3', role: 'Inventory Manager', status: 'good', task: 'Stock levels optimal' },
    { id: '4', role: 'Demand Forecaster', status: 'active', task: 'Ingesting Q3 sales data' },
    { id: '5', role: 'Supplier Liaison', status: 'warning', task: 'Pinging Node B for ETA' },
    { id: '6', role: 'Quality Control', status: 'neutral', task: 'Awaiting batch scan' }
  ]
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {tempKPIs.map((kpi, i) => (
          <KPICard key={i} label={kpi.label} value={kpi.value} status={kpi.status} />
        ))}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-slate-800/20 border border-slate-700/50 rounded-xl overflow-hidden shadow-xl shadow-black/20">
          <div className="p-4 border-b border-slate-700/50 bg-slate-800/40 flex justify-between items-center">
            <h2 className="font-semibold text-lg text-slate-100">Live Exception Feed</h2>
          </div>
          <div className="flex flex-col">
            {tempExceptions.map(exc => (
              <ExceptionRow key={exc.id} exception={exc} />
            ))}
          </div>
        </div>
        <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-4 shadow-xl shadow-black/20">
          <h2 className="font-semibold text-lg text-slate-100 mb-4">Agent Swarm Status</h2>
          <div className="flex flex-col gap-3">
            {tempAgents.map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}