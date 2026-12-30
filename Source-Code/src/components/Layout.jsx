import Header from './Header'
import Footer from './Footer'

export default function Layout({ activePage, onNavigate, onNavigateSection, onSearchSelect, children }) {
  return (
    <div className="app-shell">
      <Header activePage={activePage} onNavigate={onNavigate} onNavigateSection={onNavigateSection} onSearchSelect={onSearchSelect} />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  )
}
