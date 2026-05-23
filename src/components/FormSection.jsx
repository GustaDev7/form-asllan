import FormField from './FormField'

export default function FormSection({ section, sectionNumber, formData, onInputChange }) {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-brand-dark mb-2">
          {section.title}
        </h2>
        <p className="text-brand-dark/70 text-sm leading-relaxed">
          {section.description}
        </p>
      </div>

      <div className="space-y-8">
        {section.questions.map((question, index) => (
          <FormField
            key={question.id}
            question={question}
            questionNumber={section.startQuestion + index}
            value={formData[question.id] || ''}
            onChange={(value) => onInputChange(question.id, value)}
          />
        ))}
      </div>
    </section>
  )
}
