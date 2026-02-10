import { FaRegThumbsUp } from "react-icons/fa";

function Review({ formData }) {
  return (
    <div className="form-section">
      <h2 className='text-primary fw-bold mb-4'>Form Review</h2>
      {formData.image && <img src={formData.image} alt="User" className="user-image text-center" />}
      <p className='text-light fw-bold'><strong className='text-primary fw bold'>First Name:</strong> {formData.firstName}</p>
      <p className='text-light fw-bold'><strong className='text-primary fw bold'>Last Name:</strong> {formData.lastName}</p>
      <p className='text-light fw-bold'><strong className='text-primary fw bold'>Email:</strong> {formData.email}</p>
      <p className='text-light fw-bold'><strong className='text-primary fw bold'>Password:</strong> (Hidden for security)</p>
      <p className='text-primary text-center fw-bold my-4 fs-3'>Thank you for registering <FaRegThumbsUp /></p>
    </div>
  );
}

export default Review;