import React from 'react'

function Register({ nextStep, updateFormData, formData }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="container">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id='name'
          type="text"
          placeholder='Enter your name'
          required
          value={formData.name}
          className='text-input'
          onChange={(e) => updateFormData({ name: e.target.value })}
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder='Example@gmail.com'
          required
          value={formData.email}
          className='text-input'
          onChange={(e) => updateFormData({ email: e.target.value })}
        />
        <input type="submit" className='submit' value='Continue' />
      </form>
      <span>Step 1 of 5</span>
    </div>
  );
}

export default Register
