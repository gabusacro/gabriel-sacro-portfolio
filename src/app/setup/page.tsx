'use client'

import { useEffect, useState } from 'react'
import { setupDatabase } from '@/lib/setupDatabase'

export default function SetupPage() {
  const [status, setStatus] = useState<string>('Initializing...')
  const [logs, setLogs] = useState<string[]>([])

  useEffect(() => {
    const runSetup = async () => {
      try {
        setStatus('Setting up database...')
        setLogs(prev => [...prev, '🚀 Starting database setup...'])
        
        const result = await setupDatabase()
        
        if (result.success) {
          setStatus('✅ Database setup completed successfully!')
          setLogs(prev => [...prev, '🎉 Database setup completed!'])
        } else {
          setStatus('❌ Database setup failed')
          setLogs(prev => [...prev, `❌ Error: ${result.error}`])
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
        <h1 className="text-3xl font-bold mb-8">Portfolio Database Setup</h1>
        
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

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">What This Setup Does:</h2>
          <ul className="space-y-2 text-gray-300">
            <li>✅ Creates project_categories table</li>
            <li>✅ Creates projects table</li>
            <li>✅ Inserts default categories (Full-Stack, Frontend, UI/UX)</li>
            <li>✅ Inserts sample projects</li>
            <li>✅ Sets up proper relationships and indexes</li>
          </ul>
        </div>

        <div className="mt-6 text-center">
          <a 
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  )
}
