function VideoFooter() {
  return (
    <div className="video-footer">
      <h2 className="text-white fw-bold mb-3 video-heading">JOIN OVER 70,000 USERS</h2>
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
  );
}

export default VideoFooter;
