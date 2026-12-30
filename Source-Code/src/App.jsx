import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import TopicsPage from './pages/TopicsPage'
import PreservationGuidePage from './pages/PreservationGuidePage'
import ResourcesPage from './pages/ResourcesPage'
import QuizPage from './pages/QuizPage'
import { TOPICS } from './data/topics'
import { loadFromStorage, saveToStorage } from './utils/storage'

const STORAGE_KEYS = {
  completedTopics: 'preservalaw:completedTopics',
  completedChecks: 'preservalaw:guideChecks',
  quizBest: 'preservalaw:quizBest',
}

function normalizePage(page) {
  if (page === 'topics') return 'learn'
  if (page === 'reference') return 'resources'
  return page
}

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [selectedTopicId, setSelectedTopicId] = useState(TOPICS[0].id)
  const [completedTopics, setCompletedTopics] = useState(() =>
    loadFromStorage(STORAGE_KEYS.completedTopics, []),
  )
  const [completedChecks, setCompletedChecks] = useState(() =>
    loadFromStorage(STORAGE_KEYS.completedChecks, []),
  )
  const [quizBest, setQuizBest] = useState(() => loadFromStorage(STORAGE_KEYS.quizBest, null))

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.completedTopics, completedTopics)
  }, [completedTopics])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.completedChecks, completedChecks)
  }, [completedChecks])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.quizBest, quizBest)
  }, [quizBest])

  const handleNavigate = (page) => {
    setActivePage(normalizePage(page))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectTopic = (id) => {
    setSelectedTopicId(id)
    setActivePage('learn')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateSection = (sectionId) => {
    const scrollToSection = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
    if (activePage !== 'home') {
      setActivePage('home')
      setTimeout(scrollToSection, 80)
    } else {
      scrollToSection()
    }
  }

  const handleToggleCompleteTopic = (id) => {
    setCompletedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleToggleCheck = (id) => {
    setCompletedChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleQuizComplete = (pct) => {
    setQuizBest((prev) => (prev === null ? pct : Math.max(prev, pct)))
  }

  return (
    <Layout
      activePage={activePage}
      onNavigate={handleNavigate}
      onNavigateSection={handleNavigateSection}
    >
      {activePage === 'home' && (
        <HomePage
          topics={TOPICS}
          onSelectTopic={handleSelectTopic}
          onNavigate={handleNavigate}
        />
      )}
      {activePage === 'dashboard' && (
        <DashboardPage
          topics={TOPICS}
          completedTopics={completedTopics}
          completedChecks={completedChecks}
          quizBest={quizBest}
          onSelectTopic={handleSelectTopic}
          onNavigate={handleNavigate}
        />
      )}
      {activePage === 'learn' && (
        <TopicsPage
          topics={TOPICS}
          selectedTopicId={selectedTopicId}
          onSelectTopic={handleSelectTopic}
          completedTopics={completedTopics}
          onToggleComplete={handleToggleCompleteTopic}
        />
      )}
      {activePage === 'preservation' && (
        <PreservationGuidePage
          completedChecks={completedChecks}
          onToggleCheck={handleToggleCheck}
          onResetChecks={() => setCompletedChecks([])}
        />
      )}
      {activePage === 'resources' && <ResourcesPage topics={TOPICS} />}
      {activePage === 'quiz' && <QuizPage onQuizComplete={handleQuizComplete} />}
    </Layout>
  )
}
