import { Button } from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";
import { SiFormik } from "react-icons/si";

function Welcome({ nextStep }) {
  return (
    <div className="form-section">
      <h1 className='text-primary fw-bold text-center my-4'><SiFormik /> Welcome to Registration Form</h1>
      <p className='fw-bold mt-2 text-light text-center'>This is a multi-step registration form. <br /> Please fill in your details to proceed.</p>
      <Button variant="primary" size='lg' onClick={nextStep} className='py-2 px-4 mx-5 fw-bold registr-btn'>
        Go To Registration <FaArrowRightLong />
      </Button>
    </div>
  );
}

export default Welcome;