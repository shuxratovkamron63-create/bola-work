import { useEffect } from 'react'

// Kabinet oynalari uchun vaqtinchalik ramka. Kamronbekning umumiy Modal'i tayyor bo'lgach
// shu fayl o'rniga o'sha Modal ishlatiladi (ichidagi oynalar o'zgarmaydi).
//   title — sarlavha, wide — keng oyna (jadval/ro'yxat uchun), onClose — yopish
export default function CabinetModal({ title, wide = false, onClose, children }) {
  // Esc bosilsa yopiladi, oyna ochiqligida orqadagi sahifa aylanmaydi
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-3 sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative my-auto w-full rounded-lg bg-white px-4 pb-8 pt-12 sm:px-10 ${
          wide ? 'max-w-5xl' : 'max-w-xl'
        }`}
      >
        <button
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
          className="absolute right-4 top-3 text-3xl leading-none text-[#33394f] hover:opacity-60"
        >
          ×
        </button>
        <h2 className="mb-5 text-center text-2xl font-bold text-[#33394f] sm:text-3xl">{title}</h2>
        {children}
      </div>
    </div>
  )
}
