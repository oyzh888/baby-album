import { useState, useRef } from 'react'

const DEMO_PHOTOS = [
  { id: 1, scene: '生日派对', color: '#FFB6C1', emoji: '🎂' },
  { id: 2, scene: '日常玩耍', color: '#FFE4B5', emoji: '🧸' },
  { id: 3, scene: '户外踏青', color: '#98FB98', emoji: '🌳' },
  { id: 4, scene: '安睡时光', color: '#B0E0E6', emoji: '😴' },
  { id: 5, scene: '美食时间', color: '#FFDAB9', emoji: '🍼' },
  { id: 6, scene: '亲子时刻', color: '#E6E6FA', emoji: '👨‍👩‍👧' },
  { id: 7, scene: '笑容满面', color: '#FFF0F5', emoji: '😊' },
  { id: 8, scene: '探索世界', color: '#F0E68C', emoji: '🔍' },
]

function DemoPhotoPlaceholder({ photo, index }) {
  return (
    <div
      className="aspect-square rounded-xl flex flex-col items-center justify-center text-white font-medium shadow-md"
      style={{ backgroundColor: photo.color }}
    >
      <div className="text-4xl mb-2">{photo.emoji}</div>
      <div className="text-sm opacity-90">{photo.scene}</div>
    </div>
  )
}

export default function UploadPage({ babyInfo, onNext, onBack }) {
  const [uploadedPhotos, setUploadedPhotos] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
    processFiles(files)
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    processFiles(files)
  }

  const processFiles = (files) => {
    const newPhotos = files.map((file, idx) => ({
      id: Date.now() + idx,
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }))
    setUploadedPhotos(prev => [...prev, ...newPhotos])
  }

  const removePhoto = (id) => {
    setUploadedPhotos(prev => {
      const photo = prev.find(p => p.id === id)
      if (photo?.preview) URL.revokeObjectURL(photo.preview)
      return prev.filter(p => p.id !== id)
    })
  }

  const handleDemo = () => {
    setIsProcessing(true)
    const demoPhotos = DEMO_PHOTOS.map((photo, idx) => ({
      id: Date.now() + idx,
      demoData: photo,
      isDemo: true,
      takenAt: new Date(Date.now() - (DEMO_PHOTOS.length - idx) * 15 * 24 * 60 * 60 * 1000)
        .toISOString().split('T')[0]
    }))
    setTimeout(() => {
      setIsProcessing(false)
      onNext(demoPhotos)
    }, 800)
  }

  const handleContinue = async () => {
    setIsProcessing(true)

    // 模拟上传和处理
    const processedPhotos = uploadedPhotos.map(photo => ({
      ...photo,
      takenAt: new Date().toISOString().split('T')[0],
      uploaded: true
    }))

    setTimeout(() => {
      setIsProcessing(false)
      onNext(processedPhotos)
    }, 1000)
  }

  return (
    <div className="page-container">
      <div className="max-w-3xl w-full space-y-6">
        <div className="text-center">
          <h1 className="title">上传照片</h1>
          <p className="subtitle">
            Hi {babyInfo.name}！拖拽或选择 8-20 张照片
          </p>
        </div>

        <div className="card">
          <div
            className={`border-3 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
              isDragging
                ? 'border-pink-400 bg-pink-50'
                : 'border-gray-300 bg-gray-50/50'
            }`}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <div className="text-6xl mb-4">📸</div>
            <p className="text-lg font-medium text-gray-700 mb-2">
              拖拽照片到这里
            </p>
            <p className="text-sm text-gray-500 mb-4">或者</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary"
            >
              选择文件
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {uploadedPhotos.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-700">
                  已选择 {uploadedPhotos.length} 张照片
                </p>
                <button
                  onClick={() => setUploadedPhotos([])}
                  className="text-sm text-gray-500 hover:text-red-500"
                >
                  清空
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {uploadedPhotos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.preview}
                      alt={photo.name}
                      className="w-full aspect-square object-cover rounded-xl"
                    />
                    <button
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button onClick={onBack} className="btn-secondary flex-1">
            ← 返回
          </button>
          <button
            onClick={handleDemo}
            disabled={isProcessing}
            className="btn-secondary flex-1"
          >
            {isProcessing ? '处理中...' : '🎨 体验 Demo'}
          </button>
          <button
            onClick={handleContinue}
            disabled={uploadedPhotos.length === 0 || isProcessing}
            className="btn-primary flex-1"
          >
            {isProcessing ? '上传中...' : `继续 (${uploadedPhotos.length})`}
          </button>
        </div>
      </div>
    </div>
  )
}
