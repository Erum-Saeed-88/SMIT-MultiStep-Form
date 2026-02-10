import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Welcome from './form/welcome';
import Step1 from './form/step1';
import Step2 from './form/step2';
import Step3 from './form/step3';
import Review from './form/review';
import './App.css';

function App() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    image: null,
  });

  const updateFormData = (data) => {
    setFormData({ ...formData, ...data });
  };

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <Container className="d-flex flex-column justify-content-center align-items-center vh-100 text-center form-container">
      {step === 0 && <Welcome nextStep={nextStep} />}
      {step === 1 && <Step1 formData={formData} updateFormData={updateFormData} nextStep={nextStep} />}
      {step === 2 && <Step2 formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />}
      {step === 3 && <Step3 formData={formData} updateFormData={updateFormData} nextStep={nextStep} prevStep={prevStep} />}
      {step === 4 && <Review formData={formData} />}
    </Container>
  );
}

export default App;
