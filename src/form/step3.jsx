import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { FaArrowLeftLong } from "react-icons/fa6";

function Step3({ formData, updateFormData, nextStep, prevStep }) {
  const [localImage, setLocalImage] = useState(formData.image);

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setLocalImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (localImage) {
      updateFormData({ image: localImage });
      nextStep();
    } else {
      alert('Image is required!');
    }
  };

  return (
    <div className="form-section">
      <h2 className='text-primary fw-bold mb-4'>Upload Image</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="image">
          <Form.Label className='text-primary fw-bold'>Profile Image</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </Form.Group>
        {localImage && <img src={localImage} alt="Preview" className="user-image mt-3" />}
        <Button variant="primary" onClick={prevStep} className="mx-2 py-2 px-4 fw bold mt-3 fw-bold">
         <FaArrowLeftLong /> Back
        </Button>
        <Button variant="primary" type="submit"className='px-4 py-2 ms-1 mt-3 fw-bold'>
          Submit
        </Button>
      </Form>
    </div>
  );
}

export default Step3;