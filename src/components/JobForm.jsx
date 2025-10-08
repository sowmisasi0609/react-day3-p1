import React, { useState } from "react";
import Spinner from "./Spinner";
import "../styles.css";

const JobForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    gender: "",
    dob: "",
    jobRole: "",
    coverLetter: "",
    resume: null,
    techStack: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.mobile) newErrors.mobile = "Mobile number is required";
    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.dob) newErrors.dob = "Date of Birth is required";
    if (!formData.jobRole) newErrors.jobRole = "Job Role is required";
    if (!formData.coverLetter) newErrors.coverLetter = "Cover Letter is required";
    if (!formData.resume) newErrors.resume = "Resume is required";
    if (formData.jobRole === "Developer" && !formData.techStack) {
      newErrors.techStack = "Preferred Tech Stack is required";
    }
    return newErrors;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      setSuccess(false);

      try {
        // Mock API call
        const response = await new Promise((resolve) =>
          setTimeout(() => resolve({ ok: true }), 2000)
        );

        if (response.ok) {
          setLoading(false);
          setSuccess(true);

          // Reset form after success
          setTimeout(() => {
            setFormData({
              fullName: "",
              email: "",
              mobile: "",
              gender: "",
              dob: "",
              jobRole: "",
              coverLetter: "",
              resume: null,
              techStack: ""
            });
            setSuccess(false); // hide success after delay
          }, 3000);
        }
      } catch (err) {
        console.error("Error submitting form:", err);
        setLoading(false);
      }
    }
  };

  return (
    <div className="form-container">
      {loading && <Spinner />}
      {success && (
        <p className="success-msg">✅ Application submitted successfully!</p>
      )}

      {!loading && (
        <form onSubmit={handleSubmit}>
          <h2>Personal Details</h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? "error" : ""}
          />
          {errors.fullName && <p className="error-text">{errors.fullName}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            className={errors.mobile ? "error" : ""}
          />
          {errors.mobile && <p className="error-text">{errors.mobile}</p>}

          <div className="gender-section">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              /> Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              /> Female
            </label>
          </div>
          {errors.gender && <p className="error-text">{errors.gender}</p>}

          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className={errors.dob ? "error" : ""}
          />
          {errors.dob && <p className="error-text">{errors.dob}</p>}

          <h2>Professional Details</h2>

          <select
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
            className={errors.jobRole ? "error" : ""}
          >
            <option value="">Select Job Role</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="PM">Project Manager</option>
          </select>
          {errors.jobRole && <p className="error-text">{errors.jobRole}</p>}

          {formData.jobRole === "Developer" && (
            <>
              <input
                type="text"
                name="techStack"
                placeholder="Preferred Tech Stack"
                value={formData.techStack}
                onChange={handleChange}
                className={errors.techStack ? "error" : ""}
              />
              {errors.techStack && (
                <p className="error-text">{errors.techStack}</p>
              )}
            </>
          )}

          <textarea
            name="coverLetter"
            placeholder="Cover Letter"
            value={formData.coverLetter}
            onChange={handleChange}
            className={errors.coverLetter ? "error" : ""}
          />
          {errors.coverLetter && <p className="error-text">{errors.coverLetter}</p>}

          <input type="file" name="resume" onChange={handleChange} />
          {errors.resume && <p className="error-text">{errors.resume}</p>}
          {formData.resume && <p>📄 {formData.resume.name}</p>}

          <button
            type="submit"
            disabled={
              !formData.fullName ||
              !formData.email ||
              !formData.mobile ||
              !formData.gender ||
              !formData.dob ||
              !formData.jobRole ||
              !formData.coverLetter ||
              !formData.resume ||
              (formData.jobRole === "Developer" && !formData.techStack)
            }
          >
            Submit Application
          </button>
        </form>
      )}
    </div>
  );
};

export default JobForm;

