import { useState, useEffect } from 'react';
import Background from '../components/Background';
import Navbar from '../components/Navbar';
import LandingCenter from '../components/LandingCenter';
import SignupPanel from '../components/SignupPanel';
import VideoFooter from '../components/VideoFooter';
import LoginModal from '../components/LoginModal';
import RobotCheckOverlay from '../components/RobotCheckOverlay';
import CopyrightFooter from '../components/CopyrightFooter';

function LandingPage() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRobotCheckOpen, setIsRobotCheckOpen] = useState(false);
  const [pendingForm, setPendingForm] = useState(null);
  
  // Site configuration
  const siteKey = "0x4AAAAAABuyXK8kuvynvgDv";
  const autoOpenLogin = false;

  useEffect(() => {
    if (autoOpenLogin) {
      setIsLoginModalOpen(true);
    }
  }, []);

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  const handleFormSubmit = (formData, formType) => {
    setPendingForm({ formData, formType });
    setIsRobotCheckOpen(true);
  };

  const handleRobotCheckComplete = (token) => {
    setIsRobotCheckOpen(false);
    
    if (pendingForm) {
      // In a real application, you would submit the form with the token
      console.log('Form submission with token:', {
        ...pendingForm,
        token
      });
      
      // For demo purposes, we'll just log it
      // In production, you would make an API call here
      alert(`${pendingForm.formType} submitted successfully! (Demo only)`);
      setPendingForm(null);
    }
  };

  return (
    <>
      <Background />
      <Navbar onLoginClick={openLoginModal} />
      
      <div className="landing-content">
        <LandingCenter />
        <SignupPanel 
          onAlreadyHaveAccount={openLoginModal}
          onFormSubmit={handleFormSubmit}
        />
      </div>

      <VideoFooter />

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

      <CopyrightFooter />
    </>
  );
}

export default LandingPage;
