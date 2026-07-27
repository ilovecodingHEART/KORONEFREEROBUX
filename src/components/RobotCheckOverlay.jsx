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
          callback: function (token) {
            onComplete(token);
          },
          'error-callback': function () {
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
        <h6 className="robot-card-title">Just a moment...</h6>
        <p className="robot-card-text">We need to make sure you&rsquo;re not a robot.</p>
        <div className="robot-widget-wrapper">
          <div ref={widgetRef}></div>
        </div>
      </div>
    </div>
  );
}

export default RobotCheckOverlay;
