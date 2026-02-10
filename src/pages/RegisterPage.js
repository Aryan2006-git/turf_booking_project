// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// function RegisterPage() {
//   const [role, setRole] = useState('user');  // Added role selector
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     try {
//       const endpoint = role === 'admin' ? '/api/admin/register' : '/api/users/register';
//       const res = await axios.post(endpoint, {
//         name,
//         email,
//         password,
//       });
//       console.log('Registered successfully:', res.data);
//       navigate('/'); // Or wherever you want to go after registration
//     } catch (err) {
//       console.error('Registration error:', err);
//       const message = err.response?.data?.msg || 'Something went wrong. Please try again.';
//       alert(message);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1 style={styles.heading}>Create Account</h1>
//         <form onSubmit={handleRegister} style={styles.form}>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             style={{ ...styles.input, marginBottom: 12 }}
//           >
//             <option value="user">Register as User</option>
//             <option value="admin">Register as Turf Owner</option>
//           </select>

//           <input
//             type="text"
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//             style={styles.input}
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={styles.input}
//           />
//           <button type="submit" style={styles.button}>Register</button>
//         </form>
//         <p style={styles.footerText}>
//           Already have an account?{' '}
//           <span style={styles.link} onClick={() => navigate('/')}>Login</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     minHeight: '100vh',
//     background: 'linear-gradient(to bottom right, #d2f8d2, #a5e6a5)',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: '20px',
//   },
//   card: {
//     backgroundColor: '#ffffff',
//     borderRadius: '12px',
//     padding: '30px',
//     maxWidth: '400px',
//     width: '100%',
//     boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
//   },
//   heading: {
//     fontSize: '26px',
//     fontWeight: 'bold',
//     color: '#2e7d32',
//     textAlign: 'center',
//     marginBottom: '20px',
//   },
//   form: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '15px',
//   },
//   input: {
//     padding: '10px 14px',
//     fontSize: '16px',
//     borderRadius: '8px',
//     border: '1px solid #b5d6b5',
//     outline: 'none',
//   },
//   button: {
//     padding: '10px',
//     backgroundColor: '#43a047',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '16px',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//   },
//   footerText: {
//     marginTop: '15px',
//     fontSize: '14px',
//     textAlign: 'center',
//     color: '#2e7d32',
//   },
//   link: {
//     textDecoration: 'underline',
//     cursor: 'pointer',
//     color: '#1b5e20',
//   },
// };

// export default RegisterPage;

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import LocationPicker from '../components/LocationPicker';

// function RegisterPage() {
//   const [role, setRole] = useState('user');
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     // Owner-specific fields
//     contact: '',
//     turfName: '',
//     location: '',
//     startTime: '',
//     endTime: '',
//     rates: '',
//     advance: false,
//     sportsAvailable: '',
//     slotDuration: '1hr',
//     equipment: 'Carry Your Own',
//   });

//   const navigate = useNavigate();
//   const timeOptions = [
//   '5:00 AM', '5:30 AM', '6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM',
//   '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
//   '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
//   '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
//   '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
//   '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
//   '11:00 PM',
// ];


//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const endpoint = role === 'owner' ? '/api/owners/register' : '/api/users/register';
//     const payload = {
//       ...form,
//       sportsAvailable:
//         role === 'owner'
//           ? form.sportsAvailable.split(',').map((s) => s.trim())
//           : undefined,
//     };

//     try {
//       const res = await axios.post(endpoint, payload);
//       console.log('Registered:', res.data);
//       navigate('/');
//     } catch (err) {
//       console.error('Registration error:', err);
//       alert(err.response?.data?.msg || 'Something went wrong.');
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1 style={styles.heading}>Create Account</h1>
//         <form onSubmit={handleSubmit} style={styles.form}>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             style={{ ...styles.input, marginBottom: 12 }}
//           >
//             <option value="user">Register as User</option>
//             <option value="owner">Register as Turf Owner</option>
//           </select>

//           {/* Common Fields */}
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />

//           {/* Owner-Specific Fields */}
//           {role === 'owner' && (
//             <>
//               <input
//                 name="contact"
//                 placeholder="Contact Number"
//                 value={form.contact}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <input
//                 name="turfName"
//                 placeholder="Turf Name"
//                 value={form.turfName}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <div>
//   <label style={{ fontWeight: 'bold', color: '#2e7d32' }}>
//     Pick Turf Location on Map:
//   </label>
//   <LocationPicker
//     onLocationSelect={(locationString) => {
//       setForm((prev) => ({ ...prev, location: locationString }));
//     }}
//   />
// </div>

// <input
//   name="location"
//   placeholder="Or enter address manually (e.g. Shivajinagar, Pune)"
//   value={form.location}
//   onChange={handleChange}
//   required
//   style={styles.input}
// />
// <label style={{ color: '#2e7d32', fontWeight: 'bold' }}>Timings:</label>
// <div style={{ display: 'flex', gap: '10px' }}>
//   <select
//     name="startTime"
//     value={form.startTime}
//     onChange={handleChange}
//     required
//     style={styles.input}
//   >
//     {timeOptions.map((time) => (
//       <option key={time} value={time}>{time}</option>
//     ))}
//   </select>

//   <select
//     name="endTime"
//     value={form.endTime}
//     onChange={handleChange}
//     required
//     style={styles.input}
//   >
//     {timeOptions.map((time) => (
//       <option key={time} value={time}>{time}</option>
//     ))}
//   </select>
// </div>


//               <input
//                 name="rates"
//                 placeholder="Rates (e.g. ₹500/hr)"
//                 value={form.rates}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <label style={{ color: '#2e7d32' }}>
//                 <input
//                   type="checkbox"
//                   name="advance"
//                   checked={form.advance}
//                   onChange={handleChange}
//                 />
//                 {' '}Advance Payment Required
//               </label>
//               <input
//                 name="sportsAvailable"
//                 placeholder="Sports (comma-separated)"
//                 value={form.sportsAvailable}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <select
//                 name="slotDuration"
//                 value={form.slotDuration}
//                 onChange={handleChange}
//                 style={styles.input}
//               >
//                 <option value="1hr">1 Hour Slot</option>
//                 <option value="30min">30 Min Slot</option>
//               </select>
//               <select
//                 name="equipment"
//                 value={form.equipment}
//                 onChange={handleChange}
//                 style={styles.input}
//               >
//                 <option value="Carry Your Own">Carry Your Own</option>
//                 <option value="Provided by Turf">Provided by Turf</option>
//               </select>
//             </>
//           )}

//           <button type="submit" style={styles.button}>Register</button>
//         </form>
//         <p style={styles.footerText}>
//           Already have an account?{' '}
//           <span style={styles.link} onClick={() => navigate('/')}>Login</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     minHeight: '100vh',
//     background: 'linear-gradient(to bottom right, #d2f8d2, #a5e6a5)',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: '20px',
//   },
//   card: {
//     backgroundColor: '#ffffff',
//     borderRadius: '12px',
//     padding: '30px',
//     maxWidth: '500px',
//     width: '100%',
//     boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
//   },
//   heading: {
//     fontSize: '26px',
//     fontWeight: 'bold',
//     color: '#2e7d32',
//     textAlign: 'center',
//     marginBottom: '20px',
//   },
//   form: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '15px',
//   },
//   input: {
//     padding: '10px 14px',
//     fontSize: '16px',
//     borderRadius: '8px',
//     border: '1px solid #b5d6b5',
//     outline: 'none',
//   },
//   button: {
//     padding: '10px',
//     backgroundColor: '#43a047',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '16px',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//   },
//   footerText: {
//     marginTop: '15px',
//     fontSize: '14px',
//     textAlign: 'center',
//     color: '#2e7d32',
//   },
//   link: {
//     textDecoration: 'underline',
//     cursor: 'pointer',
//     color: '#1b5e20',
//   },
// };

// export default RegisterPage;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaUser, FaStore, FaUpload, FaTrash, FaMapMarkerAlt, FaClock, FaRupeeSign, FaStar } from 'react-icons/fa';
import LocationPicker from '../components/LocationPicker';
const API_BASE_URL = process.env.REACT_APP_API_URL;

function RegisterPage() {
  const [role, setRole] = useState('user');
  const [uploadedImages, setUploadedImages] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    // Owner-specific fields
    contact: '',
    turfName: '',
    location: '',
    startTime: '',
    endTime: '',
    rates: '',
    advance: false,
    sportsAvailable: '',
    slotDuration: '1hr',
    equipment: 'Carry Your Own',
  });

  const navigate = useNavigate();
  const timeOptions = [
    '5:00 AM', '5:30 AM', '6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM',
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
    '11:00 PM',
  ];

  const sportsOptions = ['Cricket', 'Football', 'Badminton', 'Tennis', 'Basketball', 'Volleyball', 'Pickleball'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (uploadedImages.length + files.length > 5) {
      alert('Maximum 5 images allowed');
      return;
    }

    files.forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImages((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            file,
            preview: event.target.result,
            name: file.name,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (imageId) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== imageId));
  };

  const handleSportToggle = (sport) => {
    const currentSports = form.sportsAvailable.split(',').map(s => s.trim()).filter(s => s);
    const sportIndex = currentSports.indexOf(sport);
    
    let newSports;
    if (sportIndex > -1) {
      newSports = currentSports.filter(s => s !== sport);
    } else {
      newSports = [...currentSports, sport];
    }
    
    setForm(prev => ({
      ...prev,
      sportsAvailable: newSports.join(', ')
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const endpoint = role === 'owner' ? '/api/owners/register' : '/api/users/register';

  try {
    let res;

    if (role === 'owner') {
      // ✅ Use FormData for owner (with image uploads)
      const formData = new FormData();

      // Add all fields
      Object.keys(form).forEach((key) => {
        if (key === 'sportsAvailable') {
          formData.append(key, JSON.stringify(form[key].split(',').map(s => s.trim())));
        } else {
          formData.append(key, form[key]);
        }
      });

      // Add images
      uploadedImages.forEach((img) => {
        formData.append('images', img.file);
      });

      res = await axios.post(`${API_BASE_URL}
${endpoint}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

    } else {
      // ✅ Use plain JSON for users
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
      };

      res = await axios.post(`${API_BASE_URL}${endpoint}`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    // console.log('Registered:', res.data);
    alert('Registration successful!');
    navigate('/');
  } catch (err) {
    console.error('Registration error:', err);
    alert(err.response?.data?.msg || 'Something went wrong.');
  }
};


  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.heading}>🏟️ Join TurfBooker</h1>
          <p style={styles.subheading}>Create your account and start your journey</p>
        </div>

        {/* Role Selection */}
        <div style={styles.roleSection}>
          <div style={styles.roleButtons}>
            <button
              type="button"
              style={styles.roleBtn(role === 'user')}
              onClick={() => setRole('user')}
            >
              <FaUser style={styles.roleIcon} />
              <span>User Account</span>
              <small>Book turfs easily</small>
            </button>
            <button
              type="button"
              style={styles.roleBtn(role === 'owner')}
              onClick={() => setRole('owner')}
            >
              <FaStore style={styles.roleIcon} />
              <span>Turf Owner</span>
              <small>List your turf</small>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Common Fields Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Basic Information</h3>
            <div style={styles.inputGroup}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <input
                type="password"
                name="password"
                placeholder="Create Password"
                value={form.password}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Owner-Specific Fields */}
          {role === 'owner' && (
            <>
              {/* Turf Details Section */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Turf Details</h3>
                <div style={styles.inputGroup}>
                  <input
                    name="contact"
                    placeholder="Contact Number"
                    value={form.contact}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                  <input
                    name="turfName"
                    placeholder="Turf Name (e.g., Green Valley Sports Arena)"
                    value={form.turfName}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
              </div>

              {/* Location Section */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>
                  <FaMapMarkerAlt style={styles.sectionIcon} />
                  Location
                </h3>
                <div style={styles.locationSection}>
                  <label style={styles.label}>
                    Pick Turf Location on Map:
                  </label>
                  <div style={styles.locationPicker}>
                    <LocationPicker
                      onLocationSelect={(locationString) => {
                        setForm((prev) => ({ ...prev, location: locationString }));
                      }}
                    />
                  </div>
                  <input
                    name="location"
                    placeholder="Or enter address manually (e.g. Shivajinagar, Pune)"
                    value={form.location}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
              </div>

              {/* Timings & Rates Section */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>
                  <FaClock style={styles.sectionIcon} />
                  Timings & Rates
                </h3>
                <div style={styles.timingSection}>
                  <label style={styles.label}>Operating Hours:</label>
                  <div style={styles.timeInputs}>
                    <div style={styles.timeGroup}>
                      <label style={styles.timeLabel}>From:</label>
                      <select
                        name="startTime"
                        value={form.startTime}
                        onChange={handleChange}
                        required
                        style={styles.timeSelect}
                      >
                        <option value="">Select Start Time</option>
                        {timeOptions.map((time) => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                    <div style={styles.timeGroup}>
                      <label style={styles.timeLabel}>To:</label>
                      <select
                        name="endTime"
                        value={form.endTime}
                        onChange={handleChange}
                        required
                        style={styles.timeSelect}
                      >
                        <option value="">Select End Time</option>
                        {timeOptions.map((time) => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div style={styles.ratesSection}>
                  <div style={styles.rateInput}>
                    <FaRupeeSign style={styles.rateIcon} />
                    <input
                      name="rates"
                      placeholder="Hourly Rate (e.g., 500)"
                      value={form.rates}
                      onChange={handleChange}
                      required
                      style={styles.rateField}
                    />
                    <span style={styles.rateUnit}>/hour</span>
                  </div>
                </div>
              </div>

              {/* Sports & Equipment Section */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Sports & Facilities</h3>
                
                <div style={styles.sportsSection}>
                  <label style={styles.label}>Available Sports:</label>
                  <div style={styles.sportsGrid}>
                    {sportsOptions.map((sport) => {
                      const isSelected = form.sportsAvailable.split(',').map(s => s.trim()).includes(sport);
                      return (
                        <button
                          key={sport}
                          type="button"
                          style={styles.sportBtn(isSelected)}
                          onClick={() => handleSportToggle(sport)}
                        >
                          {sport}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={styles.facilitiesGrid}>
                  <div style={styles.facilityGroup}>
                    <label style={styles.label}>Slot Duration:</label>
                    <select
                      name="slotDuration"
                      value={form.slotDuration}
                      onChange={handleChange}
                      style={styles.facilitySelect}
                    >
                      <option value="1hr">1 Hour Slot</option>
                      <option value="30min">30 Min Slot</option>
                    </select>
                  </div>

                  <div style={styles.facilityGroup}>
                    <label style={styles.label}>Equipment:</label>
                    <select
                      name="equipment"
                      value={form.equipment}
                      onChange={handleChange}
                      style={styles.facilitySelect}
                    >
                      <option value="Carry Your Own">Carry Your Own</option>
                      <option value="Provided by Turf">Provided by Turf</option>
                    </select>
                  </div>
                </div>

                <div style={styles.checkboxSection}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      name="advance"
                      checked={form.advance}
                      onChange={handleChange}
                      style={styles.checkbox}
                    />
                    <span style={styles.checkboxText}>Advance Payment Required</span>
                  </label>
                </div>
              </div>

              {/* Image Upload Section */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>
                  <FaUpload style={styles.sectionIcon} />
                  Turf Images
                </h3>
                <div style={styles.uploadSection}>
                  <div style={styles.uploadArea}>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={styles.fileInput}
                      id="imageUpload"
                    />
                    <label htmlFor="imageUpload" style={styles.uploadLabel}>
                      <FaUpload style={styles.uploadIcon} />
                      <span style={styles.uploadText}>
                        Click to upload images
                      </span>
                      <small style={styles.uploadSubtext}>
                        Max 5 images, 5MB each
                      </small>
                    </label>
                  </div>

                  {uploadedImages.length > 0 && (
                    <div style={styles.imagePreview}>
                      <h4 style={styles.previewTitle}>Uploaded Images ({uploadedImages.length}/5)</h4>
                      <div style={styles.imageGrid}>
                        {uploadedImages.map((image) => (
                          <div key={image.id} style={styles.imageCard}>
                            <img
                              src={image.preview}
                              alt={image.name}
                              style={styles.previewImage}
                            />
                            <button
                              type="button"
                              style={styles.removeBtn}
                              onClick={() => removeImage(image.id)}
                            >
                              <FaTrash />
                            </button>
                            <p style={styles.imageName}>{image.name}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          <button type="submit" style={styles.submitButton}>
            <FaStar style={styles.submitIcon} />
            {role === 'owner' ? 'Register My Turf' : 'Create Account'}
          </button>
        </form>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            Already have an account?{' '}
            <span style={styles.link} onClick={() => navigate('/')}>
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #2d5a27 0%, #4a7c59 25%, #81c784 50%, #a5d6a7 75%, #c8e6c9 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '25px',
    padding: '40px',
    maxWidth: '700px',
    width: '100%',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
    border: '1px solid #e8f5e8',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  heading: {
    fontSize: '32px',
    fontWeight: '800',
    margin: 0,
    background: 'linear-gradient(45deg, #2e7d32, #4caf50)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subheading: {
    fontSize: '16px',
    color: '#666',
    marginTop: '8px',
    margin: 0,
  },
  roleSection: {
    marginBottom: '30px',
  },
  roleButtons: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
  },
  roleBtn: (isActive) => ({
    padding: '20px',
    borderRadius: '15px',
    border: `2px solid ${isActive ? '#4caf50' : '#e0e0e0'}`,
    backgroundColor: isActive ? '#f1f8e9' : '#ffffff',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    boxShadow: isActive ? '0 4px 15px rgba(76, 175, 80, 0.2)' : '0 2px 8px rgba(0,0,0,0.1)',
  }),
  roleIcon: {
    fontSize: '24px',
    color: '#4caf50',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  section: {
    backgroundColor: '#f8fcf8',
    padding: '25px',
    borderRadius: '15px',
    border: '1px solid #e8f5e8',
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#2e7d32',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  sectionIcon: {
    fontSize: '18px',
    color: '#4caf50',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '15px 20px',
    fontSize: '16px',
    borderRadius: '12px',
    border: '2px solid #e8f5e8',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    backgroundColor: '#ffffff',
    '&:focus': {
      borderColor: '#4caf50',
    },
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: '8px',
    display: 'block',
  },
  locationSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  locationPicker: {
    borderRadius: '12px',
    overflow: 'hidden',
    border: '2px solid #e8f5e8',
  },
  timingSection: {
    marginBottom: '20px',
  },
  timeInputs: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
  },
  timeGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  timeLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  },
  timeSelect: {
    padding: '12px 15px',
    borderRadius: '10px',
    border: '2px solid #e8f5e8',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    color: '#333',
    cursor: 'pointer',
    outline: 'none',
  },
  ratesSection: {
    marginTop: '20px',
  },
  rateInput: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '2px solid #e8f5e8',
    padding: '5px 15px',
  },
  rateIcon: {
    fontSize: '18px',
    color: '#4caf50',
    marginRight: '10px',
  },
  rateField: {
    flex: 1,
    padding: '15px 10px',
    border: 'none',
    outline: 'none',
    fontSize: '16px',
  },
  rateUnit: {
    fontSize: '14px',
    color: '#666',
    fontWeight: '600',
  },
  sportsSection: {
    marginBottom: '20px',
  },
  sportsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: '10px',
  },
  sportBtn: (isSelected) => ({
    padding: '12px 16px',
    borderRadius: '10px',
    border: `2px solid ${isSelected ? '#4caf50' : '#e0e0e0'}`,
    backgroundColor: isSelected ? '#4caf50' : '#ffffff',
    color: isSelected ? '#ffffff' : '#333',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    textAlign: 'center',
  }),
  facilitiesGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '20px',
  },
  facilityGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  facilitySelect: {
    padding: '12px 15px',
    borderRadius: '10px',
    border: '2px solid #e8f5e8',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
    outline: 'none',
  },
  checkboxSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    accentColor: '#4caf50',
  },
  checkboxText: {
    fontSize: '16px',
    color: '#333',
    fontWeight: '500',
  },
  uploadSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  uploadArea: {
    position: 'relative',
  },
  fileInput: {
    display: 'none',
  },
  uploadLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    border: '2px dashed #4caf50',
    borderRadius: '15px',
    backgroundColor: '#f8fcf8',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    gap: '10px',
    '&:hover': {
      backgroundColor: '#f1f8e9',
      borderColor: '#2e7d32',
    },
  },
  uploadIcon: {
    fontSize: '32px',
    color: '#4caf50',
  },
  uploadText: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2e7d32',
  },
  uploadSubtext: {
    fontSize: '14px',
    color: '#666',
  },
  imagePreview: {
    marginTop: '20px',
  },
  previewTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: '15px',
  },
  imageGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px',
  },
  imageCard: {
    position: 'relative',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '10px',
    border: '2px solid #e8f5e8',
    textAlign: 'center',
  },
  previewImage: {
    width: '100%',
    height: '120px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '8px',
  },
  removeBtn: {
    position: 'absolute',
    top: '5px',
    right: '5px',
    backgroundColor: '#ff5722',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '25px',
    height: '25px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
  },
  imageName: {
    fontSize: '12px',
    color: '#666',
    margin: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  submitButton: {
    padding: '18px 30px',
    backgroundColor: '#4caf50',
    color: '#ffffff',
    border: 'none',
    borderRadius: '15px',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
    '&:hover': {
      backgroundColor: '#2e7d32',
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 20px rgba(76, 175, 80, 0.4)',
    },
  },
  submitIcon: {
    fontSize: '18px',
  },
  footer: {
    textAlign: 'center',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '1px solid #e8f5e8',
  },
  footerText: {
    fontSize: '16px',
    color: '#666',
    margin: 0,
  },
  link: {
    color: '#4caf50',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'none',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
};

export default RegisterPage;