import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import { QUIZ_QUESTIONS } from '../data/quiz'

export default function QuizPage({ onQuizComplete }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedOption, setSelectedOption] = useState(null)
  const [finished, setFinished] = useState(false)

  const current = QUIZ_QUESTIONS[index]

  const handleSelect = (optionIndex) => {
    if (selectedOption !== null) return
    setSelectedOption(optionIndex)
  }

  const handleNext = () => {
    const nextAnswers = [...answers, selectedOption]
    setAnswers(nextAnswers)
    setSelectedOption(null)

    if (index + 1 < QUIZ_QUESTIONS.length) {
      setIndex((prev) => prev + 1)
    } else {
      const finalScore = nextAnswers.filter((answer, i) => answer === QUIZ_QUESTIONS[i].answerIndex).length
      const pct = Math.round((finalScore / QUIZ_QUESTIONS.length) * 100)
      setFinished(true)
      onQuizComplete(pct)
    }
  }

  const handleRestart = () => {
    setIndex(0)
    setAnswers([])
    setSelectedOption(null)
    setFinished(false)
  }

  if (finished) {
    const finalScore = answers.filter((answer, i) => answer === QUIZ_QUESTIONS[i].answerIndex).length
    const pct = Math.round((finalScore / QUIZ_QUESTIONS.length) * 100)

    return (
      <div className="page container section quiz-page">
        <Card title="Quiz complete" subtitle="Your concept check results">
          <p className="stat-value">{pct}%</p>
          <p className="quiz-score-line">You answered {finalScore} out of {QUIZ_QUESTIONS.length} questions correctly.</p>
          <ul className="quiz-review">
            {QUIZ_QUESTIONS.map((q, i) => {
              const correct = answers[i] === q.answerIndex
              return (
                <li key={q.id} className={correct ? 'is-correct' : 'is-wrong'}>
                  <strong>{correct ? 'Correct:' : 'Review:'}</strong> {q.question}
                  <p>{q.explanation}</p>
                </li>
              )
            })}
          </ul>
          <Button onClick={handleRestart}>Retake Quiz</Button>
        </Card>
      </div>
    )
  }

  const isCorrect = selectedOption === current.answerIndex

  return (
    <div className="page container section quiz-page">
      <div className="section__heading">
        <span className="section__eyebrow">Test key concepts</span>
        <h1>Preservation Quiz</h1>
        <p>Question {index + 1} of {QUIZ_QUESTIONS.length}</p>
      </div>
      <div className="progress-bar progress-bar--lg">
        <div className="progress-bar__fill" style={{ width: `${(index / QUIZ_QUESTIONS.length) * 100}%` }} />
      </div>

      <Card title={current.question} subtitle="Choose the best answer">
        <div className="quiz-options">
          {current.options.map((option, optionIndex) => {
            let optionClass = ''
            if (selectedOption !== null) {
              if (optionIndex === current.answerIndex) optionClass = 'is-correct'
              else if (optionIndex === selectedOption) optionClass = 'is-wrong'
            }
            return (
              <button
                key={option}
                type="button"
                className={`quiz-option ${optionClass}`}
                onClick={() => handleSelect(optionIndex)}
                disabled={selectedOption !== null}
              >
                {option}
              </button>
            )
          })}
        </div>

        {selectedOption !== null && (
          <div className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
            <strong>{isCorrect ? 'Well done!' : 'Not quite.'}</strong> {current.explanation}
          </div>
        )}

        <div className="guide-actions">
          <Button onClick={handleNext} disabled={selectedOption === null}>
            {index + 1 === QUIZ_QUESTIONS.length ? 'See Results' : 'Next Question'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
