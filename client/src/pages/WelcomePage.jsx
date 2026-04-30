import { useState } from 'react'

export default function WelcomePage({ onNext }) {
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim() && birthDate) {
      onNext({ name: name.trim(), birthDate })
    }
  }

  return (
    <div className="page-container">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <div className="text-7xl mb-6 animate-bounce">🍼</div>
          <h1 className="title">宝宝成长相册</h1>
          <p className="subtitle">记录每一个珍贵瞬间</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                宝宝的名字 ✨
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入宝宝的名字"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                出生日期 🎂
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="input-field"
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full"
              disabled={!name.trim() || !birthDate}
            >
              开始整理照片 →
            </button>
          </form>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>💝 AI 将自动按年龄和场景整理照片</p>
        </div>
      </div>
    </div>
  )
}
