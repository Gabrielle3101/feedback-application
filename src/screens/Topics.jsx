import React from 'react';
import Select from 'react-select';

function Topics({ nextStep, updateFormData, formData }) {
  const customStyles = {
  control: (base) => ({
    ...base,
    backgroundColor: '#111',
    borderColor: '#222',
    borderRadius: '6px',
    padding: '5px',
    marginBottom: '20px',
    boxShadow: 'none',
    '&:hover': {
      borderColor: 'hsl(25, 97%, 53%)',
    },
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: 'hsl(25, 97%, 53%)',
    color: '#fff',
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: '#fff',
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: '#fff',
    ':hover': {
      backgroundColor: 'hsl(25, 97%, 53%)',
      color: 'white',
    },
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected ? 'hsl(25, 97%, 53%)' : state.isFocused ? '#222' : '#111',
    color: '#999',
    padding: '10px',
    cursor: 'pointer',
  }),
};


  const options = [
    { value: 'Software Development', label: 'Software Development' },
    { value: 'User Experience', label: 'User Experience' },
    { value: 'Graphic Design', label: 'Graphic Design' }
  ];

  const handleChange = (selectedOptions) => {
    const selectedValues = selectedOptions ? selectedOptions.map(opt => opt.value) : [];
    updateFormData({ topics: selectedValues });
  };

  const handleSubmit = () => {
    nextStep();
  };

  return (
    <div className="container">
      <h1>Which topics are you interested in?</h1>
      <Select
        options={options}
        isMulti
        value={options.filter(opt => formData.topics.includes(opt.value))}
        onChange={handleChange}
        styles={customStyles}
        placeholder="Select topics..."
      />
      <button className="submit" onClick={handleSubmit}>Continue</button>
      <span>Step 2 of 5</span>
    </div>
  );
}

export default Topics;