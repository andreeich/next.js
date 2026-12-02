import Link from 'next/link'
import { LinkAccordion } from '../../components/link-accordion'

export default async function Page() {
  return (
    <>
      <p>
        This link <em>should</em> trigger an MPA navigation, because it
        navigates to a different root layout:
      </p>
      <p>
        <Link href="/foo">/foo</Link>
      </p>
      <p>
        <LinkAccordion href="/foo">/foo (accordion)</LinkAccordion>
      </p>
    </>
  )
}
