import Layout from '../components/layout/Layout'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t } = useTranslation()

  return (
    <Layout>
      
      <div className="flex flex-col items-center justify-center mt-20 gap-6">
        <div className="max-w-xl text-center flex flex-col gap-3 bg-black/50 p-5 rounded">
          <h2 className="text-xl font-semibold text-yellow-400">
            {t('home.intro.heading')}
          </h2>
          <p className="text-gray-200">{t('home.intro.site')}</p>
          <p className="text-gray-200">{t('home.intro.game')}</p>
          
          <h3 className="font-semibold text-blue-300 mt-2">
            {t('home.intro.howTo')}
          </h3>
          <ol className="text-left text-gray-300 list-decimal list-inside text-sm">
            <li>{t('home.intro.step1')}</li>
            <li>{t('home.intro.step2')}</li>
            <li>{t('home.intro.step3')}</li>
          </ol>
        </div>
        <Link
          to="/login"
          className="px-4 py-2 bg-green-600 rounded"
        >
          {t("auth.login")}
        </Link>

        <Link
          to="/register"
          className="px-4 py-2 bg-green-600 rounded"
        >
          {t('auth.register')}
        </Link>

      </div>
    </Layout>
  )
}