'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { setupDatabase } from '@/lib/setupDatabase'
import { setupStorage } from '@/lib/setupStorage'

export default function SetupPage() {
  const [status, setStatus] = useState<string>('Initializing...')
  const [logs, setLogs] = useState<string[]>([])

  useEffect(() => {
    const runSetup = async () => {
      try {
        setStatus('Setting up database...')
        setLogs(prev => [...prev, '🚀 Starting database setup...'])
        
        const dbResult = await setupDatabase()
        
        if (dbResult.success) {
          setLogs(prev => [...prev, '✅ Database setup completed!'])
          
          setStatus('Setting up storage...')
          setLogs(prev => [...prev, '🚀 Starting storage setup...'])
          
          const storageResult = await setupStorage()
          
          if (storageResult.success) {
            setStatus('✅ Complete setup finished successfully!')
            setLogs(prev => [...prev, '🎉 Storage setup completed!'])
            setLogs(prev => [...prev, '🎉 Complete setup finished!'])
          } else {
            setStatus('⚠️ Database OK, Storage failed')
            setLogs(prev => [...prev, `❌ Storage error: ${storageResult.error}`])
          }
        } else {
          setStatus('❌ Database setup failed')
          setLogs(prev => [...prev, `❌ Database error: ${dbResult.error}`])
        }
      } catch (error) {
        setStatus('❌ Setup failed with error')
        setLogs(prev => [...prev, `❌ Unexpected error: ${error}`])
      }
    }

    runSetup()
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Portfolio Complete Setup</h1>
        
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Status: {status}</h2>
          
          <div className="bg-gray-900 rounded-lg p-4 h-96 overflow-y-auto">
            <h3 className="text-lg font-medium mb-3">Setup Logs:</h3>
            {logs.map((log, index) => (
              <div key={index} className="text-sm font-mono mb-2">
                {log}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Database Setup:</h2>
            <ul className="space-y-2 text-gray-300">
              <li>✅ Project categories table</li>
              <li>✅ Projects table</li>
              <li>✅ Contact submissions table</li>
              <li>✅ Newsletter subscribers table</li>
              <li>✅ Sample data inserted</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Storage Setup:</h2>
            <ul className="space-y-2 text-gray-300">
              <li>✅ Portfolio assets bucket</li>
              <li>✅ Profile photos folder</li>
              <li>✅ Logo folder</li>
              <li>✅ Projects folder</li>
              <li>✅ Branding folder</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Next Steps:</h2>
          <div className="space-y-4 text-gray-300">
            <div>
              <h3 className="font-medium text-white">1. Upload Your Photos:</h3>
              <p className="text-sm">Go to Supabase → Storage → portfolio-assets and upload:</p>
              <ul className="text-sm ml-4 mt-2 space-y-1">
                <li>• <strong>profile/your-photo.jpg</strong> - Your profile picture</li>
                <li>• <strong>logo/your-logo.png</strong> - Your logo</li>
                <li>• <strong>projects/</strong> - Project screenshots</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-white">2. Get Photo URLs:</h3>
              <p className="text-sm">After uploading, copy the public URLs and tell me so I can update your code.</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center space-x-4">
          <Link 
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Back to Portfolio
          </Link>
          <Link 
            href="/admin"
            className="inline-block px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
          >
            Go to Admin
          </Link>
        </div>
      </div>
    </div>
  )
}
