import { useEffect, useState } from 'react'

function calculateAge(birthDate, takenAt) {
  const birth = new Date(birthDate)
  const taken = new Date(takenAt)
  const days = Math.floor((taken - birth) / (1000 * 60 * 60 * 24))

  if (days < 30) return `${days}天`
  if (days < 365) {
    const months = Math.floor(days / 30)
    return `${months}个月`
  }
  const years = Math.floor(days / 365)
  const months = Math.floor((days % 365) / 30)
  return months > 0 ? `${years}岁${months}个月` : `${years}岁`
}

function groupPhotos(photos, birthDate) {
  const groups = {}

  photos.forEach(photo => {
    const age = calculateAge(birthDate, photo.takenAt)
    const days = Math.floor((new Date(photo.takenAt) - new Date(birthDate)) / (1000 * 60 * 60 * 24))

    let albumName = '日常成长'
    let priority = 0

    // 年龄节点优先
    if (days === 100) {
      albumName = '100天纪念 🎉'
      priority = 1
    } else if (days >= 28 && days <= 32) {
      albumName = '满月时光 🌙'
      priority = 1
    } else if (days >= 360 && days <= 370) {
      albumName = '周岁生日 🎂'
      priority = 1
    } else if (days >= 178 && days <= 185) {
      albumName = '半岁啦 👶'
      priority = 1
    } else if (photo.demoData) {
      // Demo 场景
      const scene = photo.demoData.scene
      if (scene.includes('生日')) {
        albumName = '生日派对 🎂'
        priority = 2
      } else if (scene.includes('睡')) {
        albumName = '安睡时光 😴'
        priority = 3
      } else if (scene.includes('户外') || scene.includes('踏青')) {
        albumName = '户外探险 🌳'
        priority = 3
      } else if (scene.includes('亲子')) {
        albumName = '亲子时刻 💕'
        priority = 2
      } else if (scene.includes('美食') || scene.includes('食')) {
        albumName = '美食时间 🍼'
        priority = 3
      }
    }

    if (!groups[albumName]) {
      groups[albumName] = { name: albumName, photos: [], priority }
    }

    groups[albumName].photos.push({
      ...photo,
      age,
      caption: `${age}的${photo.demoData?.scene || '珍贵瞬间'}`
    })
  })

  // 按优先级和照片数量排序
  return Object.values(groups).sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority
    return b.photos.length - a.photos.length
  })
}

function PhotoCard({ photo }) {
  if (photo.isDemo && photo.demoData) {
    return (
      <div className="card overflow-hidden">
        <div
          className="w-full aspect-square rounded-xl flex flex-col items-center justify-center text-white mb-3"
          style={{ backgroundColor: photo.demoData.color }}
        >
          <div className="text-5xl mb-2">{photo.demoData.emoji}</div>
          <div className="text-sm opacity-90">{photo.demoData.scene}</div>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-800">{photo.caption}</p>
          <p className="text-xs text-gray-500">📅 {photo.takenAt}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden">
      <img
        src={photo.preview}
        alt={photo.caption}
        className="w-full aspect-square object-cover rounded-xl mb-3"
      />
      <div className="space-y-1">
        <p className="text-sm font-medium text-gray-800">{photo.caption}</p>
        <p className="text-xs text-gray-500">📅 {photo.takenAt}</p>
      </div>
    </div>
  )
}

export default function ResultsPage({ babyInfo, photos, albums, setAlbums, onNext, onBack }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      const grouped = groupPhotos(photos, babyInfo.birthDate)
      setAlbums(grouped)
      setIsLoading(false)
    }, 1200)
  }, [photos, babyInfo.birthDate, setAlbums])

  if (isLoading) {
    return (
      <div className="page-container">
        <div className="text-center space-y-4">
          <div className="text-7xl animate-bounce">🤖</div>
          <h2 className="title">AI 正在整理照片...</h2>
          <p className="text-gray-600">识别场景 • 计算年龄 • 智能分组</p>
          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="title">成长相册 ✨</h1>
          <p className="subtitle">
            为 {babyInfo.name} 整理了 {photos.length} 张照片，分成 {albums.length} 个相册
          </p>
        </div>

        <div className="space-y-8">
          {albums.map((album, idx) => (
            <div key={idx} className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-800">{album.name}</h2>
                <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm font-medium">
                  {album.photos.length} 张
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {album.photos.map((photo) => (
                  <PhotoCard key={photo.id} photo={photo} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center pt-4">
          <button onClick={onBack} className="btn-secondary">
            ← 返回
          </button>
          <button onClick={onNext} className="btn-primary">
            生成纪念卡 →
          </button>
        </div>
      </div>
    </div>
  )
}
