import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RedirectToUpload() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => {
      navigate('/upload', { replace: true, state: { fromSplash: true } })
    }, 3000)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-sm w-full">
        <div className="mb-4">
          <svg className="mx-auto h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 7v6a4 4 0 004 4h10M12 3v4m0 0l3-3M12 7l-3-3" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Taking you to the operations…</h2>
        <p className="text-sm text-gray-600 mb-4">Preparing the upload page. You will be redirected shortly.</p>
        <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 animate-[progress_3s_linear]" style={{ width: '100%' }} />
        </div>
      </div>
    </div>
  )
}