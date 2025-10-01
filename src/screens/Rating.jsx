import React from 'react'

function Rating({ nextStep, updateFormData, formData }) {
  const handleRating = (value) => {
    updateFormData({ rating: value });
  };

  const handleSubmit = () => {
    nextStep();
  };

  return (
    <div className="container">
      <h1>How did we do?</h1>
      <p>
        Please let us know how we did with your support request. All feedback is appreciated 
        to help us improve our offering!
      </p>
      <div className="btns">
        {[1, 2, 3, 4, 5].map(num => (
          <button
            key={num}
            onClick={() => handleRating(num)}
            style={{ backgroundColor: formData.rating === num ? '#ccc' : '' }}
          >
            {num}
          </button>
        ))}
      </div>
      <button className="submit" onClick={handleSubmit}>continue</button>
      <span>Step 3 of 5</span>
    </div>
  );
}

export default Rating
