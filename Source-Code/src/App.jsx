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
import ProgressPage from './pages/ProgressPage'
import QuickReferencePage from './pages/QuickReferencePage'
import ProfilePage from './pages/ProfilePage'
import AboutPage from './pages/AboutPage'
import { TOPICS } from './data/topics'
import { SEARCH_INDEX, LESSON_BY_ID } from './data/searchIndex'
import { loadFromStorage, saveToStorage } from './utils/storage'

const STORAGE_KEYS = {
  completedLessons: 'preservalaw:completedLessons',
  completedTopicsLegacy: 'preservalaw:completedTopics',
  completedChecks: 'preservalaw:guideChecks',
  quizBest: 'preservalaw:quizBest',
  bookmarks: 'preservalaw:bookmarks',
  quizHistory: 'preservalaw:quizHistory',
  recentlyViewed: 'preservalaw:recentlyViewed',
  recentActivities: 'preservalaw:recentActivities',
  profile: 'preservalaw:profile',
}

const DEFAULT_PROFILE = {
  name: 'PreservaLaw Learner',
  email: '',
  role: 'Digital Evidence Learner',
  organization: '',
  goal: 'Learn responsible digital evidence preservation',
}

function loadProfile() {
  const saved = loadFromStorage(STORAGE_KEYS.profile, null)
  return {
    ...DEFAULT_PROFILE,
    joinedAt: new Date().toISOString(),
    ...(saved && typeof saved === 'object' ? saved : {}),
  }
}

function normalizePage(page) {
  if (page === 'topics') return 'learn'
  if (page === 'reference') return 'resources'
  return page
}

function migrateIds(saved, prefix = '') {
  if (!Array.isArray(saved)) return []
  const known = new Set(SEARCH_INDEX.map((entry) => entry.id))
  return [...new Set(saved.map((id) => (known.has(id) ? id : `${prefix}${id}`)).filter((id) => known.has(id)))]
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
  const [completedLessons, setCompletedLessons] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.completedLessons, null)
    if (Array.isArray(stored)) return migrateIds(stored)
    return migrateIds(loadFromStorage(STORAGE_KEYS.completedTopicsLegacy, []), 'topic-')
  })
  const [completedChecks, setCompletedChecks] = useState(() =>
    loadFromStorage(STORAGE_KEYS.completedChecks, []),
  )
  const [quizBest, setQuizBest] = useState(() => loadFromStorage(STORAGE_KEYS.quizBest, null))
  const [bookmarks, setBookmarks] = useState(() =>
    migrateIds(loadFromStorage(STORAGE_KEYS.bookmarks, []), 'topic-'),
  )
  const [quizHistory, setQuizHistory] = useState(() => loadFromStorage(STORAGE_KEYS.quizHistory, []))
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    loadFromStorage(STORAGE_KEYS.recentlyViewed, []),
  )
  const [recentActivities, setRecentActivities] = useState(() =>
    loadFromStorage(STORAGE_KEYS.recentActivities, []),
  )
  const [profile, setProfile] = useState(loadProfile)

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.completedLessons, completedLessons)
  }, [completedLessons])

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
    saveToStorage(STORAGE_KEYS.recentlyViewed, recentlyViewed)
  }, [recentlyViewed])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.recentActivities, recentActivities)
  }, [recentActivities])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.profile, profile)
  }, [profile])

  const logActivity = (type, label) => {
    setRecentActivities((prev) => [makeActivity(type, label), ...prev].slice(0, 12))
  }

  const trackView = (entry) => {
    if (!entry || !entry.id) return
    const view = {
      id: entry.id,
      title: entry.title,
      type: entry.type,
      category: entry.category,
      page: entry.page,
      sectionId: entry.sectionId,
      topicId: entry.topicId,
      at: new Date().toISOString(),
    }
    setRecentlyViewed((prev) => [view, ...prev.filter((item) => item.id !== entry.id)].slice(0, 15))
  }

  const handleNavigate = (page) => {
    setActivePage(normalizePage(page))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectTopic = (id) => {
    setSelectedTopicId(id)
    setActivePage('learn')
    trackView(LESSON_BY_ID.get(`topic-${id}`))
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
    trackView(LESSON_BY_ID.get(result.id) || result)
    setTimeout(() => {
      if (result.sectionId) {
        document.getElementById(result.sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 100)
  }

  const handleToggleCompleteLesson = (id) => {
    const entry = LESSON_BY_ID.get(id)
    const title = entry ? entry.title : 'Lesson'
    const isComplete = completedLessons.includes(id)
    setCompletedLessons((prev) =>
      isComplete ? prev.filter((item) => item !== id) : [...prev, id],
    )
    logActivity('topic', isComplete ? `Marked "${title}" as incomplete` : `Completed lesson: ${title}`)
  }

  const handleToggleCompleteTopic = (id) => handleToggleCompleteLesson(`topic-${id}`)

  const handleToggleBookmark = (id) => {
    const entry = LESSON_BY_ID.get(id)
    const title = entry ? entry.title : 'Item'
    const isBookmarked = bookmarks.includes(id)
    setBookmarks((prev) =>
      isBookmarked ? prev.filter((item) => item !== id) : [...prev, id],
    )
    logActivity('bookmark', isBookmarked ? `Removed bookmark: ${title}` : `Bookmarked: ${title}`)
  }

  const handleSaveProfile = (details) => {
    setProfile((prev) => ({ ...prev, ...details }))
    logActivity('profile', 'Updated profile details')
  }

  const handleToggleCheck = (id) => {
    setCompletedChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleQuizComplete = (pct) => {
    setQuizBest((prev) => (prev === null ? pct : Math.max(prev, pct)))
    setQuizHistory((prev) => [{ score: pct, at: new Date().toISOString() }, ...prev].slice(0, 30))
    logActivity('quiz', `Completed quiz with score ${pct}%`)
  }

  const completedTopicIds = TOPICS.filter((topic) =>
    completedLessons.includes(`topic-${topic.id}`),
  ).map((topic) => topic.id)

  const sharedLessonProps = {
    completedLessons,
    onToggleComplete: handleToggleCompleteLesson,
    bookmarks,
    onToggleBookmark: handleToggleBookmark,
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
          completedTopics={completedTopicIds}
          completedLessons={completedLessons}
          completedChecks={completedChecks}
          quizBest={quizBest}
          quizHistory={quizHistory}
          bookmarks={bookmarks}
          recentlyViewed={recentlyViewed}
          recentActivities={recentActivities}
          onSelectTopic={handleSelectTopic}
          onNavigate={handleNavigate}
          onOpen={handleSearchSelect}
          onToggleBookmark={handleToggleBookmark}
        />
      )}
      {activePage === 'progress' && (
        <ProgressPage
          topics={TOPICS}
          completedLessons={completedLessons}
          completedChecks={completedChecks}
          quizBest={quizBest}
          quizHistory={quizHistory}
          recentlyViewed={recentlyViewed}
          onOpen={handleSearchSelect}
          onToggleComplete={handleToggleCompleteLesson}
          onNavigate={handleNavigate}
          onClearRecentlyViewed={() => {
            setRecentlyViewed([])
            logActivity('progress', 'Cleared recently viewed history')
          }}
        />
      )}
      {activePage === 'learn' && (
        <TopicsPage
          topics={TOPICS}
          selectedTopicId={selectedTopicId}
          onSelectTopic={handleSelectTopic}
          completedTopics={completedTopicIds}
          onToggleComplete={handleToggleCompleteTopic}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          completedLessons={completedLessons}
          onToggleCompleteLesson={handleToggleCompleteLesson}
        />
      )}
      {activePage === 'preservation' && (
        <PreservationGuidePage
          completedChecks={completedChecks}
          onToggleCheck={handleToggleCheck}
          {...sharedLessonProps}
          onResetChecks={() => {
            setCompletedChecks([])
            logActivity('guide', 'Reset the preservation checklist')
          }}
        />
      )}
      {activePage === 'chain-of-custody' && <ChainOfCustodyPage />}
      {activePage === 'metadata' && <MetadataPage />}
      {activePage === 'legal-awareness' && <LegalAwarenessPage {...sharedLessonProps} />}
      {activePage === 'glossary' && <GlossaryPage {...sharedLessonProps} />}
      {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
      {activePage === 'quick-reference' && <QuickReferencePage onOpen={handleSearchSelect} />}
      {activePage === 'profile' && (
        <ProfilePage
          profile={profile}
          onSaveProfile={handleSaveProfile}
          completedLessons={completedLessons}
          completedChecks={completedChecks}
          quizBest={quizBest}
          quizHistory={quizHistory}
          bookmarks={bookmarks}
          recentlyViewed={recentlyViewed}
          recentActivities={recentActivities}
          onOpen={handleSearchSelect}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={handleNavigate}
        />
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
