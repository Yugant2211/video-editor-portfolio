import { Chip } from './Chip'

/** Visible marker for placeholder content so it can never be mistaken for real client work. */
export function SampleTag({ label = 'Sample' }: { label?: string }) {
  return <Chip tone="outline">{label}</Chip>
}
