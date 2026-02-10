import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";

function Step1({ formData, updateFormData, nextStep }) {
  const [localData, setLocalData] = useState({
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
  });

  const handleChange = (e) => {
    setLocalData({ ...localData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (localData.firstName && localData.lastName && localData.email) {
      updateFormData(localData);
      nextStep();
    } else {
      alert('All fields are required!');
    }
  };

  return (
    <div className="form-section">
      <h2 className='text-primary fw-bold mb-4'>Personal Information</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="firstName" className='mb-3'>
          <Form.Label className='text-primary fw-bold'>First Name</Form.Label>
          <Form.Control
            type="text"
            name="firstName"
            value={localData.firstName}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Form.Group controlId="lastName">
          <Form.Label className='text-primary fw-bold'>Last Name</Form.Label>
          <Form.Control
            type="text"
            name="lastName"
            value={localData.lastName}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Form.Group controlId="email">
          <Form.Label className='text-primary fw-bold'>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={localData.email}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit" className='mt-3 px-4 py-2 fw-bold'>
          Next <FaArrowRightLong /> 
        </Button>
      </Form>
    </div>
  );
}

export default Step1;