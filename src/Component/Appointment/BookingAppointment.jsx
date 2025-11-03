import React, { useState, useEffect } from "react";
import "../../Css/BookingAppointmnet.css";
import { Empty, message } from "antd";

const BookingAppointmnet = () => {
  const [services, setServices] = useState([]);
  const [selectedGender, setSelectedGender] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);

  // Mock data (replace with API later)
  const mockServices = [
    { id: 1, name: "Haircut", staffName: "Vishal" },
    { id: 2, name: "Beard Trim", staffName: "Rohit" },
    { id: 3, name: "Facial", staffName: "Sneha" },
  ];

  const mockSlots = {
    Haircut: {
      Monday: {
        male: ["10:00 AM", "11:00 AM", "02:00 PM"],
        female: ["09:00 AM", "01:00 PM", "03:00 PM"],
      },
      Tuesday: {
        male: ["09:00 AM", "01:00 PM", "04:00 PM"],
        female: ["10:00 AM", "12:00 PM", "03:00 PM"],
      },
    },
    "Beard Trim": {
      Monday: {
        male: ["10:30 AM", "12:30 PM", "03:00 PM"],
        female: [],
      },
      Tuesday: {
        male: ["11:00 AM", "02:00 PM"],
        female: [],
      },
    },
    Facial: {
      Monday: {
        male: ["09:00 AM", "10:00 AM"],
        female: ["11:00 AM", "01:00 PM", "03:00 PM"],
      },
      Tuesday: {
        male: ["10:00 AM", "12:00 PM"],
        female: ["10:00 AM", "12:00 PM", "03:00 PM"],
      },
    },
  };

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  useEffect(() => {
    setServices(mockServices);
  }, []);

  // Update available slots automatically when user changes any selection
  useEffect(() => {
    if (selectedService && selectedGender && selectedDay) {
      const slotsForService =
        mockSlots[selectedService]?.[selectedDay]?.[selectedGender] || [];
      setTimeSlots(slotsForService);
    } else {
      setTimeSlots([]);
    }
  }, [selectedService, selectedGender, selectedDay]);

  const handleBookAppointment = () => {
    if (!selectedGender || !selectedService || !selectedDay || !selectedSlot) {
      message.error("Please select all fields before booking.");
      return;
    }
    message.success(
      `✅ Appointment booked!\nGender: ${selectedGender}\nService: ${selectedService}\nDay: ${selectedDay}\nTime: ${selectedSlot}`
    );
  };

  return (
    <div
      className="booking-form-container"
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "40px auto",
        boxShadow: "0px 0px 6px 0px #0458385C",
        borderRadius: "10px",
      }}
    >
      <h2
        style={{
          fontFamily: "Marcellus",
          textAlign: "center",
          marginBottom: "30px",
          color: "#025739",
        }}
      >
        Book Your Appointment
      </h2>

      {/* Gender Selection */}
      <div style={{ marginBottom: "30px" }}>
        <label
          style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}
        >
          Select Gender
        </label>
        <div style={{ display: "flex", gap: "10px" }}>
          {["male", "female"].map((gender) => (
            <button
              key={gender}
              onClick={() => setSelectedGender(gender)}
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border:
                  selectedGender === gender
                    ? "2px solid #025739"
                    : "1px solid #ccc",
                backgroundColor:
                  selectedGender === gender ? "#025739" : "#fff",
                color: selectedGender === gender ? "#fff" : "#333",
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                transition: "all 0.2s",
              }}
            >
              {gender.charAt(0).toUpperCase() + gender.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Service Selection */}
      <div style={{ marginBottom: "30px" }}>
        <label
          style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}
        >
          Select Service
        </label>
        <select
          value={selectedService || ""}
          onChange={(e) => setSelectedService(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <option value="" disabled>
            -- Select Service --
          </option>
          {services.map((service) => (
            <option key={service.id} value={service.name}>
              {service.name} by {service.staffName}
            </option>
          ))}
        </select>
      </div>

      {/* Day Selection */}
      <div style={{ marginBottom: "30px" }}>
        <label
          style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}
        >
          Select Day
        </label>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {daysOfWeek.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border:
                  selectedDay === day ? "2px solid #025739" : "1px solid #ccc",
                backgroundColor: selectedDay === day ? "#025739" : "#fff",
                color: selectedDay === day ? "#fff" : "#333",
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                transition: "all 0.2s",
              }}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Time Slot Selection */}
      <div style={{ marginBottom: "30px" }}>
        <label
          style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}
        >
          Select Time Slot
        </label>
        {timeSlots.length > 0 ? (
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {timeSlots.map((slot, index) => (
              <div
                key={index}
                onClick={() => setSelectedSlot(slot)}
                style={{
                  padding: "12px 20px",
                  borderRadius: "8px",
                  border:
                    selectedSlot === slot
                      ? "2px solid #025739"
                      : "1px solid #ccc",
                  backgroundColor:
                    selectedSlot === slot ? "#025739" : "#fff",
                  color: selectedSlot === slot ? "#fff" : "#333",
                  cursor: "pointer",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                }}
              >
                {slot}
              </div>
            ))}
          </div>
        ) : (
          <Empty
            description={
              <strong>No Slots Available — please select service & day</strong>
            }
            style={{ marginTop: "20px" }}
          />
        )}
      </div>

      {/* Book Button */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={handleBookAppointment}
          style={{
            padding: "12px 30px",
            fontSize: "18px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#025739",
            color: "#fff",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#01764c")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#025739")
          }
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default BookingAppointmnet;
