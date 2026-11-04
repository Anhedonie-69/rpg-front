import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { applyUserLanguage } from '../utils/language'
import { login, fetchMe } from '../services/auth.service'
import { setHasSave } from '../features/game/gameSlice'
import { authFetch } from '../services/auth.service'
import { setUser } from '../features/auth/authSlice'
import Layout from '../components/layout/Layout'
import BackButton from '../components/ui/BackButton'

export default function Login() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = async () => {
    setError(null)
    try {
      const data = await login(form.email, form.password)

      // ← Stocke le token EN PREMIER
        localStorage.setItem('token', data.token)
        
      const user = await fetchMe(data.token)
      const savesRes = await authFetch('/api/saves')
      const saves    = await savesRes.json()

      dispatch(setUser({ token: data.token, user }))
      applyUserLanguage(user)
      dispatch(setHasSave(saves.some(s => !s.empty)))

      console.log('setHasSave dispatché:', saves.some(s => !s.empty))

      navigate('/')
    } catch (err) {
      console.log('ERREUR COMPLETE:', err)
      setError(err.error || 'Email ou mot de passe incorrect')
    }
  }

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center mt-20 gap-6">
        <div className="flex flex-col gap-4 w-80">
          <h1 className="text-2xl">{t('auth.login')}</h1>
          <BackButton />

          {error && (
            <p className="text-red-400 text-sm">{t("auth.error")}</p>
          )}

          <input
            className="p-2 text-black"
            placeholder={t('auth.email')}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="p-2 text-black"
            type="password"
            placeholder={t('auth.password')}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            className="bg-blue-600 p-2 rounded"
            onClick={handleSubmit}
          >
            {t('auth.login')}
          </button>

          {/*<Link className="text-sm text-gray-300">
            {t('auth.forgottenPass')}
          </Link>*/}
          
          <Link to="/register" className="text-sm text-gray-300">
            {t('auth.register')}
          </Link>
        </div>
      </div>
    </Layout>
  )
}