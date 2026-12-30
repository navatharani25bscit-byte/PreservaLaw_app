export default function Card({ title, subtitle, action, children, footer, className = '' }) {
  return (
    <article className={`card ${className}`}>
      {(title || subtitle || action) && (
        <header className={`card__header ${action ? 'card__header--with-action' : ''}`}>
          <div>
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      <div className="card__body">{children}</div>
      {footer && <footer className="card__footer">{footer}</footer>}
    </article>
  )
}
