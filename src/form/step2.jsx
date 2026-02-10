import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";

function Step2({ formData, updateFormData, nextStep, prevStep }) {
  const [localData, setLocalData] = useState({
    password: formData.password,
    confirmPassword: formData.confirmPassword,
  });

  const handleChange = (e) => {
    setLocalData({ ...localData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (localData.password && localData.confirmPassword && localData.password === localData.confirmPassword) {
      updateFormData(localData);
      nextStep();
    } else {
      alert('Passwords must match and all fields are required!');
    }
  };

  return (
    <div className="form-section">
      <h2 className='text-primary fw-bold mb-4'>Set Password</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="password">
          <Form.Label className='text-primary fw-bold'>Password</Form.Label>
          <Form.Control
            type="password"
            name="password"
            value={localData.password}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Form.Group controlId="confirmPassword">
          <Form.Label className='text-primary fw-bold'>Confirm Password</Form.Label>
          <Form.Control
            type="password"
            name="confirmPassword"
            value={localData.confirmPassword}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Button variant="primary" onClick={prevStep} className="me-2 mt-3 px-4 py-2 fw-bold">
          <FaArrowLeftLong /> Back
        </Button>
        <Button variant="primary" type="submit" className="ms-1 mt-3 px-4 py-2 fw-bold">
          Next <FaArrowRightLong />
        </Button>
      </Form>
    </div>
  );
}

export default Step2;