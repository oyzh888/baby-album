import { useRef, useState, useEffect } from 'react'

function calculateAge(birthDate) {
  const birth = new Date(birthDate)
  const now = new Date()
  const days = Math.floor((now - birth) / (1000 * 60 * 60 * 24))

  if (days < 30) return `${days} 天`
  if (days < 365) {
    const months = Math.floor(days / 30)
    return `${months} 个月`
  }
  const years = Math.floor(days / 365)
  const months = Math.floor((days % 365) / 30)
  return months > 0 ? `${years} 岁 ${months} 个月` : `${years} 岁`
}

function getMilestones(albums) {
  return albums
    .filter(a => a.priority === 1 || a.priority === 2)
    .slice(0, 3)
    .map(a => a.name)
}

export default function ShareCardPage({ babyInfo, photos, albums, onBack, onReset }) {
  const cardRef = useRef(null)
  const [selectedPhotos, setSelectedPhotos] = useState([])

  useEffect(() => {
    // 选择前 6 张照片做拼图
    const featured = photos.slice(0, 6)
    setSelectedPhotos(featured)
  }, [photos])

  const currentAge = calculateAge(babyInfo.birthDate)
  const milestones = getMilestones(albums)

  const handleScreenshot = () => {
    // 提示用户截图
    alert('请使用手机截图功能保存这张成长纪念卡！\n\niPhone: 同时按下侧边键+音量上键\nAndroid: 同时按下电源键+音量下键')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${babyInfo.name}的成长相册`,
        text: `${babyInfo.name}现在${currentAge}啦！`,
      }).catch(() => {})
    } else {
      alert('请截图后分享到社交媒体！')
    }
  }

  return (
    <div className="min-h-screen p-4 sm:p-8 flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full space-y-6">
        <div className="text-center mb-8">
          <h1 className="title">成长纪念卡</h1>
          <p className="subtitle">截图保存，分享给家人朋友 💝</p>
        </div>

        {/* 纪念卡 */}
        <div
          ref={cardRef}
          className="bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 rounded-3xl shadow-2xl p-8 border-4 border-white"
        >
          {/* 标题 */}
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🎉</div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500 mb-2">
              {babyInfo.name} 的成长相册
            </h2>
            <p className="text-lg text-gray-600">
              出生于 {new Date(babyInfo.birthDate).toLocaleDateString('zh-CN')}
            </p>
          </div>

          {/* 当前年龄 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-6 text-center">
            <p className="text-sm text-gray-600 mb-1">现在</p>
            <p className="text-4xl font-bold text-pink-500">{currentAge}</p>
          </div>

          {/* 照片拼图 */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {selectedPhotos.map((photo, idx) => (
              <div key={photo.id} className="aspect-square rounded-xl overflow-hidden shadow-md">
                {photo.isDemo && photo.demoData ? (
                  <div
                    className="w-full h-full flex items-center justify-center text-white text-3xl"
                    style={{ backgroundColor: photo.demoData.color }}
                  >
                    {photo.demoData.emoji}
                  </div>
                ) : (
                  <img
                    src={photo.preview}
                    alt={`照片 ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>

          {/* 里程碑 */}
          {milestones.length > 0 && (
            <div className="bg-gradient-to-r from-pink-100 to-orange-100 rounded-2xl p-5 mb-6">
              <p className="text-sm font-medium text-gray-700 mb-3">📍 重要时刻</p>
              <div className="space-y-2">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <span className="text-pink-500">✨</span>
                    <span className="text-sm">{milestone}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 统计 */}
          <div className="flex justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-pink-500">{photos.length}</p>
              <p className="text-xs text-gray-600">张照片</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-500">{albums.length}</p>
              <p className="text-xs text-gray-600">个相册</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-rose-500">
                {Math.floor((new Date() - new Date(babyInfo.birthDate)) / (1000 * 60 * 60 * 24))}
              </p>
              <p className="text-xs text-gray-600">天成长</p>
            </div>
          </div>

          {/* 底部标签 */}
          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              🍼 宝宝成长相册 · AI 智能整理
            </p>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="space-y-3">
          <div className="flex gap-3">
            <button onClick={handleScreenshot} className="btn-primary flex-1">
              📸 截图保存
            </button>
            <button onClick={handleShare} className="btn-secondary flex-1">
              💌 分享
            </button>
          </div>

          <div className="flex gap-3">
            <button onClick={onBack} className="btn-secondary flex-1">
              ← 返回相册
            </button>
            <button onClick={onReset} className="btn-secondary flex-1">
              🔄 重新开始
            </button>
          </div>
        </div>

        {/* 提示 */}
        <div className="card text-center">
          <p className="text-sm text-gray-600 mb-2">💡 温馨提示</p>
          <p className="text-xs text-gray-500">
            使用手机截图功能保存这张纪念卡，<br />
            可以分享给家人朋友或保存到相册！
          </p>
        </div>
      </div>
    </div>
  )
}
