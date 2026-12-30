import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import { QUIZ_QUESTIONS } from '../data/quiz'

function scoreBand(pct) {
  if (pct >= 80) return { label: 'Excellent', detail: 'Strong grasp of digital evidence preservation.' }
  if (pct >= 60) return { label: 'Good work', detail: 'Review the missed explanations below to strengthen weak spots.' }
  return { label: 'Keep practising', detail: 'Revisit the guide and legal awareness pages, then try again.' }
}

export default function QuizPage({ onQuizComplete }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedOption, setSelectedOption] = useState(null)
  const [finished, setFinished] = useState(false)

  const current = QUIZ_QUESTIONS[index]
  const total = QUIZ_QUESTIONS.length

  const handleSelect = (optionIndex) => {
    if (selectedOption !== null) return
    setSelectedOption(optionIndex)
  }

  const handleNext = () => {
    const nextAnswers = [...answers, selectedOption]
    setAnswers(nextAnswers)
    setSelectedOption(null)

    if (index + 1 < total) {
      setIndex((prev) => prev + 1)
    } else {
      const finalScore = nextAnswers.filter((answer, i) => answer === QUIZ_QUESTIONS[i].answerIndex).length
      const pct = Math.round((finalScore / total) * 100)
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
    const pct = Math.round((finalScore / total) * 100)
    const band = scoreBand(pct)

    return (
      <div className="page container section quiz-page">
        <div className="section__heading">
          <span className="section__eyebrow">Concept check results</span>
          <h1>Quiz complete</h1>
          <p>{band.label} — {band.detail}</p>
        </div>

        <Card title="Final score" subtitle={`${finalScore} of ${total} questions correct`}>
          <p className="stat-value">{pct}%</p>
          <p className="quiz-score-line">You answered {finalScore} out of {total} questions correctly.</p>
          <div className="progress-bar progress-bar--lg">
            <div className="progress-bar__fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="guide-actions">
            <Button onClick={handleRestart}>Retake Quiz</Button>
          </div>
        </Card>

        <div className="learn-divider">
          <h2>Answer review & explanations</h2>
        </div>
        <ul className="quiz-review">
          {QUIZ_QUESTIONS.map((q, i) => {
            const correct = answers[i] === q.answerIndex
            return (
              <li key={q.id} className={correct ? 'is-correct' : 'is-wrong'}>
                <div className="quiz-review__head">
                  <Badge variant={correct ? 'accent' : 'outline'}>{correct ? 'Correct' : 'Review'}</Badge>
                  <span className="global-search__category">{q.topic}</span>
                </div>
                <strong>{i + 1}. {q.question}</strong>
                {!correct && (
                  <p className="quiz-review__answer">
                    Your answer: <span>{answers[i] === null || answers[i] === undefined ? 'Not answered' : q.options[answers[i]]}</span>
                    <br />
                    Correct answer: <span>{q.options[q.answerIndex]}</span>
                  </p>
                )}
                <p>{q.explanation}</p>
              </li>
            )
          })}
        </ul>
        <Button onClick={handleRestart}>Retake Quiz</Button>
      </div>
    )
  }

  const isCorrect = selectedOption === current.answerIndex
  const attempted = index + (selectedOption !== null ? 1 : 0)

  return (
    <div className="page container section quiz-page">
      <div className="section__heading">
        <span className="section__eyebrow">Test key concepts</span>
        <h1>Preservation Quiz</h1>
        <p>Question {index + 1} of {total} · {current.topic}</p>
      </div>
      <div className="progress-bar progress-bar--lg">
        <div className="progress-bar__fill" style={{ width: `${(attempted / total) * 100}%` }} />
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
            <strong>{isCorrect ? 'Well done!' : `Not quite. Correct answer: ${current.options[current.answerIndex]}`}</strong>{' '}
            {current.explanation}
          </div>
        )}

        <div className="guide-actions">
          <Button onClick={handleNext} disabled={selectedOption === null}>
            {index + 1 === total ? 'See Results' : 'Next Question'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
