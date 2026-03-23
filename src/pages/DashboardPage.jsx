import { Link } from 'react-router-dom'
import { demoStats, demoGenerations } from '../lib/demoData'

export default function DashboardPage() {
  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Tu actividad de thought leadership en LinkedIn</p></div><Link to="/generator" className="btn-primary text-sm">✍️ Nuevo Post</Link></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '✍️', label: 'Posts generados', value: demoStats.totalPosts },
          { icon: '📅', label: 'Esta semana', value: demoStats.postsThisWeek },
          { icon: '📋', label: 'Copiados', value: demoStats.copiedToClipboard, change: '83% ratio' },
          { icon: '📝', label: 'Long. media', value: `${demoStats.avgLength} palabras` },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5">
            <div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">{s.change}</span>}</div>
            <p className="text-2xl font-bold text-text-primary tracking-tight">{s.value}</p>
            <p className="text-xs text-text-secondary mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="glass p-6">
        <h2 className="text-sm font-semibold text-text-primary mb-4">📋 Últimos posts generados</h2>
        <div className="space-y-3">
          {demoGenerations.map((g) => (
            <div key={g.id} className="p-4 rounded-xl bg-surface-primary/50 border border-border-subtle">
              <div className="flex items-center justify-between mb-2">
                <span className="badge badge-active text-xs">{g.tone}</span>
                <span className="text-xs text-text-muted">{new Date(g.created_at).toLocaleDateString('es-ES')}</span>
              </div>
              <p className="text-xs text-text-muted mb-1">💡 {g.raw_input}</p>
              <p className="text-sm text-text-secondary whitespace-pre-line leading-relaxed line-clamp-3">{g.generated_post.slice(0, 150)}...</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
