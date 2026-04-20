import { useState } from "react";
import { useParams, useNavigate } from 'react-router-dom'
import { useConvex } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useRequireSubscription } from '../hooks/useRequireSubscription'
import { useTourById } from '../hooks/useConvex'

const BookingForm = ({ tourId: tourIdProp, tourName: tourNameProp, tourPrice: tourPriceProp }) => {
  const convex = useConvex();
  const navigate = useNavigate()
  const params = useParams()
  const { requireSubscription, subscription } = useRequireSubscription()

  const tourId = tourIdProp || params.tourId
  const tour = useTourById(tourId)
  const tourName = tourNameProp || tour?.name || ''
  const tourPrice = typeof tourPriceProp === 'number' ? tourPriceProp : (tour?.price || 0)

  if (!subscription) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 20px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '520px', width: '100%', textAlign: 'center', background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '26px' }}>
          <h2 style={{ fontWeight: 900, fontSize: '1.4rem', marginBottom: '10px', color: '#0f172a' }}>Subscription Required</h2>
          <p style={{ color: '#64748b', marginBottom: '18px', lineHeight: 1.6 }}>
            Please subscribe to continue with booking.
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => requireSubscription()} style={{ padding: '10px 18px', borderRadius: '9999px', border: 'none', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontWeight: 800, cursor: 'pointer' }}>
              Subscribe
            </button>
            <button onClick={() => navigate(-1)} style={{ padding: '10px 18px', borderRadius: '9999px', border: '1px solid #e2e8f0', background: 'white', color: '#0f172a', fontWeight: 700, cursor: 'pointer' }}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    )
  }
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Form data
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    nationality: "",
    passportNumber: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelation: "",

    // Step 2: Travel Info
    preferredDate: "",
    numberOfTravelers: 1,

    // Step 3: Participant Details
    participants: [
      {
        fullName: "",
        dateOfBirth: "",
        nationality: "",
        passportNumber: "",
        dietaryRequirements: "",
        roomPreference: "double",
      },
    ],

    // Step 4: Special Requests
    specialRequests: "",
    dietaryNeeds: "",
    mobilityAssistance: false,
    travelInsurance: false,

    // Step 5: Payment Info
    paymentMethod: "credit_card",
  });

  // Handle personal info input
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle travel info change
  const handleTravelInfoChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "numberOfTravelers" ? parseInt(value) : value,
    }));
  };

  // Handle participant change
  const handleParticipantChange = (index, field, value) => {
    const newParticipants = [...formData.participants];
    newParticipants[index] = {
      ...newParticipants[index],
      [field]: value,
    };
    setFormData((prev) => ({
      ...prev,
      participants: newParticipants,
    }));
  };

  // Add participant
  const addParticipant = () => {
    setFormData((prev) => ({
      ...prev,
      participants: [
        ...prev.participants,
        {
          fullName: "",
          dateOfBirth: "",
          nationality: "",
          passportNumber: "",
          dietaryRequirements: "",
          roomPreference: "double",
        },
      ],
    }));
  };

  // Remove participant
  const removeParticipant = (index) => {
    setFormData((prev) => ({
      ...prev,
      participants: prev.participants.filter((_, i) => i !== index),
    }));
  };

  // Handle special requests change
  const handleSpecialRequestsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Validate step 1
  const validateStep1 = () => {
    if (!formData.customerName.trim()) {
      setError("Please enter your full name");
      return false;
    }
    if (!formData.customerEmail.trim()) {
      setError("Please enter your email address");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!formData.customerPhone.trim()) {
      setError("Please enter your phone number");
      return false;
    }
    setError("");
    return true;
  };

  // Validate step 2
  const validateStep2 = () => {
    if (!formData.preferredDate) {
      setError("Please select a travel date");
      return false;
    }
    if (formData.numberOfTravelers < 1) {
      setError("Please specify the number of travelers");
      return false;
    }
    setError("");
    return true;
  };

  // Validate step 3
  const validateStep3 = () => {
    for (let i = 0; i < formData.participants.length; i++) {
      const p = formData.participants[i];
      if (!p.fullName.trim()) {
        setError(`Please enter full name for participant ${i + 1}`);
        return false;
      }
      if (!p.passportNumber.trim()) {
        setError(`Please enter passport number for participant ${i + 1}`);
        return false;
      }
    }
    setError("");
    return true;
  };

  // Submit booking
  const handleSubmitBooking = async () => {
    if (!validateStep1() || !validateStep2() || !validateStep3()) return;

    setIsLoading(true);
    setError("");

    try {
      // Create main booking
      const bookingResult = await convex.mutation(api.bookingManagement.createBooking, {
        tourId,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        preferredDate: new Date(formData.preferredDate).getTime(),
        numberOfTravelers: formData.numberOfTravelers,
        totalAmount: (tourPrice || 0) * formData.numberOfTravelers,
        depositPercentage: 25,
        paymentMethod: formData.paymentMethod,
        specialRequests: formData.specialRequests,
        dietaryNeeds: formData.dietaryNeeds,
      });

      const { bookingId, bookingReference } = bookingResult;

      // Add participants
      for (const participant of formData.participants) {
        await convex.mutation(api.bookingManagement.addBookingParticipant, {
          bookingId,
          fullName: participant.fullName,
          dateOfBirth: participant.dateOfBirth ? new Date(participant.dateOfBirth).getTime() : undefined,
          nationality: participant.nationality,
          passportNumber: participant.passportNumber,
          dietaryRequirements: participant.dietaryRequirements,
          roomPreference: participant.roomPreference,
        });
      }

      setSuccessMessage(
        `Booking created successfully! Reference: ${bookingReference}. A confirmation email has been sent to ${formData.customerEmail}.`
      );
      setCurrentStep(1);
      resetForm();
    } catch (err) {
      setError(err.message || "Failed to create booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      nationality: "",
      passportNumber: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      emergencyContactRelation: "",
      preferredDate: "",
      numberOfTravelers: 1,
      participants: [
        {
          fullName: "",
          dateOfBirth: "",
          nationality: "",
          passportNumber: "",
          dietaryRequirements: "",
          roomPreference: "double",
        },
      ],
      specialRequests: "",
      dietaryNeeds: "",
      mobilityAssistance: false,
      travelInsurance: false,
      paymentMethod: "credit_card",
    });
  };

  return (
    <div className="booking-form-container" style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Book Your Tour: {tourName}</h1>

      {successMessage && (
        <div
          style={{
            backgroundColor: "#d4edda",
            border: "1px solid #c3e6cb",
            color: "#155724",
            padding: "12px",
            borderRadius: "4px",
            marginBottom: "20px",
          }}
        >
          {successMessage}
        </div>
      )}

      {error && (
        <div
          style={{
            backgroundColor: "#f8d7da",
            border: "1px solid #f5c6cb",
            color: "#721c24",
            padding: "12px",
            borderRadius: "4px",
            marginBottom: "20px",
          }}
        >
          {error}
        </div>
      )}

      {/* Step Indicator */}
      <div style={{ marginBottom: "30px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              style={{
                width: "18%",
                textAlign: "center",
                cursor: step < currentStep ? "pointer" : "default",
              }}
              onClick={() => {
                if (step < currentStep && validateStep1() && validateStep2() && validateStep3()) {
                  setCurrentStep(step);
                }
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: step <= currentStep ? "#007bff" : "#e9ecef",
                  color: step <= currentStep ? "white" : "#6c757d",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 8px",
                  fontWeight: "bold",
                }}
              >
                {step}
              </div>
              <small style={{ color: step <= currentStep ? "#007bff" : "#6c757d" }}>
                {step === 1 && "Personal Info"}
                {step === 2 && "Travel Date"}
                {step === 3 && "Participants"}
                {step === 4 && "Special Requests"}
                {step === 5 && "Review & Pay"}
              </small>
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Personal Information */}
      {currentStep === 1 && (
        <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0 }}>Step 1: Personal Information</h2>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Full Name *</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handlePersonalInfoChange}
              placeholder="Your full name"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Email Address *</label>
            <input
              type="email"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handlePersonalInfoChange}
              placeholder="your@email.com"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Phone Number *</label>
            <input
              type="tel"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handlePersonalInfoChange}
              placeholder="+1 (555) 123-4567"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Nationality</label>
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handlePersonalInfoChange}
              placeholder="Your nationality"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Passport Number</label>
            <input
              type="text"
              name="passportNumber"
              value={formData.passportNumber}
              onChange={handlePersonalInfoChange}
              placeholder="Your passport number"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Emergency Contact Name</label>
            <input
              type="text"
              name="emergencyContactName"
              value={formData.emergencyContactName}
              onChange={handlePersonalInfoChange}
              placeholder="Emergency contact name"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Emergency Contact Phone</label>
            <input
              type="tel"
              name="emergencyContactPhone"
              value={formData.emergencyContactPhone}
              onChange={handlePersonalInfoChange}
              placeholder="Emergency contact phone"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Relationship</label>
            <input
              type="text"
              name="emergencyContactRelation"
              value={formData.emergencyContactRelation}
              onChange={handlePersonalInfoChange}
              placeholder="e.g., Family, Friend"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            onClick={() => {
              if (validateStep1()) {
                setCurrentStep(2);
              }
            }}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Continue to Step 2
          </button>
        </div>
      )}

      {/* Step 2: Travel Date & Number of Travelers */}
      {currentStep === 2 && (
        <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0 }}>Step 2: Travel Date & Travelers</h2>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Preferred Travel Date *</label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleTravelInfoChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Number of Travelers *</label>
            <input
              type="number"
              name="numberOfTravelers"
              min="1"
              max="20"
              value={formData.numberOfTravelers}
              onChange={handleTravelInfoChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ backgroundColor: "#e7f3ff", padding: "15px", borderRadius: "4px", marginBottom: "20px" }}>
            <strong>Estimated Cost:</strong> ${(tourPrice * formData.numberOfTravelers).toFixed(2)}
            <br />
            <small>(Deposit: 25% = ${((tourPrice * formData.numberOfTravelers * 0.25).toFixed(2))})</small>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => setCurrentStep(1)}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Back to Step 1
            </button>
            <button
              onClick={() => {
                if (validateStep2()) {
                  setCurrentStep(3);
                }
              }}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Continue to Step 3
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Participant Details */}
      {currentStep === 3 && (
        <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0 }}>Step 3: Participant Details</h2>

          {formData.participants.map((participant, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                padding: "15px",
                borderRadius: "4px",
                marginBottom: "15px",
                border: "1px solid #dee2e6",
              }}
            >
              <h4 style={{ marginTop: 0 }}>Participant {index + 1}</h4>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Full Name *</label>
                <input
                  type="text"
                  value={participant.fullName}
                  onChange={(e) => handleParticipantChange(index, "fullName", e.target.value)}
                  placeholder="Participant's full name"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "4px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Date of Birth</label>
                <input
                  type="date"
                  value={participant.dateOfBirth}
                  onChange={(e) => handleParticipantChange(index, "dateOfBirth", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "4px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Nationality</label>
                <input
                  type="text"
                  value={participant.nationality}
                  onChange={(e) => handleParticipantChange(index, "nationality", e.target.value)}
                  placeholder="Nationality"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "4px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Passport Number *</label>
                <input
                  type="text"
                  value={participant.passportNumber}
                  onChange={(e) => handleParticipantChange(index, "passportNumber", e.target.value)}
                  placeholder="Passport number"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "4px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Dietary Requirements</label>
                <input
                  type="text"
                  value={participant.dietaryRequirements}
                  onChange={(e) => handleParticipantChange(index, "dietaryRequirements", e.target.value)}
                  placeholder="e.g., Vegetarian, Vegan, Halal"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "4px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Room Preference</label>
                <select
                  value={participant.roomPreference}
                  onChange={(e) => handleParticipantChange(index, "roomPreference", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "4px",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="single">Single</option>
                  <option value="double">Double</option>
                  <option value="twin">Twin</option>
                  <option value="family">Family</option>
                </select>
              </div>

              {index > 0 && (
                <button
                  onClick={() => removeParticipant(index)}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Remove Participant
                </button>
              )}
            </div>
          ))}

          {formData.participants.length < formData.numberOfTravelers && (
            <button
              onClick={addParticipant}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                marginBottom: "15px",
                fontWeight: "bold",
              }}
            >
              + Add Another Participant
            </button>
          )}

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => setCurrentStep(2)}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Back to Step 2
            </button>
            <button
              onClick={() => {
                if (validateStep3()) {
                  setCurrentStep(4);
                }
              }}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Continue to Step 4
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Special Requests */}
      {currentStep === 4 && (
        <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0 }}>Step 4: Special Requests & Preferences</h2>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Special Requests</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleSpecialRequestsChange}
              placeholder="Any special requests or preferences?"
              rows="4"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
                fontFamily: "inherit",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Dietary Needs</label>
            <textarea
              name="dietaryNeeds"
              value={formData.dietaryNeeds}
              onChange={handleSpecialRequestsChange}
              placeholder="Any dietary restrictions or allergies?"
              rows="3"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
                fontFamily: "inherit",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <input
                type="checkbox"
                name="mobilityAssistance"
                checked={formData.mobilityAssistance}
                onChange={handleSpecialRequestsChange}
              />
              <span>I require mobility assistance</span>
            </label>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <input
                type="checkbox"
                name="travelInsurance"
                checked={formData.travelInsurance}
                onChange={handleSpecialRequestsChange}
              />
              <span>Add travel insurance to my booking</span>
            </label>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => setCurrentStep(3)}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Back to Step 3
            </button>
            <button
              onClick={() => setCurrentStep(5)}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Review & Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Review & Payment */}
      {currentStep === 5 && (
        <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0 }}>Step 5: Review & Payment</h2>

          <div style={{ backgroundColor: "white", padding: "15px", borderRadius: "4px", marginBottom: "20px" }}>
            <h3 style={{ marginTop: 0 }}>Booking Summary</h3>

            <div style={{ marginBottom: "10px" }}>
              <strong>Tour:</strong> {tourName}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Travelers:</strong> {formData.numberOfTravelers}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Travel Date:</strong> {new Date(formData.preferredDate).toLocaleDateString()}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Primary Contact:</strong> {formData.customerName}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Email:</strong> {formData.customerEmail}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Phone:</strong> {formData.customerPhone}
            </div>

            <hr />

            <div style={{ marginBottom: "10px" }}>
              <strong>Tour Price (per person):</strong> ${tourPrice.toFixed(2)}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Subtotal ({formData.numberOfTravelers} travelers):</strong> ${(tourPrice * formData.numberOfTravelers).toFixed(2)}
            </div>
            <div
              style={{
                marginBottom: "10px",
                padding: "10px",
                backgroundColor: "#fff3cd",
                borderRadius: "4px",
              }}
            >
              <strong>Deposit Due (25%):</strong> ${((tourPrice * formData.numberOfTravelers * 0.25).toFixed(2))}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Balance Due:</strong> ${((tourPrice * formData.numberOfTravelers * 0.75).toFixed(2))}
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleSpecialRequestsChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
            >
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="paypal">PayPal</option>
            </select>
          </div>

          <div style={{ marginBottom: "20px", padding: "10px", backgroundColor: "#e7f3ff", borderRadius: "4px" }}>
            <small>
              By clicking "Complete Booking", you agree to our terms and conditions. Your booking is not confirmed until payment is received.
            </small>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => setCurrentStep(4)}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Back to Step 4
            </button>
            <button
              onClick={handleSubmitBooking}
              disabled={isLoading}
              style={{
                flex: 1,
                padding: "12px",
                backgroundColor: isLoading ? "#cccccc" : "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "16px",
                cursor: isLoading ? "not-allowed" : "pointer",
                fontWeight: "bold",
              }}
            >
              {isLoading ? "Processing..." : "Complete Booking"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
