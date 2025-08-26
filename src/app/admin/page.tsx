'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'

interface ContactSubmission {
  id: number
  name: string
  email: string
  company?: string
  project_type?: string
  budget?: string
  message: string
  status: string
  created_at: string
}

interface NewsletterSubscriber {
  id: number
  email: string
  subscribed: boolean
  created_at: string
}

export default function AdminPage() {
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([])
  const [newsletterSubscribers, setNewsletterSubscribers] = useState<NewsletterSubscriber[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch contact submissions
      const { data: contacts, error: contactsError } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false })

      if (contactsError) {
        console.error('Error fetching contacts:', contactsError)
      } else {
        setContactSubmissions(contacts || [])
      }

      // Fetch newsletter subscribers
      const { data: subscribers, error: subscribersError } = await supabase
        .from('newsletter_subscribers')
        .select('*')
        .order('created_at', { ascending: false })

      if (subscribersError) {
        console.error('Error fetching subscribers:', subscribersError)
      } else {
        setNewsletterSubscribers(subscribers || [])
      }

    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateContactStatus = async (id: number, status: string) => {
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .update({ status })
        .eq('id', id)

      if (error) {
        console.error('Error updating status:', error)
      } else {
        // Refresh data
        fetchData()
      }
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-xl">Loading admin data...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Portfolio Admin Dashboard</h1>
        
        {/* Contact Submissions */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Form Submissions ({contactSubmissions.length})</h2>
          
          {contactSubmissions.length === 0 ? (
            <p className="text-gray-400">No contact submissions yet.</p>
          ) : (
            <div className="space-y-4">
              {contactSubmissions.map((submission) => (
                <div key={submission.id} className="bg-gray-700 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{submission.name}</h3>
                      <p className="text-blue-400">{submission.email}</p>
                      {submission.company && (
                        <p className="text-gray-300">Company: {submission.company}</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <select
                        value={submission.status}
                        onChange={(e) => updateContactStatus(submission.id, e.target.value)}
                        className="bg-gray-600 text-white px-3 py-1 rounded text-sm"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="closed">Closed</option>
                      </select>
                      <span className="text-xs text-gray-400">
                        {new Date(submission.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-3">
                    {submission.project_type && (
                      <p><span className="text-gray-400">Project Type:</span> {submission.project_type}</p>
                    )}
                    {submission.budget && (
                      <p><span className="text-gray-400">Budget:</span> {submission.budget}</p>
                    )}
                  </div>
                  
                  <p className="text-gray-300">{submission.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Newsletter Subscribers */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Newsletter Subscribers ({newsletterSubscribers.length})</h2>
          
          {newsletterSubscribers.length === 0 ? (
            <p className="text-gray-400">No newsletter subscribers yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {newsletterSubscribers.map((subscriber) => (
                <div key={subscriber.id} className="bg-gray-700 rounded-lg p-4">
                  <p className="font-medium">{subscriber.email}</p>
                  <p className="text-sm text-gray-400">
                    Subscribed: {subscriber.subscribed ? 'Yes' : 'No'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(subscriber.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link 
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
