// import React, { useState } from "react";
// import "../../Css/BookingAppointmnet.css";
// import { DatePicker, Empty } from "antd";
// import moment from "moment";
// import dayjs from "dayjs";
// import { getProfile, getToken } from "../../services/localStorageServices";
// import { get } from "../../services/userAuthAPI";
// import { useEffect } from "react";
// import { message } from "antd";

// const BookingAppointmnet = ({
//   selectedDate,
//   setSelectedDate,
//   selectedSlot,
//   setSelectedSlot,
// }) => {
//   const [timeSlots, setTimeSlots] = useState([]);
//   const { profile } = getProfile();
//   const { access_token } = getToken();

//   // Callback for when the date is changed
//   const onChange = (date) => {
//     setSelectedDate(date);
//     getSlots(date);
//   };

//   // Disable dates before today
//   const disabledDate = (current) => {
//     return current && current < moment().startOf("day");
//   };

//   // Handle slot selection
//   const handleSlotSelect = (slot) => {
//     setSelectedSlot(slot);
//   };

//   const getSlots = async (date) => {
//     try {
//       const header = {
//         Authorization: `Bearer ${access_token}`,
//       };
//       const resp = await get(
//         `/slots/${moment(new Date(date)).format("dddd")}?type=${
//           profile.gender
//         }&date=${moment(new Date(date)).format("YYYY-MM-DD")}`,
//         header
//       );

//       if (resp.message) {
//         message.error(resp.message);
//         setTimeSlots([]);
//       }

//       if (resp) {
//         setTimeSlots(resp.data);
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     const dbounce = setTimeout(() => {
//       getSlots(selectedDate);
//     }, 300);

//     return () => {
//       clearTimeout(dbounce);
//     };
//   }, [selectedDate]);

//   return (
//     <div className="OrderDetials-con booking-appointment-main-con">
//       <div className="OrderDetials-billing-personal-details-con">
//         <div className="OrderDetials-billing-personal-details">
//           <h2>Select Appointment Date</h2>
//           <div className="appointment-booking-details-main-con">
//             <div className="appointment-booking-datepicker-details-main-con">
//               <div className="appointment-booking-datepicker-main-con">
//                 <DatePicker
//                   value={selectedDate}
//                   onChange={onChange}
//                   disabledDate={disabledDate}
//                   format={"DD-MM-YYYY"}
//                   style={{ width: "100%", height: "50px" }}
//                 />
//               </div>

//               {profile?.status !== "Black List" && timeSlots.length > 0 ? (
//                 <div className="appointment-booking-time-slot-main-con">
//                   <h3>Select Availabel Time Slots</h3>
//                   <div className="appointment-booking-slot-main-con">
//                     <div className="row">
//                       {timeSlots?.map((slot, index) => (
//                         <div
//                           key={index}
//                           className="col-md-3 col-sm-6"
//                           onClick={() => handleSlotSelect(slot)}
//                           style={{
//                             cursor: "pointer",
//                             padding: "10px",
//                             margin: "5px",
//                             textAlign: "center",
//                             border: "1px solid #ccc",
//                             borderRadius: "4px",
//                             backgroundColor:
//                               selectedSlot === slot ? "#025739" : "#fff",
//                             color: selectedSlot === slot ? "#fff" : "#000",
//                           }}
//                         >
//                           {slot}
//                         </div>
//                       ))}
//                     </div>
//                     {/* <div className="slot-booking-btn-main">
//                       <button>Book Now</button>
//                     </div> */}
//                   </div>
//                 </div>
//               ) : (
//                 <Empty description={<strong>No Slots Available</strong>} />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingAppointmnet;
import React, { useState, useEffect } from "react";
import "../../Css/BookingAppointmnet.css";
import { Empty, message } from "antd";

const BookingAppointmnet = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedGender, setSelectedGender] = useState(null); // New gender state
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Mock services
  const mockServices = [
    { id: 1, name: "Haircut", staffName: "Vishal" },
    { id: 2, name: "Beard Trim", staffName: "Rohit" },
    { id: 3, name: "Facial", staffName: "Sneha" },
  ];

  // Mock slots including gender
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

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  useEffect(() => {
    setServices(mockServices);
  }, []);

  // Handle gender selection
  const handleGenderSelect = (gender) => {
    setSelectedGender(gender);
    setSelectedDay(null);
    setTimeSlots([]);
    setSelectedSlot(null);
  };

  const handleServiceSelect = (e) => {
    setSelectedService(e.target.value);
    setSelectedDay(null);
    setTimeSlots([]);
    setSelectedSlot(null);
  };

  const handleDaySelect = (day) => {
    setSelectedDay(day);
    if (selectedService && selectedGender) {
      const slotsForService = mockSlots[selectedService]?.[day]?.[selectedGender] || [];
      setTimeSlots(slotsForService);
      setSelectedSlot(null);
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const handleBookAppointment = () => {
    if (!selectedGender || !selectedService || !selectedDay || !selectedSlot) {
      message.error("Please select gender, service, day, and time slot");
      return;
    }
    alert(
      `Appointment booked!\nGender: ${selectedGender}\nService: ${selectedService}\nDay: ${selectedDay}\nTime: ${selectedSlot}`
    );
  };

  return (
    <div className="booking-form-container" style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#025739" }}>Book Your Appointment</h2>

      {/* Gender Selection */}
      <div className="gender-selection" style={{ marginBottom: "30px" }}>
        <label style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}>Select Gender</label>
        <div style={{ display: "flex", gap: "10px" }}>
          {["male", "female"].map((gender) => (
            <button
              key={gender}
              onClick={() => handleGenderSelect(gender)}
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: selectedGender === gender ? "2px solid #025739" : "1px solid #ccc",
                backgroundColor: selectedGender === gender ? "#025739" : "#fff",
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
      {selectedGender && (
        <div className="service-selection" style={{ marginBottom: "30px" }}>
          <label style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}>Select Service</label>
          <select
            value={selectedService || ""}
            onChange={handleServiceSelect}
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
      )}

      {/* Day Selection */}
      {selectedService && selectedGender && (
        <div className="day-selection" style={{ marginBottom: "30px" }}>
          <label style={{ fontWeight: "bold", marginBottom: "8px", display: "block" }}>Select Day</label>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {daysOfWeek.map((day) => (
              <button
                key={day}
                onClick={() => handleDaySelect(day)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "8px",
                  border: selectedDay === day ? "2px solid #025739" : "1px solid #ccc",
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
      )}

      {/* Time Slots */}
      {selectedService && selectedDay && selectedGender ? (
        timeSlots.length > 0 ? (
          <div className="slot-selection" style={{ marginTop: "20px" }}>
            <h3 style={{ color: "#025739", marginBottom: "15px" }}>Select Available Time Slot</h3>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {timeSlots.map((slot, index) => (
                <div
                  key={index}
                  onClick={() => handleSlotSelect(slot)}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "8px",
                    border: selectedSlot === slot ? "2px solid #025739" : "1px solid #ccc",
                    backgroundColor: selectedSlot === slot ? "#025739" : "#fff",
                    color: selectedSlot === slot ? "#fff" : "#333",
                    cursor: "pointer",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  }}
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Empty description={<strong>No Slots Available for {selectedGender}</strong>} style={{ marginTop: "20px" }} />
        )
      ) : null}

      {/* Book Appointment Button */}
      {selectedGender && selectedService && selectedDay && selectedSlot && (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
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
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#01764c")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#025739")}
          >
            Book Appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingAppointmnet;

