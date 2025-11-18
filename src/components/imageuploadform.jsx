import React, { useState, useRef } from 'react';
import { removeBackground } from '@imgly/background-removal';

export default function ImageUploadForm() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [processedUrl, setProcessedUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  // State for operations
  const [removeBg, setRemoveBg] = useState(false);
  const [compression, setCompression] = useState(0.9);
  const [filter, setFilter] = useState('none');
  const [outputFormat, setOutputFormat] = useState('image/png');

  const fileInputRef = useRef(null);

  const OPERATIONS = [
    {
      id: 'bg-removal',
      title: 'Background Removal',
      description: 'Isolate the subject from its background.',
      control: (
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={removeBg} onChange={e => setRemoveBg(e.target.checked)} className="accent-blue-600 w-5 h-5 rounded transition" />
          <span className="text-sm text-gray-700">Enable</span>
        </label>
      ),
    },
    {
      id: 'filter',
      title: 'Filter',
      description: 'Apply a color filter.',
      control: (
        <select
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="none">None</option>
          <option value="grayscale(100%)">Grayscale</option>
          <option value="sepia(100%)">Sepia</option>
          <option value="saturate(1.8) contrast(1.2)">Vivid</option>
        </select>
      ),
    },
    {
      id: 'compression',
      title: 'Compression',
      description: 'Adjust quality for JPEG/WEBP.',
      control: (
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={compression}
            onChange={e => setCompression(parseFloat(e.target.value))}
            className="w-24 accent-blue-600"
          />
          <span className="text-xs font-mono text-gray-600">{(compression * 100).toFixed(0)}%</span>
        </div>
      ),
    },
    {
      id: 'conversion',
      title: 'Output Format',
      description: 'Choose the final file format.',
      control: (
        <select
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          value={outputFormat}
          onChange={e => setOutputFormat(e.target.value)}
        >
          <option value="image/png">PNG</option>
          <option value="image/jpeg">JPEG</option>
          <option value="image/webp">WEBP</option>
        </select>
      ),
    },
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setProcessedUrl('');
      setError('');
    } else {
      setError('Please select a valid image file.');
      setSelectedFile(null);
      setPreviewUrl('');
    }
  };

  const handleProcessClick = async () => {
    if (!selectedFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsProcessing(true);
    setProcessedUrl('');
    setError('');

    try {
      let blob = selectedFile;

      if (removeBg) {
        blob = await removeBackground(blob);
      }

      const image = new window.Image();
      image.src = URL.createObjectURL(blob);
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });

      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');

      if (filter !== 'none') {
        ctx.filter = filter;
      }

      ctx.drawImage(image, 0, 0);

      const dataUrl = canvas.toDataURL(outputFormat, outputFormat !== 'image/png' ? compression : undefined);
      setProcessedUrl(dataUrl);

    } catch (err) {
      setError('An error occurred during processing.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadClick = () => {
    if (!processedUrl) return;
    const link = document.createElement('a');
    link.href = processedUrl;
    const extension = outputFormat.split('/')[1];
    link.download = `processed_image_${Date.now()}.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-8 md:py-12">
      {/* Card Container */}
      <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 flex flex-col gap-8">
        {/* Heading */}
        <div className="text-center mb-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight mb-1">Image Operations</h2>
          <p className="text-sm text-gray-600">Upload, process, and download your image with premium quality.</p>
        </div>

        {/* File Upload */}
        <div
          className="relative border-2 border-dashed border-blue-200 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-600 hover:bg-blue-50 transition"
          onClick={() => fileInputRef.current?.click()}
        >
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          {previewUrl ? (
            <img
              src={processedUrl || previewUrl}
              alt="Preview"
              className="max-h-48 w-auto rounded-xl shadow-md object-contain transition-all duration-300"
            />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <svg width="36" height="36" fill="none" stroke="#2563eb" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 16v-8m0 0l-4 4m4-4l4 4M20 16v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-gray-700 font-medium">Click or drag to upload</span>
              <span className="text-xs text-gray-400">PNG, JPG, WEBP supported</span>
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        {/* Operations */}
        {selectedFile && (
          <div className="flex flex-col gap-5">
            {OPERATIONS.map((op) => (
              <div key={op.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition">
                <div>
                  <h4 className="font-semibold text-gray-900">{op.title}</h4>
                  <p className="text-xs text-gray-500">{op.description}</p>
                </div>
                {op.control}
              </div>
            ))}

            {/* Action Button */}
            {!processedUrl ? (
              <button
                onClick={handleProcessClick}
                disabled={isProcessing}
                className={`w-full py-3 px-4 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow transition ${
                  isProcessing ? 'cursor-not-allowed opacity-70' : ''
                }`}
                style={{ minHeight: '48px' }}
              >
                {isProcessing ? (
                  <span className="inline-block w-6 h-6 border-4 border-blue-300 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-2">
                      <svg width="20" height="20" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M12 16v-8m0 0l-4 4m4-4l4 4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Process Image
                    </span>
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleDownloadClick}
                className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow transition"
                style={{ minHeight: '48px' }}
              >
                <span className="inline-flex items-center gap-2">
                  <svg width="20" height="20" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 16v-8m0 0l-4 4m4-4l4 4M20 16v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Download Image
                </span>
              </button>
            )}
          </div>
        )}

        {/* Result Preview */}
        {processedUrl && (
          <div className="flex flex-col items-center gap-2 mt-4">
            <img
              src={processedUrl}
              alt="Processed Result"
              className="max-h-56 w-auto rounded-xl shadow-lg object-contain border border-gray-200 transition-all duration-300"
            />
            <span className="text-xs text-gray-500">Preview of processed image</span>
          </div>
        )}
      </div>
    </div>
  );
}