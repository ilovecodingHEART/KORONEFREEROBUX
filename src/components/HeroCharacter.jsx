import koroneImage from '/img/korone.png';

function HeroCharacter() {
  return (
    <div className="hero-character">
      <img src={koroneImage} alt="Korone" />
      <p className="hero-tagline">Repowering Imagination&#8482;</p>
    </div>
  );
}

export default HeroCharacter;
