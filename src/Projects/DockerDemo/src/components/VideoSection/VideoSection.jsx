import VideoCard from '../VideoCard/VideoCard.jsx'
import './VideoSection.css'

function VideoSection({ title, videos, orientation }) {
  const headingId = `${orientation}-title`

  return (
    <section className="video-section" aria-labelledby={headingId}>
      <h2 className="section-title" id={headingId}>
        {title}
      </h2>
      <div className={`video-grid ${orientation}-grid`}>
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} orientation={orientation} />
        ))}
      </div>
    </section>
  )
}

export default VideoSection
