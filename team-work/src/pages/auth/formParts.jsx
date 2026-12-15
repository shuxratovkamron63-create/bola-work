// «Вход» va «Регистрация» formalari uchun umumiy kichik bo'laklar (Figma uslubida)

export function Field({ label, required, error, className = '', ...inputProps }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm text-[#33394f] ${className}`}>
      <span>
        {label}
        {required && ' *'}
      </span>
      <input
        required={required}
        aria-invalid={error ? true : undefined}
        className={`h-11 rounded-md bg-[#f4f4f4] px-3 text-sm text-[#33394f] outline-none placeholder:text-[#33394f6b] focus:ring-2 focus:ring-[#f7d05e] ${
          error ? 'ring-2 ring-red-400' : ''
        }`}
        {...inputProps}
      />
    </label>
  )
}

export function Checkbox({ children, ...props }) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-sm text-[#33394f99]">
      <input type="checkbox" className="mt-0.5 size-4 accent-[#33394f]" {...props} />
      <span>{children}</span>
    </label>
  )
}

export function SubmitButton({ children, loading, ...props }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="h-12 rounded-full bg-[#f7d05e] px-10 text-sm font-bold uppercase text-[#33394f] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      {...props}
    >
      {loading ? '...' : children}
    </button>
  )
}

export function FormError({ message }) {
  if (!message) return null
  return (
    <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
      {message}
    </p>
  )
}
