import { useState } from 'react'
import FormSection from './components/FormSection'
import ProgressBar from './components/ProgressBar'
import Header from './components/Header'
import { formSections } from './data/formData'

// 👇 Cole a URL do seu Google Apps Script aqui
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxuHrDBZPf7_jf0riL3gb0OO3k2a4t_mT7fdAzvoeVk_oseT7t1zyVPJZx3b46mdqlyDw/exec'

function App() {
  const [currentSection, setCurrentSection] = useState(0)
  const [formData, setFormData] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const totalQuestions = formSections.reduce((acc, section) => acc + section.questions.length, 0)
  const answeredQuestions = Object.keys(formData).length

  const handleInputChange = (questionId, value) => {
    setFormData(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const handleNextSection = () => {
    if (currentSection < formSections.length - 1) {
      setCurrentSection(currentSection + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setSubmitError(null)

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(formData),
        mode: 'no-cors'
      })

      setIsSubmitted(true)
      console.log('✅ Respostas enviadas para Google Sheets!', formData)
    } catch (error) {
      console.error('❌ Erro ao enviar:', error)
      setSubmitError('Erro ao enviar. Verifique a URL do Google Apps Script.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return <SubmissionSuccess />
  }

  return (
    <div className="min-h-screen bg-brand-light">
      <Header />

      <ProgressBar
        current={answeredQuestions}
        total={totalQuestions}
        section={currentSection + 1}
        totalSections={formSections.length}
      />

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <FormSection
          section={formSections[currentSection]}
          sectionNumber={currentSection + 1}
          formData={formData}
          onInputChange={handleInputChange}
        />

        <div className="mt-12 flex gap-4">
          {currentSection > 0 && (
            <button
              onClick={handlePrevSection}
              className="flex-1 px-4 py-2.5 rounded-md border-2 border-brand-dark text-brand-dark font-medium text-sm hover:bg-brand-dark hover:text-brand-light transition-colors"
            >
              Voltar
            </button>
          )}

          {currentSection < formSections.length - 1 ? (
            <button
              onClick={handleNextSection}
              className="flex-1 px-4 py-2.5 rounded-md bg-brand-dark text-white font-medium text-sm hover:bg-brand-gold hover:text-brand-dark transition-colors"
            >
              Próxima
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-md bg-brand-gold text-brand-dark font-medium text-sm hover:bg-brand-dark hover:text-brand-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Enviando...' : 'Enviar'}
            </button>
          )}
        </div>

        {submitError && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-md text-sm">
            {submitError}
          </div>
        )}
      </main>
    </div>
  )
}

function SubmissionSuccess() {
  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-semibold text-brand-dark mb-4">
          Enviado com sucesso
        </h1>
        <p className="text-brand-dark/70 mb-6">
          Suas respostas foram registradas e estão disponíveis na sua planilha Google Sheets.
        </p>

        <div className="bg-brand-dark/5 border border-brand-gold/30 rounded-md p-6 mb-8">
          <p className="text-sm text-brand-dark/80">
            Usaremos essas informações para desenvolver uma estratégia de conteúdo personalizada para Asllan Republic.
          </p>
        </div>

        <button
          onClick={() => window.location.href = '/'}
          className="px-4 py-2.5 rounded-md bg-brand-dark text-white font-medium text-sm hover:bg-brand-gold hover:text-brand-dark transition-colors"
        >
          Voltar ao início
        </button>
      </div>
    </div>
  )
}

export default App
