import './App.css'
import SiteHeader from './components/SiteHeader/SiteHeader.jsx'
import VideoSection from './components/VideoSection/VideoSection.jsx'

const landscapeVideos = [
  {
    id: 'puxCwnxJ9tc',
    title: 'BFS explained',
  },
  {
    id: 'BJKx00CVDGU',
    title: 'Object oriented programming concepts',
  },
]

const portraitVideos = [
  {
    id: '5-50iaK3uHE',
    title: 'What is a Container?',
  },
   {
    id: '8Dc51K7pN9w',
    title: 'AI harness',
  },
    {
    id: 'KKHDoME2BVo',
    title: 'History of money',
  },
  {
    id: 'xSmMnInh-2M',
    title: 'What is this tiny computer?',
  },
  {
    id: 'bVoXXbpJQsY',
    title: 'How to Design a Good API',
  },
]

function App() {
  return (
    <>
      <SiteHeader />

      <main className="content">
        <div className="page-heading">
          <h1>Latest videos</h1>
          <p>Learn practical software development with Aazh Aayvu.</p>
        </div>

        <VideoSection
          title="Videos"
          videos={landscapeVideos}
          orientation="landscape"
        />
        <VideoSection
          title="Shorts"
          videos={portraitVideos}
          orientation="portrait"
        />
      </main>
    </>
  )
}

export default App
