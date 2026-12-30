import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import SearchBar from './SearchBar'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'saved', label: 'Saved' },
  { id: 'progress', label: 'Progress' },
  { id: 'quick-reference', label: 'Quick Ref' },
  { id: 'profile', label: 'Profile' },
  { id: 'about', label: 'About' },
  { id: 'learn', label: 'Learn' },
  { id: 'preservation', label: 'Preservation Guide' },
  { id: 'chain-of-custody', label: 'Chain of Custody' },
  { id: 'metadata', label: 'Metadata' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'legal-awareness', label: 'Legal Awareness' },
  { id: 'resources', label: 'Resources' },
  { id: 'quiz', label: 'Quiz' },
]

const SECTION_LINKS = [
  { id: 'features', label: 'Feature Pillars' },
  { id: 'workflow', label: 'Preservation Lifecycle' },
  { id: 'topics', label: 'Core Topics' },
  { id: 'get-started', label: 'Get Started' },
]

export default function Header({ activePage, onNavigate, onNavigateSection, onSearchSelect }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sectionsOpen, setSectionsOpen] = useState(false)
  const dropdownRef = useRef(null)

  const handleNavigate = (page) => {
    setMobileOpen(false)
    setSectionsOpen(false)
    onNavigate(page)
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setSectionsOpen(false)
      }
    }
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSectionsOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSectionClick = (sectionId) => {
    setSectionsOpen(false)
    setMobileOpen(false)
    onNavigateSection(sectionId)
  }

  const isNavActive = (id) => activePage === id || (id === 'learn' && activePage === 'topics') || (id === 'resources' && activePage === 'reference')

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className="site-header__top">
          <button type="button" className="brand" onClick={() => handleNavigate('home')} aria-label="PreservaLaw Home">
            <span className="brand__mark">PL</span>
            <span className="brand__text">PreservaLaw</span>
          </button>

          <div className="site-header__actions">
            <div className="site-header__search">
              <SearchBar onSelectResult={onSearchSelect} />
            </div>
            <Button className="nav-cta" onClick={() => handleNavigate('learn')}>Get Started</Button>
            <button
              type="button"
              className={`hamburger ${mobileOpen ? 'is-open' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="primary-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav
          id="primary-navigation"
          className={`nav ${mobileOpen ? 'nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav__link ${isNavActive(item.id) ? 'nav__link--active' : ''}`}
              aria-current={isNavActive(item.id) ? 'page' : undefined}
              onClick={() => handleNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`nav__link nav-dropdown__trigger ${sectionsOpen ? 'nav__link--active' : ''}`}
              aria-expanded={sectionsOpen}
              aria-haspopup="true"
              onClick={() => setSectionsOpen((prev) => !prev)}
            >
              Sections <span className="nav-dropdown__caret" aria-hidden="true">▾</span>
            </button>
            {sectionsOpen && (
              <div className="nav-dropdown__menu" role="menu">
                {SECTION_LINKS.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    role="menuitem"
                    className="nav-dropdown__item"
                    onClick={() => handleSectionClick(section.id)}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
