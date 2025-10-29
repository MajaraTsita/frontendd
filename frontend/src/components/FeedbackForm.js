import React, { useState } from 'react';
import axios from 'axios';

const FeedbackForm = ({ onFeedbackSubmitted }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    courseCode: '',
    comments: '',
    rating: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }

    if (!formData.courseCode.trim()) {
      newErrors.courseCode = 'Course code is required';
    }

    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await axios.post('https://backendddd-4zee.onrender.com/api/feedback', {
        ...formData,
        rating: parseInt(formData.rating)
      });

      setSubmitMessage({
        type: 'success',
        text: 'Feedback submitted successfully!'
      });

      // Reset form
      setFormData({
        studentName: '',
        courseCode: '',
        comments: '',
        rating: ''
      });

      // Notify parent component
      if (onFeedbackSubmitted) {
        onFeedbackSubmitted();
      }

    } catch (error) {
      console.error('Error submitting feedback:', error);
      setSubmitMessage({
        type: 'danger',
        text: error.response?.data?.error || 'Failed to submit feedback. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title mb-0">Submit Course Feedback</h3>
      </div>
      <div className="card-body">
        {submitMessage && (
          <div className={`alert alert-${submitMessage.type}`}>
            {submitMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName" className="form-label">
              Student Name *
            </label>
            <input
              type="text"
              className={`form-control ${errors.studentName ? 'is-invalid' : ''}`}
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
            {errors.studentName && (
              <div className="invalid-feedback">{errors.studentName}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="courseCode" className="form-label">
              Course Code *
            </label>
            <input
              type="text"
              className={`form-control ${errors.courseCode ? 'is-invalid' : ''}`}
              id="courseCode"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleChange}
              placeholder="e.g., ICT101, BIT201"
            />
            {errors.courseCode && (
              <div className="invalid-feedback">{errors.courseCode}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="rating" className="form-label">
              Rating (1-5) *
            </label>
            <select
              className={`form-control ${errors.rating ? 'is-invalid' : ''}`}
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
            >
              <option value="">Select a rating</option>
              <option value="1">1 - Very Poor</option>
              <option value="2">2 - Poor</option>
              <option value="3">3 - Average</option>
              <option value="4">4 - Good</option>
              <option value="5">5 - Excellent</option>
            </select>
            {errors.rating && (
              <div className="invalid-feedback">{errors.rating}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="comments" className="form-label">
              Comments
            </label>
            <textarea
              className="form-control"
              id="comments"
              name="comments"
              rows="4"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Enter your comments about the course..."
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;