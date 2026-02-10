// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function OwnerDashboard() {
//   const [owner, setOwner] = useState(null);
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const res = await axios.get('${API_BASE_URL}

//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setOwner(res.data.owner);
//         setBookings(res.data.bookings);
//       } catch (err) {
//         console.error('Error loading dashboard:', err);
//         alert('Session expired or unauthorized.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   if (loading) return <p>Loading...</p>;
//   if (!owner) return <p>Error loading owner data</p>;

//   return (
//     <div style={{ padding: '30px' }}>
//       <h1>Welcome, {owner.name}</h1>

//       <h2>Your Turf: {owner.turfName}</h2>
//       <p><strong>Location:</strong> {owner.location}</p>
//       <p><strong>Timings:</strong> {owner.timings}</p>
//       <p><strong>Rates:</strong> ₹{owner.rates}</p>
//       <p><strong>Slot Duration:</strong> {owner.slotDuration}</p>
//       <p><strong>Sports Available:</strong> {owner.sportsAvailable.join(', ')}</p>
//       <p><strong>Advance Payment Required:</strong> {owner.advance ? 'Yes' : 'No'}</p>

//       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
//         {owner.images && owner.images.length > 0 ? (
//           owner.images.map((img, idx) => (
//             <img key={idx} src={img} alt={`Turf ${idx}`} style={{ width: '200px', borderRadius: '8px' }} />
//           ))
//         ) : (
//           <p>No images uploaded.</p>
//         )}
//       </div>

//       <hr style={{ margin: '30px 0' }} />
//       <h2>Today's Bookings</h2>
//       {bookings.length === 0 ? (
//         <p>No bookings for today.</p>
//       ) : (
//         <ul>
//           {bookings.map((booking, idx) => (
//             <li key={idx}>
//               <strong>{booking.userName || booking.userEmail}</strong> - {booking.date} {booking.startTime} - {booking.endTime}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default OwnerDashboard;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API_BASE_URL = process.env.REACT_APP_API_URL;

function OwnerDashboard() {
  const [owner, setOwner] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_BASE_URL}
/api/owners/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOwner(res.data.owner);
        setBookings(res.data.bookings);
      } catch (err) {
        console.error('Error loading dashboard:', err);
        alert('Session expired or unauthorized.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div style={styles.centered}>Loading...</div>;
  if (!owner) return <div style={styles.centered}>Error loading owner data</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.header}>Welcome, {owner.name}</h1>

        <div style={styles.section}>
  <h2 style={styles.subheading}>{owner.turfName}</h2>
  <p><strong>📍 Location:</strong> {owner.location}</p>
  <p>
    <strong>🕒 Timings:</strong> {owner.startTime} - {owner.endTime}
  </p>
  <p><strong>💰 Rates:</strong> ₹{owner.rates}</p>
  <p><strong>🏅 Sports:</strong> {owner.sportsAvailable.join(', ')}</p>
  <p><strong>💳 Advance Required:</strong> {owner.advance ? 'Yes' : 'No'}</p>
</div>

        <div style={styles.imageGrid}>
          {owner.images && owner.images.length > 0 ? (
            owner.images.map((img, idx) => (
              <img key={idx} src={img} alt={`Turf ${idx}`} style={styles.image} />
            ))
          ) : (
            <p>No images uploaded.</p>
          )}
        </div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.subheading}>📆 Today's Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings for today.</p>
        ) : (
<ul style={styles.bookingList}>
  {bookings.map((booking, idx) => (
    <li key={idx} style={styles.bookingItem}>
      <strong>User:</strong> {booking.user?.name || 'Unknown'}<br />
      <strong>Sport:</strong> {booking.sportName}<br />
      <strong>Date:</strong> {booking.date}<br />
      <strong>Time:</strong> {booking.startTime} - {booking.endTime}<br />
      <strong>Duration:</strong> {booking.duration}<br />
      <strong>Status:</strong> {booking.status}
    </li>
  ))}
</ul>

        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px',
    background: '#f5f5f5',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
    marginBottom: '30px',
  },
  header: {
    fontSize: '30px',
    color: '#2e7d32',
    marginBottom: '20px',
  },
  subheading: {
    fontSize: '22px',
    marginBottom: '15px',
    color: '#388e3c',
  },
  section: {
    marginBottom: '20px',
    fontSize: '16px',
    lineHeight: '1.6',
  },
  imageGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '15px',
  },
  image: {
    width: '180px',
    borderRadius: '10px',
    objectFit: 'cover',
  },
  bookingList: {
    listStyleType: 'none',
    paddingLeft: '0',
  },
  bookingItem: {
    background: '#e8f5e9',
    padding: '10px 15px',
    marginBottom: '8px',
    borderRadius: '8px',
  },
  centered: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '18px',
    color: '#555',
  },
};

export default OwnerDashboard;
