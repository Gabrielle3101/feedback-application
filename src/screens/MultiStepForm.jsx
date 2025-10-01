import { Routes, Route, useNavigate } from 'react-router-dom';
import Register from './Register';
import Topics from './Topics';
import Rating from './Rating';
import Comment from './Comment';
import Summary from './Summary';
import ProgressBar from '../components/ProgressBar';
import { useState } from 'react';

function MultiStepForm() {
  const navigate = useNavigate();
  const totalSteps = 5;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topics: [],
    rating: null,
    comment: ''
  });

  const updateFormData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const goToStep = (step) => {
    navigate(`/step/${step}`);
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Register nextStep={() => goToStep(2)} updateFormData={updateFormData} formData={formData} />
                <ProgressBar step={1} totalSteps={totalSteps} />
            </>
          }
        />
        <Route
          path="/step/2"
          element={
            <>
              <Topics nextStep={() => goToStep(3)} updateFormData={updateFormData} formData={formData} />
                <ProgressBar step={2} totalSteps={totalSteps} />
            </>
          }
        />
        <Route
          path="/step/3"
          element={
            <>
              <Rating nextStep={() => goToStep(4)} updateFormData={updateFormData} formData={formData} />
                <ProgressBar step={3} totalSteps={totalSteps} />
            </>
          }
        />
        <Route
          path="/step/4"
          element={
            <>
              <Comment nextStep={() => goToStep(5)} updateFormData={updateFormData} formData={formData} />
                <ProgressBar step={4} totalSteps={totalSteps} />
            </>
          }
        />
        <Route
          path="/step/5"
          element={
            <>
              <Summary formData={formData} prevStep={() => goToStep(4)} />
                <ProgressBar step={5} totalSteps={totalSteps} />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default MultiStepForm;