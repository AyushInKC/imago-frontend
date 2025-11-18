import React, { useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import ImageUploadForm from '../components/imageuploadform'
import mockup from '../assets/logo.png'

export default function Upload() {
  const navigate = useNavigate()
  const location = useLocation()
  const fromSplash = !!location.state?.fromSplash

  useEffect(() => {
    // On component mount, check if the page was reloaded
    const perfEntries = performance.getEntriesByType("navigation");
    if (perfEntries[0]?.type === "reload" && !fromSplash) {
      // If it was a reload, redirect to the homepage
      navigate('/', { replace: true });
    }
  }, [navigate, fromSplash]);


  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
<h1 className="text-2xl md:text-3xl font-extrabold text-blue-500">Upload & Process Image</h1>              Upload &amp; Process Image
      
            <p className="mt-1 text-sm text-blue-700 max-w-xl">
              Choose an image and the operations you want — background removal, compression, filters or conversion. Preview and download the result.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-900">
              ← Back to Home
            </Link>
            <img src={mockup} alt="IMAGO" className="h-10 w-10 object-contain rounded-md bg-white/5" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main form column */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6" style={{ color: '#000' }}>
              <h2 className="text-lg font-semibold text-blue-900 mb-2">Step 1 — Select & configure</h2>
              <p className="text-sm text-blue-700 mb-6">Upload an image, pick operations and adjust output quality. Processing runs in your browser (or can be uploaded to your server).</p>

              <div className="text-black">
                <ImageUploadForm />
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <div className="flex-1 bg-white rounded-xl shadow p-4" style={{ color: '#000' }}>
                <h3 className="text-sm font-medium text-blue-900">Recently processed</h3>
                <p className="mt-2 text-sm text-blue-700">No recent uploads in this demo. Processed files will appear here for quick access.</p>
              </div>

              <div className="w-44 bg-white rounded-xl shadow p-4" style={{ color: '#000' }}>
                <h3 className="text-sm font-medium text-blue-900">Export</h3>
                <p className="mt-2 text-sm text-blue-700">Processed image downloads automatically. Use different output formats for web or print.</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="text-sm font-semibold text-blue-900">Operations</h3>
              <ul className="mt-3 space-y-3 text-sm text-blue-700">
                <li className="flex items-start gap-3">
                  <span className="h-8 w-8 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v6a4 4 0 004 4h10" /></svg>
                  </span>
                  <div>
                    <div className="font-medium text-black">Background Removal</div>
                    <div className="text-xs text-blue-600">Transparent PNG output available.</div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="h-8 w-8 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12h18M12 3v18" /></svg>
                  </span>
                  <div>
                    <div className="font-medium text-black">Compression</div>
                    <div className="text-xs text-blue-600">Adjust quality to balance size and fidelity.</div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="h-8 w-8 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M10 12h4M7 18h10" /></svg>
                  </span>
                  <div>
                    <div className="font-medium text-black">Filters</div>
                    <div className="text-xs text-blue-600">Preview presets like Grayscale, Sepia, Vivid.</div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="h-8 w-8 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7l4-4 4 4M16 17l-4 4-4-4" /></svg>
                  </span>
                  <div>
                    <div className="font-medium text-black">Conversion</div>
                    <div className="text-xs text-blue-600">Export to JPEG, PNG or WEBP.</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="text-sm font-semibold text-blue-900">Pro tips</h3>
              <ul className="mt-3 space-y-2 text-sm text-blue-700">
                <li>Use high-quality originals for best results.</li>
                <li>Lower compression for faster upload and smaller files.</li>
                <li>Use PNG when you need transparency.</li>
                <li>Check file size limits before uploading.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}