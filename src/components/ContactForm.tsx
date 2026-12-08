'use client'

import { useActionState } from 'react'
import { sendContactMessage, type ContactResult } from '@/app/[lang]/contact/actions'
import type { Dictionary } from '@/i18n/en'

const fieldClass = 'w-full border-2 border-ink bg-sleeve px-3 py-2 text-lg focus:outline-none'

export default function ContactForm({
  labels,
  disclaimer,
}: {
  labels: Dictionary['contact']['form']
  disclaimer: string
}) {
  const [result, formAction, pending] = useActionState<ContactResult | null, FormData>(sendContactMessage, null)

  if (result?.ok) {
    return <p className="text-lg">{labels.success}</p>
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <label htmlFor="location" className="label">
          {labels.location}
        </label>
        <select id="location" name="location" className={fieldClass}>
          {labels.locationOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="label">
            {labels.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder={labels.namePlaceholder}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="label">
            {labels.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder={labels.emailPlaceholder}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="preferredTime" className="label">
          {labels.preferredTime}
        </label>
        <input
          id="preferredTime"
          name="preferredTime"
          type="text"
          placeholder={labels.preferredTimePlaceholder}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="label">
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder={labels.messagePlaceholder}
          className={fieldClass}
        />
      </div>
      {result?.ok === false && <p className="text-signal">{labels.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="font-display flex items-center justify-center gap-3 border-[3px] border-cobalt bg-cobalt px-6 py-4 text-xl font-bold uppercase text-sleeve transition-colors hover:border-cobalt-deep hover:bg-cobalt-deep disabled:opacity-60"
      >
        {pending ? labels.sending : labels.submit}
        {!pending && <span aria-hidden="true">→</span>}
      </button>
      <p className="text-sm text-kraft">{disclaimer}</p>
    </form>
  )
}
