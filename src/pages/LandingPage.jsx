import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroCharacter from '../components/HeroCharacter';
import SignupPanel from '../components/SignupPanel';
import VideoSection from '../components/VideoSection';
import LoginModal from '../components/LoginModal';
import RobotCheckOverlay from '../components/RobotCheckOverlay';
import Footer from '../components/Footer';

function LandingPage() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRobotCheckOpen, setIsRobotCheckOpen] = useState(false);
  const [pendingForm, setPendingForm] = useState(null);

  const siteKey = "0x4AAAAAABuyXK8kuvynvgDv";
  const autoOpenLogin = false;

  useEffect(() => {
    if (autoOpenLogin) {
      setIsLoginModalOpen(true);
    }
  }, []);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const handleFormSubmit = (formData, formType) => {
    setPendingForm({ formData, formType });
    setIsRobotCheckOpen(true);
  };

  const handleRobotCheckComplete = (token) => {
    setIsRobotCheckOpen(false);
    if (pendingForm) {
      console.log('Form submission with token:', { ...pendingForm, token });
      alert(`${pendingForm.formType} submitted successfully! (Demo only)`);
      setPendingForm(null);
    }
  };

  return (
    <>
      <Navbar onLoginClick={openLoginModal} />

      <section className="hero-section">
        <div className="hero-bg" aria-hidden="true"></div>
        <div className="hero-content">
          <HeroCharacter />
          <SignupPanel
            onAlreadyHaveAccount={openLoginModal}
            onFormSubmit={handleFormSubmit}
          />
        </div>
      </section>

      <VideoSection />

      <Footer />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={closeLoginModal}
        onFormSubmit={handleFormSubmit}
      />

      <RobotCheckOverlay
        isOpen={isRobotCheckOpen}
        siteKey={siteKey}
        onComplete={handleRobotCheckComplete}
      />
    </>
  );
}

export default LandingPage;
