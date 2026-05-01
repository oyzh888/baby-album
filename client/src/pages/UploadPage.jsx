import { useState, useRef } from 'react'

// Demo photos with real images and milestone-targeted dates
// birthDate default: 2025-12-01, so we calculate offsets to hit milestones
const DEMO_PHOTOS = [
  { id: 1, scene: '初见世界', img: '/demo/newborn.jpg', daysOffset: 3 },
  { id: 2, scene: '安睡时光', img: '/demo/baby-sleeping.jpg', daysOffset: 15 },
  { id: 3, scene: '满月留念', img: '/demo/baby-smiling.jpg', daysOffset: 30 },
  { id: 4, scene: '亲子时刻', img: '/demo/baby-parent.jpg', daysOffset: 60 },
  { id: 5, scene: '百天纪念', img: '/demo/baby-100days.jpg', daysOffset: 100 },
  { id: 6, scene: '美食初体验', img: '/demo/baby-eating.jpg', daysOffset: 130 },
  { id: 7, scene: '半岁啦', img: '/demo/baby-bath.jpg', daysOffset: 180 },
  { id: 8, scene: '探索世界', img: '/demo/baby-crawling.jpg', daysOffset: 220 },
  { id: 9, scene: '户外踏青', img: '/demo/baby-outdoor.jpg', daysOffset: 280 },
  { id: 10, scene: '家庭合影', img: '/demo/family-portrait.jpg', daysOffset: 320 },
  { id: 11, scene: '生日派对', img: '/demo/baby-birthday.jpg', daysOffset: 365 },
  { id: 12, scene: '快乐玩耍', img: '/demo/baby-playing.jpg', daysOffset: 400 },
]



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
    // Use babyInfo.birthDate or default to 2025-12-01
    const birthDate = babyInfo.birthDate || '2025-12-01'
    const birth = new Date(birthDate)
    const demoPhotos = DEMO_PHOTOS.map((photo) => {
      const taken = new Date(birth)
      taken.setDate(taken.getDate() + photo.daysOffset)
      return {
        id: Date.now() + photo.id,
        isDemo: true,
        preview: photo.img,
        demoData: { scene: photo.scene, img: photo.img },
        takenAt: taken.toISOString().split('T')[0]
      }
    })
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
