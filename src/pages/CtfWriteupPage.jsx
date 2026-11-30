import { Link, useParams } from 'react-router-dom'
import { WriteupBody } from '../components/WriteupBody'
import { getWriteup } from '../lib/writeups'

export function CtfWriteupPage() {
  const { slug } = useParams()
  const writeup = getWriteup(slug)

  if (!writeup) {
    return (
      <section className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center px-6 py-28 sm:px-10">
        <p className="micro text-ink/55 dark:text-bone/55">Missing writeup</p>
        <h1 className="mt-4 text-[1.85rem] leading-[1.08] font-bold sm:text-4xl">This writeup went extinct.</h1>
        <Link
          to="/competitions?tab=ctfs"
          className="micro mt-8 inline-flex min-h-11 w-fit items-center border-b-2 border-ink pb-0.5 hover:border-punch hover:text-punch focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:outline-none dark:border-bone"
        >
          Back to CTFs
        </Link>
      </section>
    )
  }

  return (
    <article className="mx-auto w-full max-w-3xl min-w-0 px-6 pt-28 pb-20 sm:px-10 md:pt-32 md:pb-28">
      <Link
        to="/competitions?tab=ctfs"
        className="micro inline-flex min-h-11 items-center border-b-2 border-ink pb-0.5 hover:border-punch hover:text-punch focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:outline-none dark:border-bone"
      >
        ← Back to CTFs
      </Link>
      <p className="mt-8 font-mono text-sm font-bold tracking-wide text-punch">{writeup.ctf}</p>
      <h1 className="mt-3 text-[1.85rem] leading-[1.08] font-bold break-words sm:text-4xl md:text-5xl">
        {writeup.title}
      </h1>
      {writeup.date && (
        <p className="mt-4 font-mono text-xs tracking-wider text-ink/50 dark:text-bone/50">{writeup.date}</p>
      )}
      <div className="mt-8">
        <WriteupBody markdown={writeup.body} />
      </div>
    </article>
  )
}
