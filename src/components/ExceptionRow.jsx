import StatusBadge from './StatusBadge'

export default function ExceptionRow({ exception }) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between p-4 border-b border-slate-700/50 hover:bg-slate-800/40 transition-colors gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1.5">
          <span className="font-mono text-xs text-cyan-500 bg-cyan-500/10 px-1.5 py-0.5 rounded">{exception.id}</span>
          <span className="text-xs text-slate-400 font-medium">{exception.timestamp}</span>
          <StatusBadge status={exception.severity} />
        </div>
        <div className="font-semibold text-slate-200 text-base">{exception.issue}</div>
        <div className="text-sm text-slate-400 mt-1 flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {exception.location}
        </div>
      </div>
      
      {/* Updated Quick-Action Buttons */}
      <div className="flex gap-2">
        <button className="px-3 py-1.5 text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/20 rounded hover:bg-green-500/20 transition-colors">Approve</button>
        <button className="px-3 py-1.5 text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20 rounded hover:bg-red-500/20 transition-colors">Escalate</button>
        <button className="px-3 py-1.5 text-xs font-semibold bg-slate-500/10 text-slate-300 border border-slate-500/20 rounded hover:bg-slate-500/20 transition-colors">Dismiss</button>
      </div>
    </div>
  )
}