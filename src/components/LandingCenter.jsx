import koroneImage from '/img/korone.png';

function LandingCenter() {
  return (
    <div className="landing-center text-center px-4">
      <img src={koroneImage} width="350" alt="Korone" />
      <div className="tagline-badge">
        Repowering Imagination&#8482;
      </div>
    </div>
  );
}

export default LandingCenter;
