const columns = ['WhatsApp status only', 'Custom website', 'Oja'] as const

const rows: { label: string; values: [string, string, string] }[] = [
  { label: 'One shareable store link', values: ['No', 'Yes', 'Yes'] },
  { label: 'Product catalogue with prices', values: ['Posts expire after 24 hours', 'Yes', 'Yes'] },
  { label: 'Organised WhatsApp orders', values: ['No, scattered across chats', 'Only if built in', 'Yes, pre-filled order messages'] },
  { label: 'Hosting handled', values: ['Not needed', 'Varies by provider', 'Yes, handled for you'] },
  { label: 'Developer needed', values: ['No', 'Depends on the project', 'No'] },
  { label: 'Commissions for WhatsApp orders', values: ['None', 'None', '0%'] },
]

export function Comparison() {
  return (
    <section aria-labelledby="compare-heading" className="border-y bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:py-20">
        <h2 id="compare-heading" className="max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Why not just use WhatsApp status or pay for a custom website?
        </h2>

        <div className="hidden overflow-hidden rounded-2xl border md:block">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Comparison of WhatsApp status only, a custom website and Oja</caption>
            <thead className="bg-secondary">
              <tr>
                <th scope="col" className="p-4 font-medium text-muted-foreground">
                  <span className="sr-only">Feature</span>
                </th>
                {columns.map((c) => (
                  <th key={c} scope="col" className={c === 'Oja' ? 'bg-primary p-4 font-heading font-semibold text-primary-foreground' : 'p-4 font-heading font-semibold'}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="p-4 font-medium">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={i === 2 ? 'bg-secondary/60 p-4 font-medium' : 'p-4 text-muted-foreground'}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="flex flex-col gap-3 md:hidden">
          {rows.map((r) => (
            <li key={r.label} className="rounded-2xl border bg-background p-4">
              <h3 className="mb-3 font-heading font-semibold">{r.label}</h3>
              <dl className="flex flex-col gap-2 text-sm">
                {columns.map((c, i) => (
                  <div key={c} className={i === 2 ? 'flex justify-between gap-4 rounded-lg bg-primary px-3 py-2 text-primary-foreground' : 'flex justify-between gap-4 px-3'}>
                    <dt className={i === 2 ? 'min-w-0 flex-1 font-semibold' : 'min-w-0 flex-1 text-muted-foreground'}>{c}</dt>
                    <dd className="min-w-0 flex-1 break-words text-right font-medium">{r.values[i]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
