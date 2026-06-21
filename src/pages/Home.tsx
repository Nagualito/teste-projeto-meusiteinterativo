import { useState, useCallback, type FormEvent } from 'react'
import { Send, MessageSquare, Home as HomeIcon } from 'lucide-react'

const COLORS = [
  { hex: '#F8F9FA', label: 'Claro' },
  { hex: '#0F172A', label: 'Escuro' },
  { hex: '#FEF3C7', label: 'Quente' },
  { hex: '#ECFDF5', label: 'Menta' },
  { hex: '#EDE9FE', label: 'Lavanda' },
  { hex: '#FCE7F3', label: 'Rosa' },
]

const EMAIL_DESTINO = 'contato@meusite.com'

export default function Home() {
  const [pageBgColor, setPageBgColor] = useState(COLORS[0].hex)
  const [formData, setFormData] = useState({ nome: '', email: '', comentario: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleColorChange = useCallback((hex: string) => {
    setPageBgColor(hex)
  }, [])

  const handleSubmit = useCallback((e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const subject = encodeURIComponent(`Comentario de ${formData.nome}`)
    const body = encodeURIComponent(
      `${formData.comentario}\n\n---\nDe: ${formData.nome}\nE-mail: ${formData.email}`
    )

    window.location.href = `mailto:${EMAIL_DESTINO}?subject=${subject}&body=${body}`

    setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ nome: '', email: '', comentario: '' })
    }, 500)
  }, [formData])

  const isDark = pageBgColor === '#0F172A'

  return (
    <div style={{ backgroundColor: pageBgColor, minHeight: '100vh' }} className="transition-colors duration-400">
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 left-0 right-0 h-16 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
          <span className="text-xl font-semibold text-[#1A1D23]">MeuSite</span>
          <div className="flex items-center gap-6">
            <a
              href="#inicio"
              className="flex items-center gap-1.5 text-sm font-medium text-[#6B7280] hover:text-[#4F46E5] transition-colors"
            >
              <HomeIcon size={16} />
              Inicio
            </a>
            <a
              href="#comentarios"
              className="flex items-center gap-1.5 text-sm font-medium text-[#6B7280] hover:text-[#4F46E5] transition-colors"
            >
              <MessageSquare size={16} />
              Comentarios
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section
        id="inicio"
        className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-16"
      >
        <h1
          className="text-5xl font-bold mb-4 transition-colors duration-400"
          style={{ color: isDark ? '#F8FAFC' : '#1A1D23' }}
        >
          Bem-vindo ao MeuSite
        </h1>
        <p
          className="text-lg max-w-md mx-auto mb-8 transition-colors duration-400"
          style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
        >
          Um lugar simples para deixar sua opinião.
        </p>

        {/* Color Palette */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            {COLORS.map((color) => (
              <button
                key={color.hex}
                onClick={() => handleColorChange(color.hex)}
                title={color.label}
                className="w-12 h-12 rounded-full border-2 transition-all duration-300 cursor-pointer hover:scale-110 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4F46E5]"
                style={{
                  backgroundColor: color.hex,
                  borderColor: pageBgColor === color.hex ? '#4F46E5' : '#E5E7EB',
                }}
                aria-label={`Mudar cor de fundo para ${color.label}`}
              />
            ))}
          </div>
          <span
            className="text-xs font-medium transition-colors duration-400"
            style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
          >
            Escolha uma cor de fundo
          </span>
        </div>
      </section>

      {/* ===== COMENTARIOS ===== */}
      <section id="comentarios" className="py-20 px-6">
        <div className="max-w-[600px] mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-[#E5E7EB] p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#1A1D23] mb-2">Deixe seu Comentario</h2>
              <p className="text-sm text-[#6B7280]">
                Preencha os campos abaixo. Seu comentario sera enviado para o nosso e-mail.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="nome" className="text-sm font-medium text-[#1A1D23]">
                  Nome
                </label>
                <input
                  id="nome"
                  type="text"
                  required
                  value={formData.nome}
                  onChange={(e) => setFormData((prev) => ({ ...prev, nome: e.target.value }))}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#1A1D23] placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-[#1A1D23]">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#1A1D23] placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="comentario" className="text-sm font-medium text-[#1A1D23]">
                  Comentario
                </label>
                <textarea
                  id="comentario"
                  required
                  rows={5}
                  value={formData.comentario}
                  onChange={(e) => setFormData((prev) => ({ ...prev, comentario: e.target.value }))}
                  placeholder="Escreva seu comentario aqui..."
                  className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#1A1D23] placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#4F46E5] text-white font-semibold rounded-lg hover:bg-[#4338CA] transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={18} />
                {isSubmitting ? 'Abrindo e-mail...' : 'Enviar Comentario'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-6 text-center border-t border-[#E5E7EB]">
        <p
          className="text-sm transition-colors duration-400"
          style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
        >
          &copy; 2025 MeuSite. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  )
}