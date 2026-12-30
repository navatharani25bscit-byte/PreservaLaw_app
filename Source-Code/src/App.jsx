import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import TopicsPage from './pages/TopicsPage'
import PreservationGuidePage from './pages/PreservationGuidePage'
import ResourcesPage from './pages/ResourcesPage'
import QuizPage from './pages/QuizPage'
import ChainOfCustodyPage from './pages/ChainOfCustodyPage'
import MetadataPage from './pages/MetadataPage'
import LegalAwarenessPage from './pages/LegalAwarenessPage'
import GlossaryPage from './pages/GlossaryPage'
import SavedPage from './pages/SavedPage'
import { TOPICS } from './data/topics'
import { SEARCH_INDEX } from './data/searchIndex'
import { loadFromStorage, saveToStorage } from './utils/storage'

const STORAGE_KEYS = {
  completedTopics: 'preservalaw:completedTopics',
  completedChecks: 'preservalaw:guideChecks',
  quizBest: 'preservalaw:quizBest',
  bookmarks: 'preservalaw:bookmarks',
  quizHistory: 'preservalaw:quizHistory',
  recentActivities: 'preservalaw:recentActivities',
}

function normalizePage(page) {
  if (page === 'topics') return 'learn'
  if (page === 'reference') return 'resources'
  return page
}

function migrateBookmarks(saved) {
  if (!Array.isArray(saved)) return []
  const known = new Set(SEARCH_INDEX.map((entry) => entry.id))
  return [...new Set(saved.map((id) => (known.has(id) ? id : `topic-${id}`)).filter((id) => known.has(id)))]
}

function makeActivity(type, label) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    label,
    at: new Date().toISOString(),
  }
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
  const [bookmarks, setBookmarks] = useState(() =>
    migrateBookmarks(loadFromStorage(STORAGE_KEYS.bookmarks, [])),
  )
  const [quizHistory, setQuizHistory] = useState(() => loadFromStorage(STORAGE_KEYS.quizHistory, []))
  const [recentActivities, setRecentActivities] = useState(() =>
    loadFromStorage(STORAGE_KEYS.recentActivities, []),
  )

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.completedTopics, completedTopics)
  }, [completedTopics])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.completedChecks, completedChecks)
  }, [completedChecks])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.quizBest, quizBest)
  }, [quizBest])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.bookmarks, bookmarks)
  }, [bookmarks])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.quizHistory, quizHistory)
  }, [quizHistory])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.recentActivities, recentActivities)
  }, [recentActivities])

  const logActivity = (type, label) => {
    setRecentActivities((prev) => [makeActivity(type, label), ...prev].slice(0, 12))
  }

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
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (activePage !== 'home') {
      setActivePage('home')
      setTimeout(scrollToSection, 80)
    } else {
      scrollToSection()
    }
  }

  const handleSearchSelect = (result) => {
    if (!result) return
    if (result.topicId) {
      setSelectedTopicId(result.topicId)
    }
    setActivePage(normalizePage(result.page || 'home'))
    setTimeout(() => {
      if (result.sectionId) {
        document.getElementById(result.sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 100)
  }

  const handleToggleCompleteTopic = (id) => {
    const topic = TOPICS.find((t) => t.id === id)
    const title = topic ? topic.title : 'Topic'
    setCompletedTopics((prev) => {
      const isComplete = prev.includes(id)
      logActivity(isComplete ? 'topic' : 'topic', isComplete ? `Marked "${title}" as incomplete` : `Completed topic: ${title}`)
      return isComplete ? prev.filter((item) => item !== id) : [...prev, id]
    })
  }

  const handleToggleBookmark = (id) => {
    const entry = SEARCH_INDEX.find((item) => item.id === id)
    const title = entry ? entry.title : 'Item'
    const isBookmarked = bookmarks.includes(id)
    setBookmarks((prev) =>
      isBookmarked ? prev.filter((item) => item !== id) : [...prev, id],
    )
    logActivity('bookmark', isBookmarked ? `Removed bookmark: ${title}` : `Bookmarked: ${title}`)
  }

  const handleToggleCheck = (id) => {
    setCompletedChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleQuizComplete = (pct) => {
    setQuizBest((prev) => (prev === null ? pct : Math.max(prev, pct)))
    setQuizHistory((prev) => [{ score: pct, at: new Date().toISOString() }, ...prev].slice(0, 10))
    logActivity('quiz', `Completed quiz with score ${pct}%`)
  }

  return (
    <Layout
      activePage={activePage}
      onNavigate={handleNavigate}
      onNavigateSection={handleNavigateSection}
      onSearchSelect={handleSearchSelect}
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
          quizHistory={quizHistory}
          bookmarks={bookmarks}
          recentActivities={recentActivities}
          onSelectTopic={handleSelectTopic}
          onNavigate={handleNavigate}
          onOpen={handleSearchSelect}
          onToggleBookmark={handleToggleBookmark}
        />
      )}
      {activePage === 'learn' && (
        <TopicsPage
          topics={TOPICS}
          selectedTopicId={selectedTopicId}
          onSelectTopic={handleSelectTopic}
          completedTopics={completedTopics}
          onToggleComplete={handleToggleCompleteTopic}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
        />
      )}
      {activePage === 'preservation' && (
        <PreservationGuidePage
          completedChecks={completedChecks}
          onToggleCheck={handleToggleCheck}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onResetChecks={() => {
            setCompletedChecks([])
            logActivity('guide', 'Reset the preservation checklist')
          }}
        />
      )}
      {activePage === 'chain-of-custody' && <ChainOfCustodyPage />}
      {activePage === 'metadata' && <MetadataPage />}
      {activePage === 'legal-awareness' && (
        <LegalAwarenessPage bookmarks={bookmarks} onToggleBookmark={handleToggleBookmark} />
      )}
      {activePage === 'glossary' && (
        <GlossaryPage bookmarks={bookmarks} onToggleBookmark={handleToggleBookmark} />
      )}
      {activePage === 'saved' && (
        <SavedPage
          bookmarks={bookmarks}
          onOpen={handleSearchSelect}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={handleNavigate}
        />
      )}
      {activePage === 'resources' && <ResourcesPage topics={TOPICS} />}
      {activePage === 'quiz' && <QuizPage onQuizComplete={handleQuizComplete} />}
    </Layout>
  )
}
