import React from 'react';

// It now receives a 'pitchFeedback' prop ('correct', 'incorrect', or 'none')
function FeedbackBar({ pitchFeedback }) {
  return (
    <div id="feedback-bar">
      <div className="feedback-indicator" id="pitch-feedback">
        <p>Chord Accuracy</p>
        {/* The CSS class of the light is now determined by the prop */}
        <div className={`light ${pitchFeedback}`}></div>
      </div>
      <div className="feedback-indicator" id="time-feedback">
        <p>Rhythm Timing</p>
        {/* The rhythm light is not yet implemented */}
        <div className="light"></div>
      </div>
    </div>
  );
}

export default FeedbackBar;