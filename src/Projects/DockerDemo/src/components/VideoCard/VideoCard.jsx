import { useState } from 'react'
import channelLogo from '../../assets/Logo.jpeg'
import './VideoCard.css'

function ThumbUpIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10v11H3V10h4Zm4.4-7.2c.9 0 1.6.7 1.6 1.6V8h5.2c1.7 0 2.9 1.6 2.4 3.2l-2.2 7.4c-.4 1.4-1.7 2.4-3.2 2.4H9V9.5l2.4-6.7Z" />
    </svg>
  )
}

function ThumbDownIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 14V3h4v11h-4Zm-4.4 7.2c-.9 0-1.6-.7-1.6-1.6V16H5.8c-1.7 0-2.9-1.6-2.4-3.2l2.2-7.4C6 4 7.3 3 8.8 3H15v11.5l-2.4 6.7Z" />
    </svg>
  )
}

function VideoCard({ video, orientation }) {
  const [likeCount, setLikeCount] = useState(0)

  return (
    <article className="video-card">
      <div className={`video-frame ${orientation}`}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <div className="video-details">
        <img
          className="channel-avatar"
          src={channelLogo}
          alt="Aazh Aayvu channel"
        />
        <div className="video-copy">
          <h2>{video.title}</h2>
          <p>Aazh Aayvu</p>
        </div>
      </div>

      <div className="reactions" aria-label={`Reactions for ${video.title}`}>
        <button
          type="button"
          className="reaction-button like-button"
          aria-label={`Like video. ${likeCount} likes`}
          onClick={() => setLikeCount((count) => count + 1)}
        >
          <ThumbUpIcon />
        </button>
        <span className="reaction-count" aria-live="polite">
          {likeCount}
        </span>
        <button
          type="button"
          className="reaction-button"
          aria-label="Dislike video"
        >
          <ThumbDownIcon />
        </button>
      </div>
    </article>
  )
}

export default VideoCard
