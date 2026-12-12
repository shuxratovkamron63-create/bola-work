import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { createUser, getUserByEmail, getUserById, updateUser } from '../api/users'

// Butun sayt kim kirganini shu yerdan biladi: const { user, isAdmin, login, logout } = useAuth()
const AuthContext = createContext(null)

const STORAGE_KEY = 'lala_user_id'

// Parol hech qachon holatda (state) va brauzer xotirasida saqlanmaydi.
function publicUser(user) {
  if (!user) return null
  const { password: _password, ...rest } = user
  return rest
}

// "Запомнить меня" belgilansa — localStorage (brauzer yopilsa ham qoladi), aks holda sessionStorage
function saveSession(id, remember) {
  localStorage.removeItem(STORAGE_KEY)
  sessionStorage.removeItem(STORAGE_KEY)
  ;(remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, String(id))
}

function readSession() {
  return localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY)
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEY)
  sessionStorage.removeItem(STORAGE_KEY)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Sahifa ochilganda saqlangan foydalanuvchi bazadan tekshirilguncha true
  const [loading, setLoading] = useState(() => readSession() !== null)

  // Sahifa yangilanganda: bazadan yangi ma'lumotni olamiz (admin bloklagan bo'lsa — chiqarib yuboramiz)
  useEffect(() => {
    const id = readSession()
    if (id === null) return
    let cancelled = false
    getUserById(id)
      .then((found) => {
        if (cancelled) return
        if (!found || found.blocked) {
          clearSession()
          setUser(null)
        } else {
          setUser(publicUser(found))
        }
      })
      .catch(() => {
        // Baza ishlamasa — foydalanuvchini chiqarib yubormaymiz, shunchaki kirmagan deb hisoblaymiz
        if (!cancelled) setUser(null)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (email, password, remember = false) => {
    const found = await getUserByEmail(email)
    // Email yoki parol xato bo'lsa — bir xil xabar (qaysi biri xato ekani oshkor bo'lmasin)
    if (!found || found.password !== password) {
      throw new Error('Неверный e-mail или пароль')
    }
    if (found.blocked) {
      throw new Error('Ваш аккаунт заблокирован. Обратитесь к администратору')
    }
    saveSession(found.id, remember)
    setUser(publicUser(found))
    return publicUser(found)
  }, [])

  const register = useCallback(async ({ email, password, fullName, phone }) => {
    if (password.length < 6) {
      throw new Error('Пароль должен быть не короче 6 символов')
    }
    if (await getUserByEmail(email)) {
      throw new Error('Этот e-mail уже занят')
    }
    const created = await createUser({ email, password, fullName, phone })
    saveSession(created.id, true)
    setUser(publicUser(created))
    return publicUser(created)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  // Kabinet: «Личные данные» va boshqa maydonlarni yangilash (rol va blokni o'zgartirib bo'lmaydi)
  const updateProfile = useCallback(
    async (patch) => {
      if (!user) throw new Error('Нужно войти в аккаунт')
      const { role: _role, blocked: _blocked, id: _id, password: _password, ...safe } = patch
      // Email o'zgarsa — boshqa foydalanuvchida band bo'lmasligi kerak
      if (safe.email && safe.email.trim().toLowerCase() !== user.email) {
        const taken = await getUserByEmail(safe.email)
        if (taken && String(taken.id) !== String(user.id)) {
          throw new Error('Этот e-mail уже занят')
        }
      }
      const updated = await updateUser(user.id, safe)
      setUser(publicUser(updated))
      return publicUser(updated)
    },
    [user],
  )

  const changePassword = useCallback(
    async (oldPassword, newPassword) => {
      if (!user) throw new Error('Нужно войти в аккаунт')
      if (newPassword.length < 6) {
        throw new Error('Пароль должен быть не короче 6 символов')
      }
      const current = await getUserById(user.id)
      if (!current || current.password !== oldPassword) {
        throw new Error('Текущий пароль указан неверно')
      }
      await updateUser(user.id, { password: newPassword })
    },
    [user],
  )

  const value = useMemo(
    () => ({
      user,
      loading,
      isLoggedIn: user !== null,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateProfile,
      changePassword,
    }),
    [user, loading, login, register, logout, updateProfile, changePassword],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook va Provider bitta faylda turadi, shunda hamma `import { useAuth } from '../context/AuthContext'` qiladi
// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth faqat <AuthProvider> ichida ishlaydi')
  return ctx
}
