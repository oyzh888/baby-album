import { useState } from 'react'
import WelcomePage from './pages/WelcomePage'
import UploadPage from './pages/UploadPage'
import ResultsPage from './pages/ResultsPage'
import ShareCardPage from './pages/ShareCardPage'

function App() {
  const [step, setStep] = useState(1)
  const [babyInfo, setBabyInfo] = useState({ name: '', birthDate: '' })
  const [photos, setPhotos] = useState([])
  const [albums, setAlbums] = useState([])

  const goToStep = (newStep) => setStep(newStep)

  return (
    <div className="min-h-screen">
      {step === 1 && (
        <WelcomePage
          onNext={(info) => {
            setBabyInfo(info)
            setStep(2)
          }}
        />
      )}
      {step === 2 && (
        <UploadPage
          babyInfo={babyInfo}
          onNext={(uploadedPhotos) => {
            setPhotos(uploadedPhotos)
            setStep(3)
          }}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <ResultsPage
          babyInfo={babyInfo}
          photos={photos}
          albums={albums}
          setAlbums={setAlbums}
          onNext={() => setStep(4)}
          onBack={() => setStep(2)}
        />
      )}
      {step === 4 && (
        <ShareCardPage
          babyInfo={babyInfo}
          photos={photos}
          albums={albums}
          onBack={() => setStep(3)}
          onReset={() => {
            setBabyInfo({ name: '', birthDate: '' })
            setPhotos([])
            setAlbums([])
            setStep(1)
          }}
        />
      )}
    </div>
  )
}

export default App
