import type { Metadata } from 'next'

// Not linked from the site navigation. Sent to people directly.
export const metadata: Metadata = {
  title: 'Links',
  robots: { index: false, follow: false },
}

const links = [
  {
    name: 'Fantasia',
    href: 'https://fantasia.build',
    what: 'fantasia.build, live site',
  },
  {
    name: 'Bakery demand forecast',
    href: '/projects/bakery-forecast/',
    what: 'Case study, client under NDA',
  },
  {
    name: 'Client email thread, redacted',
    href: '/bakery-forecast/client-email-thread-redacted.pdf',
    what: 'PDF, March to May 2025',
  },
]

export default function LinksPage() {
  return (
    <section className="mx-auto max-w-[var(--page-max)] px-5 pb-10 pt-12 md:px-8 md:pb-14 md:pt-16">
      <div className="grid gap-6 md:grid-cols-[var(--rail)_1fr] md:gap-10">
        <p className="label">Links</p>

        <div className="min-w-0">
          <h1 className="text-[clamp(2.25rem,6vw,3.75rem)]">Links</h1>
          <table className="mt-8 w-full border-collapse border-t border-rule text-left">
            <tbody>
              {links.map((item) => (
                <tr key={item.href} className="border-b border-rule align-baseline">
                  <th scope="row" className="py-2.5 pr-6 text-[1.05rem] font-normal">
                    <a
                      href={item.href}
                      className="link-underline"
                      {...(item.href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                    >
                      {item.name}
                    </a>
                  </th>
                  <td className="label py-2.5 text-right">{item.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
