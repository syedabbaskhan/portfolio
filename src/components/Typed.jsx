/**
 * Text that the build sequence "types". The full text always sits in the layout
 * (invisible ghost) so nothing shifts while it is typed, and a screen-reader copy
 * is always present. The build engine fills .typed__live; once the sequence is
 * done, CSS swaps the ghost back in.
 */
export default function Typed({ id, text, as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`typed ${className}`.trim()} data-type={id}>
      <span className="sr-only">{text}</span>
      <span className="typed__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typed__live" aria-hidden="true" />
    </Tag>
  )
}
