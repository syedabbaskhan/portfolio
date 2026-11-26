import './SectionHead.css'

/** Editorial section header: index + label on a hairline, optional large title. */
export default function SectionHead({ index, label, children, as: Title = 'h2', id }) {
  return (
    <header className="shead">
      <p className="shead__label">
        <span className="shead__idx">{index}</span>
        <span className="shead__text">{label}</span>
        <span className="shead__rule" aria-hidden="true" />
      </p>
      {children && (
        <Title className="shead__title" id={id}>
          {children}
        </Title>
      )}
    </header>
  )
}
