import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signUp } from '../lib/supabase'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres')
      return
    }

    setLoading(true)

    try {
      const { error } = await signUp(email, password, name)
      if (error) {
        setError(error.message)
      } else {
        alert('Registro exitoso. Ya puedes iniciar sesión.')
        navigate('/login')
      }
    } catch (err) {
      setError('Ocurrió un error inesperado')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFCFD] flex items-center justify-center px-4 font-[Poppins]">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <img src="/icon.png" alt="BioDatax" className="h-20 w-20 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#133254]">BioDatax</h1>
          <p className="text-[#718096] mt-2">Crea tu cuenta</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label className="block text-[#133254] font-bold mb-2">Nombre Completo</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254]"
                placeholder="Juan Pérez"
              />
            </div>

            <div>
              <label className="block text-[#133254] font-bold mb-2">Correo Electrónico</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254]"
                placeholder="ejemplo@email.com"
              />
            </div>

            <div>
              <label className="block text-[#133254] font-bold mb-2">Contraseña</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254]"
                placeholder="Mínimo 8 caracteres"
              />
            </div>

            <div>
              <label className="block text-[#133254] font-bold mb-2">Confirmar Contraseña</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254]"
                placeholder="Repite tu contraseña"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#26C6DA] text-white font-bold py-4 rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-[#26C6DA]/30 disabled:opacity-50"
            >
              {loading ? 'CARGANDO...' : 'CREAR CUENTA'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#718096]">
              ¿Ya tienes una cuenta?{' '}
              <Link to="/login" className="text-[#26C6DA] font-bold hover:underline">
                Inicia Sesión
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-[#718096] hover:text-[#26C6DA]">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
