import { useEffect, useRef } from 'react';

function RobotCheckOverlay({ isOpen, siteKey, onComplete }) {
  const widgetRef = useRef(null);
  const turnstileRenderedRef = useRef(false);

  useEffect(() => {
    if (isOpen && window.turnstile) {
      if (!turnstileRenderedRef.current) {
        window.turnstile.render(widgetRef.current, {
          sitekey: siteKey,
          theme: 'light',
          callback: function(token) {
            onComplete(token);
          },
          'error-callback': function() {
            turnstileRenderedRef.current = false;
          }
        });
        turnstileRenderedRef.current = true;
      } else {
        window.turnstile.reset();
      }
    }
  }, [isOpen, siteKey, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="robot-overlay">
      <div className="robot-card">
        <h6 className="fw-bold text-center mb-1">Just a moment...</h6>
        <p className="text-center text-muted mb-3" style={{fontSize: '13px'}}>
          We need to make sure you're not a robot.
        </p>
        <div className="d-flex justify-content-center">
          <div ref={widgetRef}></div>
        </div>
      </div>
    </div>
  );
}

export default RobotCheckOverlay;
