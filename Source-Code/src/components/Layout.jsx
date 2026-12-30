import Header from './Header'
import Footer from './Footer'

export default function Layout({ activePage, onNavigate, onNavigateSection, children }) {
  return (
    <div className="app-shell">
      <Header activePage={activePage} onNavigate={onNavigate} onNavigateSection={onNavigateSection} />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  )
}
