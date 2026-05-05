import React, { useState } from 'react';

export default function SupplyMap() {
  const [hoveredNode, setHoveredNode] = useState(null);

  // Mock data for map nodes
  const nodes = [
    { id: 1, type: 'Plant', name: 'Main Assembly Alpha', status: 'green', risk: 'Low (12)', leadTime: 'N/A', x: '50%', y: '60%' },
    { id: 2, type: 'DC', name: 'NorthEast Distribution Hub', status: 'green', risk: 'Low (18)', leadTime: '2 Days', x: '70%', y: '40%' },
    { id: 3, type: 'Supplier', name: 'Global Steel Node B', status: 'amber', risk: 'Medium (45)', leadTime: '14 Days (Delayed)', x: '80%', y: '25%' },
    { id: 4, type: 'Supplier', name: 'Microchip Fab C', status: 'red', risk: 'High (89)', leadTime: 'Unknown', x: '25%', y: '30%' },
    { id: 5, type: 'DC', name: 'West Coast Transit Hub', status: 'green', risk: 'Low (22)', leadTime: '3 Days', x: '30%', y: '50%' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'green': return 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]';
      case 'amber': return 'bg-yellow-500 animate-pulse shadow-[0_0_15px_rgba(234,179,8,0.5)]';
      case 'red': return 'bg-red-500 animate-ping shadow-[0_0_15px_rgba(239,68,68,0.5)]';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="animate-fade-in flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-6 text-slate-100 tracking-tight">Global Supply Network</h2>
      
      {/* Map Container */}
      <div className="relative flex-1 bg-slate-900 border border-slate-700/50 rounded-xl overflow-hidden min-h-[600px] flex items-center justify-center">
        
        {/* Real SVG World Map Background */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{ 
            backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")',
            backgroundSize: '90%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            // This filter turns the black Wikipedia map into a nice glowing cyan for dark mode
            filter: 'invert(1) sepia(1) saturate(5) hue-rotate(175deg)' 
          }}
        />

        {/* Connecting Lines */}
        <svg className="absolute w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 25% 30% Q 40% 45% 50% 60% T 70% 40% T 80% 25%" fill="transparent" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
          <path d="M 30% 50% Q 40% 55% 50% 60%" fill="transparent" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
        </svg>

        {/* Nodes */}
        {nodes.map((node) => (
          <div 
            key={node.id}
            className="absolute z-10 cursor-pointer group"
            style={{ left: node.x, top: node.y, transform: 'translate(-50%, -50%)' }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            {/* Node Dot */}
            <div className={`w-5 h-5 rounded-full border-2 border-slate-900 ${getStatusColor(node.status)}`} />
            <div className="mt-1 text-center font-mono text-[10px] text-slate-400 bg-slate-900/80 px-1 rounded">{node.type}</div>

            {/* Tooltip */}
            {hoveredNode === node.id && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 w-48 bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-xl z-50">
                <div className="font-bold text-slate-100 text-sm mb-1">{node.name}</div>
                <div className="text-xs text-slate-400 mb-2">{node.type} Node</div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Risk Score:</span>
                  <span className={node.status === 'red' ? 'text-red-400 font-bold' : node.status === 'amber' ? 'text-yellow-400 font-bold' : 'text-green-400 font-bold'}>{node.risk}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Lead Time:</span>
                  <span className="text-slate-300">{node.leadTime}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}