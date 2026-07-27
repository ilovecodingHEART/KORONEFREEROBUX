function VideoSection() {
  return (
    <section className="video-section">
      <div className="video-section-inner">
        <p className="video-section-title">Community</p>
        <h2 className="video-section-heading">Join over 70,000 users</h2>
        <video
          className="promo-video"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          onContextMenu={(e) => e.preventDefault()}
        >
          <source src="/UnsecuredContent/KoronePromotionalVideo.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}

export default VideoSection;
