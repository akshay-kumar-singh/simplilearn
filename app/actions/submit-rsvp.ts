'use server'

import { redirect } from 'next/navigation'

export async function submitRSDV(prevState: any, formData: FormData) {
  try {
    const { rsdvTable } = await import('@/lib/airtable')
    const email = formData.get('email') as string

    if (!email) {
      return { ok: false, message: 'Email is required' }
    }

    // Create record in Airtable - match your Airtable field name exactly
    await rsdvTable.create([{ 
      fields: { 
        Email: email  // Use 'Email' with capital E to match Airtable schema
      } 
    }])

    return { ok: true, message: 'RSVP submitted successfully!' }
  } catch (err: any) {
    console.error('RSVP submission error:', err)
    return { ok: false, message: err.message || 'Something went wrong' }
  }
}