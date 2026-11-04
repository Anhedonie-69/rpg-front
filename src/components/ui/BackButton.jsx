import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function BackButton({ maxWidth = 'max-w-lg' }) {
  const { t } = useTranslation()

  return (
    <div className={`w-full ${maxWidth}`}>
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
      >
        <span>←</span>
        <span>{t('navigation.back')}</span>
      </Link>
    </div>
  )
}