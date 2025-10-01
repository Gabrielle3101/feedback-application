import React, { useState } from 'react';

function Comment({ nextStep, updateFormData, formData }) {
  const [comment, setComment] = useState(formData.comment || '');
  const maxChars = 500;


  const handleChange = (e) => {
    const value = e.target.value;
    setComment(value);
    updateFormData({ comment: e.target.value });
  };

  const handleSubmit = () => {
    nextStep();
  };

  return (
    <div className='container'>
      <h1>Any comments?</h1>
      <textarea
        value={comment}
        onChange={handleChange}
        maxLength={maxChars}
        rows={6}
        placeholder="Type your thoughts here..."
      />
      <p className="char-count" style={{ color: maxChars - comment.length < 100 ? 'red' : '#fff' }}>
        {maxChars - comment.length} characters remaining
      </p>

      <button className="submit" onClick={handleSubmit}>Submit</button>
      <span>Step 4 of 5</span>
    </div>
  );
}

export default Comment
