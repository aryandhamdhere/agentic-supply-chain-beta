import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';

export default function ExceptionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data for the specific exception
  const exceptionData = {
    id: id || 'EX-101',
    title: 'Raw Material Delay (Steel)',
    status: 'critical',
    node: 'Global Steel Node B',
    detectedAt: 'Today, 11:15 AM',
    agent: 'Predictive Logistics AI',
    description: 'A major weather event in the transit corridor has halted shipments from Global Steel Node B. Current inventory at Plant Alpha will be depleted in 48 hours.',
    impact: 'Estimated $1.2M revenue at risk if Line 4 halts production.',
    aiRecommendation: 'Reroute emergency shipment of 500 tons from secondary supplier (Node C) via air freight. Cost premium: $45,000.',
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors"
      >
        <span>&larr;</span> Back to Dashboard
      </button>

      {/* Header section */}
      <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-xl mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-sm text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded">{exceptionData.id}</span>
              <StatusBadge status={exceptionData.status} />
            </div>
            <h1 className="text-3xl font-bold text-slate-100 tracking-tight">{exceptionData.title}</h1>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6 pt-6 border-t border-slate-700/50">
          <div>
            <p className="text-xs text-slate-500 uppercase mb-1">Affected Node</p>
            <p className="font-medium text-slate-300">{exceptionData.node}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase mb-1">Detected Time</p>
            <p className="font-medium text-slate-300">{exceptionData.detectedAt}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase mb-1">Detecting Agent</p>
            <p className="font-medium text-cyan-400">{exceptionData.agent}</p>
          </div>
        </div>
      </div>

      {/* Analysis & AI Recommendation */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/20 border border-slate-700/30 p-6 rounded-xl">
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-4">Situation Analysis</h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">{exceptionData.description}</p>
          <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-start gap-3">
            <span className="text-red-400 font-bold mt-0.5">!</span>
            <p className="text-sm text-red-200">{exceptionData.impact}</p>
          </div>
        </div>

        <div className="bg-cyan-900/20 border border-cyan-800/50 p-6 rounded-xl">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            Agent Recommendation
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">{exceptionData.aiRecommendation}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 border-t border-slate-700/50 pt-6">
        <button className="px-6 py-2.5 font-semibold bg-slate-700 text-slate-200 rounded-lg hover:bg-slate-600 transition-colors">
          Reject
        </button>
        <button className="px-6 py-2.5 font-semibold bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all">
          Approve Resolution
        </button>
      </div>
    </div>
  );
}