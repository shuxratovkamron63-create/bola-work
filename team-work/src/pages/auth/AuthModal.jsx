import CabinetModal from '../cabinet/CabinetModal'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'

// «Вход» / «Регистрация» oynasi. Kamronbekning umumiy Modal'i tayyor bo'lgach CabinetModal o'rniga o'sha qo'yiladi.
//   mode — 'login' yoki 'register', onModeChange — ularni almashtirish, onClose — yopish
export default function AuthModal({ mode, onModeChange, onClose }) {
  return (
    <CabinetModal title={mode === 'login' ? 'Вход' : 'Регистрация'} onClose={onClose}>
      {mode === 'login' ? (
        <LoginForm onSuccess={onClose} onSwitchToRegister={() => onModeChange('register')} />
      ) : (
        <RegisterForm onSuccess={onClose} onSwitchToLogin={() => onModeChange('login')} />
      )}
    </CabinetModal>
  )
}
