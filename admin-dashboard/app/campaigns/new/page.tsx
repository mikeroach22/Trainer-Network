'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewCampaignPage() {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const body = {
      brand_name: form.get('brand_name'),
      product_name: form.get('product_name'),
      tier: form.get('tier'),
      description: form.get('description') || null,
      messaging_guidelines: form.get('messaging_guidelines') || null,
      required_post_count: Number(form.get('required_post_count')) || 1,
      required_ftc_language: form.get('required_ftc_language') || null,
      bundle_product_id: form.get('bundle_product_id') || null,
      trackdesk_offer_id: form.get('trackdesk_offer_id'),
      start_date: form.get('start_date'),
      end_date: form.get('end_date'),
      payout_per_trainer: Number(form.get('payout_per_trainer')),
      commission_rate: Number(form.get('commission_rate')) / 100,
      reach_target: Number(form.get('reach_target')) || null,
      status: 'draft',
    }

    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      router.push(`/campaigns/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create campaign')
      setSubmitting(false)
    }
  }

  const inputClass =
    'mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
  const labelClass = 'block text-sm font-medium text-gray-700'

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">Create Campaign</h1>
      <p className="mt-1 mb-6 text-sm text-gray-500">
        Set up a new brand campaign for the Trainer Media Network.
      </p>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="brand_name" className={labelClass}>Brand Name *</label>
            <input id="brand_name" name="brand_name" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="product_name" className={labelClass}>Product Name *</label>
            <input id="product_name" name="product_name" required className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="tier" className={labelClass}>Tier *</label>
          <select id="tier" name="tier" required className={inputClass}>
            <option value="tier1">Tier 1 — Social Reach</option>
            <option value="tier2">Tier 2 — Social + Commerce</option>
          </select>
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>Description</label>
          <textarea id="description" name="description" rows={3} className={inputClass} />
        </div>

        <div>
          <label htmlFor="messaging_guidelines" className={labelClass}>Messaging Guidelines</label>
          <textarea id="messaging_guidelines" name="messaging_guidelines" rows={3} className={inputClass} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="required_post_count" className={labelClass}>Required Post Count</label>
            <input id="required_post_count" name="required_post_count" type="number" min="1" defaultValue="1" className={inputClass} />
          </div>
          <div>
            <label htmlFor="required_ftc_language" className={labelClass}>Required FTC Language</label>
            <input id="required_ftc_language" name="required_ftc_language" placeholder="#ad #sponsored" className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="bundle_product_id" className={labelClass}>Bundle Product ID (Tier 2 only)</label>
          <input id="bundle_product_id" name="bundle_product_id" className={inputClass} />
        </div>

        <div>
          <label htmlFor="trackdesk_offer_id" className={labelClass}>Trackdesk Offer ID *</label>
          <input id="trackdesk_offer_id" name="trackdesk_offer_id" required className={inputClass} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="start_date" className={labelClass}>Start Date *</label>
            <input id="start_date" name="start_date" type="date" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="end_date" className={labelClass}>End Date *</label>
            <input id="end_date" name="end_date" type="date" required className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="payout_per_trainer" className={labelClass}>Payout per Trainer ($) *</label>
            <input id="payout_per_trainer" name="payout_per_trainer" type="number" step="0.01" min="0" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="commission_rate" className={labelClass}>Commission Rate (%) *</label>
            <input id="commission_rate" name="commission_rate" type="number" step="0.01" min="0" max="100" required placeholder="8" className={inputClass} />
          </div>
          <div>
            <label htmlFor="reach_target" className={labelClass}>Reach Target</label>
            <input id="reach_target" name="reach_target" type="number" min="0" className={inputClass} />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Creating...' : 'Create Campaign'}
          </button>
        </div>
      </form>
    </div>
  )
}
