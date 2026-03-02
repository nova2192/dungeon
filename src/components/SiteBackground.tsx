function SiteBackground() {
  return (
    <div className="background-stack" aria-hidden="true">
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        src="https://cdn.coverr.co/videos/coverr-forest-river-1579/1080p.mp4"
      />
      <div className="bg-overlay" />
    </div>
  )
}

export default SiteBackground
