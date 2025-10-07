import { useState } from "react";
import { Heart, User, Calendar, MapPin, ArrowRight } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../Styles/RegisterPage.css";

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    gender: "",
    dateOfBirth: "",
    timeOfBirth: "",
    placeOfBirth: "",
    height: "",
    religion: "",
    caste: "",
    maritalStatus: "",
    occupation: "",
    horoscope: "",
    fatherName: "",
    fatherOccupation: "",
    motherName: "",
    motherOccupation: "",
    elderBrothers: "",
    elderSisters: "",
    youngerBrothers: "",
    youngerSisters: "",
    familyType: "",
    familyValues: "",
    familyIncome: "",
    city: "",
    state: "",
    country: "India",
    partnerAgeMin: "",
    partnerAgeMax: "",
    partnerLocation: "",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const validateEmail = (email) => email.includes("@") && email.includes(".");

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.firstName &&
          formData.lastName &&
          formData.email &&
          validateEmail(formData.email) &&
          formData.password &&
          formData.confirmPassword &&
          formData.phone &&
          formData.gender
        );
      case 2:
        return (
          formData.dateOfBirth &&
          formData.religion &&
          formData.maritalStatus &&
          formData.occupation &&
          formData.fatherName &&
          formData.fatherOccupation &&
          formData.motherName &&
          formData.motherOccupation &&
          formData.familyType &&
          formData.familyValues
        );
      case 3:
        return (
          formData.city &&
          formData.state &&
          formData.country &&
          formData.partnerLocation
        );
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (!validateStep()) {
      toast.error("Please fill all required fields in this step.");
      return;
    }
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) {
      toast.error("Please fill all required fields.");
      return;
    }
    if (!validateEmail(formData.email)) {
      toast.error("Email must contain '@' and '.'");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    const payload = {
      ...formData,
      dob: formData.dateOfBirth,
      timeOfBirth: formData.timeOfBirth,
      placeOfBirth: formData.placeOfBirth,
      horoscope: formData.horoscope,
    };

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Registration failed");
      }

      toast.success("Registration successful! Redirecting to login...");
      setTimeout(() => {
        window.location.href = "/login?registered=true";
      }, 2000);
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Registration failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <ToastContainer />
      <nav className="navbar">
        <div className="navbar-container">
          <a className="navbar-brand" href="/">
            <Heart size={24} /> PerfectMatch
          </a>
          <div className="navbar-login">
            <span>Already have an account?</span>
            <a href="/login" className="btn-outline-pink">
              Login
            </a>
          </div>
        </div>
      </nav>

      <div className="register-card">
        <div className="progress-steps">
          <div className={`step ${currentStep >= 1 ? "active" : ""}`}>
            <div className="icon">
              <User size={18} />
            </div>
            <small>Basic Info</small>
          </div>
          <div className={`step ${currentStep >= 2 ? "active" : ""}`}>
            <div className="icon">
              <Calendar size={18} />
            </div>
            <small>Personal & Family</small>
          </div>
          <div className={`step ${currentStep >= 3 ? "active" : ""}`}>
            <div className="icon">
              <MapPin size={18} />
            </div>
            <small>Preferences</small>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <h2 className="form-title">Create Your Profile</h2>

          {/* Step 1 */}
          {currentStep === 1 && (
            <div className="form-step">
              <h4>Basic Information</h4>
              <div className="row">
                <div className="col">
                  <label>First Name *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col-full">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      handleInputChange("email", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Password *</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      handleInputChange("password", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Confirm Password *</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      handleInputChange("phone", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Gender *</label>
                  <select
                    value={formData.gender}
                    onChange={(e) =>
                      handleInputChange("gender", e.target.value)
                    }
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <div className="form-step">
              <h4>Personal & Family Details</h4>
              <div className="row">
                <div className="col">
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      handleInputChange("dateOfBirth", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="col">
                  <label>Time of Birth</label>
                  <input
                    type="time"
                    value={formData.timeOfBirth}
                    onChange={(e) =>
                      handleInputChange("timeOfBirth", e.target.value)
                    }
                  />
                </div>

                <div className="col">
                  <label>Place of Birth *</label>
                  <input
                    type="text"
                    value={formData.placeOfBirth}
                    onChange={(e) =>
                      handleInputChange("placeOfBirth", e.target.value)
                    }
                    required
                  />
                </div>

                {/* Height */}
                <div className="col">
                  <label>Height *</label>
                  <input
                    list="heights"
                    value={formData.height}
                    onChange={(e) =>
                      handleInputChange("height", e.target.value)
                    }
                    placeholder="Select or type height"
                    required
                  />
                  <datalist id="heights">
                    {["5'0", "5'2", "5'4", "5'6", "5'8", "6'0"].map((h) => (
                      <option key={h} value={h} />
                    ))}
                  </datalist>
                </div>

                {/* Religion dropdown fixed */}
                <div className="col">
                  <label>Religion *</label>
                  <select
                    value={formData.religion}
                    onChange={(e) =>
                      handleInputChange("religion", e.target.value)
                    }
                    required
                  >
                    <option value="">Select Religion</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Islam">Islam</option>
                    <option value="Christianity">Christianity</option>
                    <option value="Buddhism">Buddhism</option>
                  </select>
                </div>

                <div className="col">
                  <label>Caste</label>
                  <input
                    type="text"
                    value={formData.caste}
                    onChange={(e) => handleInputChange("caste", e.target.value)}
                    placeholder="Optional"
                  />
                </div>

                <div className="col">
                  <label>Marital Status *</label>
                  <select
                    value={formData.maritalStatus}
                    onChange={(e) =>
                      handleInputChange("maritalStatus", e.target.value)
                    }
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="single">Single</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>

                <div className="col">
                  <label>Occupation *</label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) =>
                      handleInputChange("occupation", e.target.value)
                    }
                    required
                  />
                </div>

                {/* Family Details */}
                <div className="col">
                  <label>Father's Name *</label>
                  <input
                    type="text"
                    value={formData.fatherName}
                    onChange={(e) =>
                      handleInputChange("fatherName", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Father's Occupation *</label>
                  <input
                    type="text"
                    value={formData.fatherOccupation}
                    onChange={(e) =>
                      handleInputChange("fatherOccupation", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Mother's Name *</label>
                  <input
                    type="text"
                    value={formData.motherName}
                    onChange={(e) =>
                      handleInputChange("motherName", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Mother's Occupation *</label>
                  <input
                    type="text"
                    value={formData.motherOccupation}
                    onChange={(e) =>
                      handleInputChange("motherOccupation", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="col">
                  <label>Elder Brothers</label>
                  <input
                    type="number"
                    value={formData.elderBrothers}
                    onChange={(e) =>
                      handleInputChange("elderBrothers", e.target.value)
                    }
                    min="0"
                  />
                </div>
                <div className="col">
                  <label>Elder Sisters</label>
                  <input
                    type="number"
                    value={formData.elderSisters}
                    onChange={(e) =>
                      handleInputChange("elderSisters", e.target.value)
                    }
                    min="0"
                  />
                </div>
                <div className="col">
                  <label>Younger Brothers</label>
                  <input
                    type="number"
                    value={formData.youngerBrothers}
                    onChange={(e) =>
                      handleInputChange("youngerBrothers", e.target.value)
                    }
                    min="0"
                  />
                </div>
                <div className="col">
                  <label>Younger Sisters</label>
                  <input
                    type="number"
                    value={formData.youngerSisters}
                    onChange={(e) =>
                      handleInputChange("youngerSisters", e.target.value)
                    }
                    min="0"
                  />
                </div>

                <div className="col">
                  <label>Family Type *</label>
                  <select
                    value={formData.familyType}
                    onChange={(e) =>
                      handleInputChange("familyType", e.target.value)
                    }
                    required
                  >
                    <option value="">Select Family Type</option>
                    <option value="joint">Joint</option>
                    <option value="nuclear">Nuclear</option>
                  </select>
                </div>
                <div className="col">
                  <label>Family Values *</label>
                  <select
                    value={formData.familyValues}
                    onChange={(e) =>
                      handleInputChange("familyValues", e.target.value)
                    }
                    required
                  >
                    <option value="">Select Family Values</option>
                    <option value="traditional">Traditional</option>
                    <option value="moderate">Moderate</option>
                    <option value="liberal">Liberal</option>
                  </select>
                </div>
                <div className="col">
                  <label>Family Income</label>
                  <input
                    type="text"
                    value={formData.familyIncome}
                    onChange={(e) =>
                      handleInputChange("familyIncome", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <div className="form-step">
              <h4>Location & Partner Preferences</h4>
              <div className="row">
                <div className="col">
                  <label>City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) =>
                      handleInputChange("city", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>State *</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) =>
                      handleInputChange("state", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col">
                  <label>Country *</label>
                  <select
                    value={formData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                    required
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                  </select>
                </div>
                <div className="col">
                  <label>Partner Age Min</label>
                  <select
                    value={formData.partnerAgeMin}
                    onChange={(e) =>
                      handleInputChange("partnerAgeMin", e.target.value)
                    }
                  >
                    <option value="">Min Age</option>
                    {Array.from({ length: 25 }, (_, i) => i + 18).map((age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col">
                  <label>Partner Age Max</label>
                  <select
                    value={formData.partnerAgeMax}
                    onChange={(e) =>
                      handleInputChange("partnerAgeMax", e.target.value)
                    }
                  >
                    <option value="">Max Age</option>
                    {Array.from({ length: 25 }, (_, i) => i + 25).map((age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-full">
                  <label>Preferred Partner Location *</label>
                  <input
                    type="text"
                    value={formData.partnerLocation}
                    onChange={(e) =>
                      handleInputChange("partnerLocation", e.target.value)
                    }
                    placeholder="e.g. Same city"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="form-nav">
            {currentStep > 1 && (
              <button
                type="button"
                className="btn-outline-secondary"
                onClick={prevStep}
              >
                Previous
              </button>
            )}
            {currentStep < 3 ? (
              <button type="button" className="btn-pink" onClick={nextStep}>
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button type="submit" className="btn-pink" disabled={loading}>
                {loading ? "Creating..." : "Create Profile"}{" "}
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
