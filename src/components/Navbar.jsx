import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Command Center', path: '/' },
    { name: 'Supply Network', path: '/map' },
    { name: 'Architecture', path: '/architecture' },
  ];

  return (
    <nav className="bg-slate-800/50 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50 p-4">
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse" />
          <h1 className="text-xl font-bold text-cyan-400">AGENTIC-BETA1</h1>
        </div>
        
        <div className="flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium ${
                location.pathname === link.path ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}