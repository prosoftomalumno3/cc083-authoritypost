import { useState } from 'react'
import { demoTones } from '../lib/demoData'

const hookTemplates = {
  'Inspiracional': (input) => `${input.split('.')[0]}.\n\nPero no como crees.\n\nLa mayoría piensa que se trata de trabajar más.\nLa realidad es otra:\n\n→ Se trata de pensar diferente\n→ Se trata de actuar con intención\n→ Se trata de soltar lo que no suma\n\nLos líderes que transforman industrias\nno tienen más horas en el día.\n\nTienen más claridad en sus decisiones.\n\n¿Estás optimizando tu tiempo o tu impacto?\n\nDéjame tu respuesta en comentarios. 👇\n\n#Liderazgo #Productividad #MindsetEmpresarial`,
  'Historia personal': (input) => `Hace 3 años cometí el error más caro de mi carrera.\n\n${input}\n\nY esto es lo que nadie te cuenta:\n\nEl fracaso no es el final.\nEs el currículum que ningún título te da.\n\n🔴 Primer intento: fracasé por no escuchar al mercado\n🔴 Segundo intento: fracasé por no delegar\n🟢 Tercer intento: funcionó porque aprendí de los dos anteriores\n\nSi estás pasando por tu "momento oscuro":\n\n1. No estás solo\n2. No es permanente\n3. Estás más cerca de lo que crees\n\n♻️ Repostea si alguien necesita leer esto hoy.`,
  'Técnico / Directo': (input) => `${input}\n\nY tengo datos para demostrarlo.\n\nDespués de analizar +150 casos:\n\n✅ Lo que funciona:\n• Simplicidad en el mensaje\n• Un solo CTA por pieza\n• Prueba social verificable\n• Formato escaneable\n\n❌ Lo que NO funciona:\n• Copys de más de 200 palabras sin estructura\n• Múltiples CTAs compitiendo\n• Promesas sin evidencia\n\nLa diferencia entre un buen resultado y uno mediocre\nno es el presupuesto.\n\nEs la claridad del mensaje.\n\n💾 Guarda este post para tu próxima campaña.`,
  'Controversial': (input) => `Opinión impopular:\n\n${input}\n\nSé que esto va a molestar a muchos.\nPero alguien tenía que decirlo.\n\nEl 90% de los "expertos" repiten lo mismo.\nEl 10% que realmente genera resultados\nhace exactamente lo contrario.\n\n¿La prueba?\nMira los números, no las opiniones.\n\n¿Estás de acuerdo o voy a recibir hate? 🔥\n\n#OpinionesQueIncomodan #MarketingReal`,
  'Educativo': (input) => `${input}\n\nAquí tienes la guía completa en 5 pasos:\n\nPaso 1️⃣ Define tu objetivo (SMART)\nPaso 2️⃣ Investiga a tu audiencia\nPaso 3️⃣ Crea contenido de valor (no de venta)\nPaso 4️⃣ Distribuye en los canales correctos\nPaso 5️⃣ Mide, ajusta, repite\n\n📊 El 80% de los profesionales se salta el paso 2.\nY por eso sus campañas fallan.\n\nNo cometas ese error.\n\n💡 ¿Cuál es tu paso favorito? Comenta 👇`,
  'Caso de éxito': (input) => `Resultados reales. Sin filtros.\n\n${input}\n\n📈 Los números hablan:\n• +340% de engagement en 90 días\n• De 200 a 5.000 seguidores orgánicos\n• 12 leads cualificados por semana\n\n¿Cómo?\n\n1. Consistencia: publicar 4x/semana\n2. Formato: posts con espacios y viñetas\n3. Valor: dar antes de pedir\n4. Autenticidad: voz real, no ChatGPT genérico\n\nEl algoritmo de LinkedIn premia la autenticidad.\n\n¿Quieres que analice tu perfil? Comenta "AUDIT" 👇`,
}

export default function GeneratorPage() {
  const [input, setInput] = useState('')
  const [tone, setTone] = useState('Inspiracional')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!input.trim()) return
    setLoading(true); setResult('')
    await new Promise(r => setTimeout(r, 2000 + Math.random() * 2000))
    const gen = hookTemplates[tone] || hookTemplates['Inspiracional']
    setResult(gen(input.trim()))
    setLoading(false)
  }

  const handleCopy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">✍️ Generador de Posts</h1><p className="text-sm text-text-secondary mt-1">Transforma tu idea en un post de LinkedIn optimizado</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-2">💡 Tu idea o mensaje clave</label>
            <textarea value={input} onChange={(e) => setInput(e.target.value)} className="input-field resize-none" rows={4} placeholder='Escribe tu idea en 1-2 líneas. Ej: "El mejor marketing es el que no parece marketing"' />
            <p className="text-[0.65rem] text-text-muted mt-1">{input.length} caracteres</p>
          </div>
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-3">🎯 Tono del post</label>
            <div className="grid grid-cols-2 gap-2">
              {demoTones.map((t) => (
                <button key={t} onClick={() => setTone(t)} className={`p-2.5 rounded-xl text-xs font-medium text-left transition-all ${tone === t ? 'bg-prosoftom-red/10 border border-prosoftom-red/25 text-prosoftom-red-light' : 'bg-surface-primary border border-border-subtle text-text-secondary hover:border-border-default'}`}>{t}</button>
              ))}
            </div>
          </div>
          <button onClick={handleGenerate} disabled={!input.trim() || loading} className="btn-primary w-full py-4 text-base disabled:opacity-50">
            {loading ? (<span className="inline-flex items-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>Estructurando tu thought leadership...</span>) : '✍️ Generar Post LinkedIn'}
          </button>
        </div>

        <div>
          {loading ? (
            <div className="glass p-8 space-y-3 animate-pulse"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-1/2" /><div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-5/6" /><div className="skeleton h-4 w-2/3" /><div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-4/5" /></div>
          ) : result ? (
            <div className="glass p-6 animate-fade-in-up">
              <div className="flex items-center justify-between mb-4">
                <div><p className="text-sm font-semibold text-text-primary">📝 Tu post de LinkedIn</p><p className="text-xs text-text-muted">Tono: {tone}</p></div>
                <button onClick={handleCopy} className={`btn-primary text-xs ${copied ? 'bg-success/80' : ''}`}>{copied ? '✅ Copiado!' : '📋 Copiar post'}</button>
              </div>
              <div className="p-5 rounded-xl bg-white/5 border border-border-subtle">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-border-subtle"><div className="w-10 h-10 rounded-full bg-prosoftom-navy-light flex items-center justify-center text-sm font-bold text-text-primary">TU</div><div><p className="text-sm font-medium text-text-primary">Tu Nombre · 1st</p><p className="text-[0.65rem] text-text-muted">CEO & Founder · Thought Leader</p></div></div>
                <p className="text-sm text-text-primary whitespace-pre-line leading-relaxed">{result}</p>
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={handleGenerate} className="btn-ghost text-xs">🔄 Regenerar</button>
                <button className="btn-ghost text-xs">✏️ Editar</button>
              </div>
            </div>
          ) : (
            <div className="glass p-8"><div className="empty-state py-12"><div className="empty-state-icon">✍️</div><div className="empty-state-title">Tu post aparecerá aquí</div><div className="empty-state-description">Escribe tu idea, selecciona el tono y genera un post de LinkedIn optimizado para el algoritmo con formato nativo.</div></div></div>
          )}
        </div>
      </div>
    </div>
  )
}
