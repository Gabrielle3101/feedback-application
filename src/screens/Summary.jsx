import React from 'react'
import { useNavigate } from 'react-router-dom';


function Summary({ formData }) {
    const navigate = useNavigate();

    const goToStepOne = () => {
        navigate('/');
    };
  return (
    <div className='container'>
      <h1>Summary</h1>
      <p className='tags'><span className='title'>Name:</span> {formData.name}</p>
      <p className='tags'><span className='title'>Email:</span> {formData.email}</p>
      <p className='tags'><span className='title'>Topics:</span></p>
      <ul>
        {formData.topics.map((topic, index) => (
          <li key={index}>{topic}</li>
        ))}
      </ul>
      <p className='tags'><span className='title'>Rating:</span> {formData.rating} out of 5</p>
      <p className='tags'><span className='title'>Comment:</span> {formData.comment}</p>
      <p className='tags'>
        We appreciate you taking the time to give a feedback. If you ever need more support, 
        don’t hesitate to get in touch!
      </p>
      <button className='submit' onClick={goToStepOne}>edit my response</button>
      <span>Step 5 of 5</span>
    </div>
  );
}

export default Summary
