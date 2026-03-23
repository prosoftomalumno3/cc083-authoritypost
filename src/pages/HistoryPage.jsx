import { demoGenerations } from '../lib/demoData'
export default function HistoryPage() {
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Historial</h1><p className="text-sm text-text-secondary mt-1">Todos tus posts generados</p></div>
      <div className="space-y-4">
        {demoGenerations.map((g) => (
          <div key={g.id} className="glass p-6">
            <div className="flex items-center justify-between mb-3"><span className="badge badge-active text-xs">{g.tone}</span><span className="text-xs text-text-muted">{new Date(g.created_at).toLocaleDateString('es-ES')}</span></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-surface-primary border border-border-subtle"><p className="text-[0.65rem] text-text-muted uppercase tracking-wider mb-2">IDEA ORIGINAL</p><p className="text-sm text-text-secondary italic">"{g.raw_input}"</p></div>
              <div className="p-3 rounded-xl bg-white/5 border border-border-subtle"><p className="text-[0.65rem] text-prosoftom-red-light uppercase tracking-wider mb-2">POST GENERADO</p><p className="text-xs text-text-primary whitespace-pre-line leading-relaxed line-clamp-6">{g.generated_post}</p></div>
            </div>
            <div className="flex gap-2 mt-3"><button onClick={() => navigator.clipboard.writeText(g.generated_post)} className="btn-secondary text-xs">📋 Copiar</button><button className="btn-ghost text-xs">🔄 Regenerar</button></div>
          </div>
        ))}
      </div>
    </div>
  )
}
