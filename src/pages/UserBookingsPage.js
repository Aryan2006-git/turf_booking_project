import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API_BASE_URL = process.env.REACT_APP_API_URL;

function UserBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const handleCancel = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        const res = await axios.put(
          `${API_BASE_URL}/api/bookings/cancel/${bookingId}`,  // full URL
          {}, // empty body
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        alert("Booking cancelled!");
        // Update UI
        setBookings(prev =>
          prev.map(b => b._id === bookingId ? { ...b, status: 'cancelled' } : b)
        );
      } catch (err) {
        console.error(err.response?.data || err);
        alert("Failed to cancel booking.");
      }
    }
  }

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get('${API_BASE_URL}/api/bookings/cancel/${bookingId}', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setBookings(response.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError('Failed to load your bookings. Please try again later.');
      }
    };

    fetchBookings();
  }, []);

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      minHeight: '100vh'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      paddingBottom: '1rem',
      borderBottom: '2px solid #e2e8f0'
    },
    title: {
      color: '#2d3748',
      fontSize: '2.5rem',
      fontWeight: '700',
      margin: '0',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    countBadge: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '25px',
      fontSize: '0.9rem',
      fontWeight: '600',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
    },
    errorMessage: {
      background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
      border: '1px solid #f87171',
      borderRadius: '12px',
      padding: '1rem',
      marginBottom: '2rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      boxShadow: '0 4px 12px rgba(248, 113, 113, 0.15)'
    },
    errorText: {
      color: '#dc2626',
      margin: '0',
      fontWeight: '500'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem 2rem',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      marginTop: '2rem'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '1rem'
    },
    emptyTitle: {
      color: '#4a5568',
      fontSize: '1.5rem',
      marginBottom: '0.5rem'
    },
    emptyText: {
      color: '#718096',
      fontSize: '1rem',
      margin: '0'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
      gap: '1.5rem',
      marginTop: '2rem'
    },
    card: {
      background: 'white',
      borderRadius: '16px',
      padding: '1.5rem',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      border: '1px solid #e2e8f0',
      position: 'relative',
      borderTop: '4px solid transparent',
      borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%) 1'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '1rem'
    },
    turfName: {
      color: '#2d3748',
      fontSize: '1.25rem',
      fontWeight: '600',
      margin: '0',
      flex: '1',
      marginRight: '1rem'
    },
    statusBadge: {
      background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    details: {
      marginBottom: '1.5rem'
    },
    detailItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '0.75rem',
      padding: '0.5rem',
      background: '#f7fafc',
      borderRadius: '8px',
      transition: 'background-color 0.2s ease'
    },
    detailIcon: {
      fontSize: '1rem',
      width: '20px',
      textAlign: 'center'
    },
    detailLabel: {
      color: '#718096',
      fontSize: '0.9rem',
      fontWeight: '500',
      minWidth: '50px'
    },
    detailValue: {
      color: '#2d3748',
      fontWeight: '600',
      flex: '1'
    },
    actions: {
      display: 'flex',
      gap: '0.75rem',
      marginTop: '1rem'
    },
    btn: {
      padding: '0.75rem 1rem',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '0.9rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      flex: '1',
      textAlign: 'center'
    },
    btnSecondary: {
      background: '#edf2f7',
      color: '#4a5568',
      border: '1px solid #e2e8f0'
    },
    btnDanger: {
      background: 'linear-gradient(135deg, #fc8181 0%, #f56565 100%)',
      color: 'white'
    }
  };
  

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>My Bookings</h2>
        <div>
          {bookings.length > 0 && (
            <span style={styles.countBadge}>
              {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {error && (
        <div style={styles.errorMessage}>
          <div style={{ fontSize: '1.5rem' }}>⚠️</div>
          <p style={styles.errorText}>{error}</p>
        </div>
      )}

      {bookings.length === 0 && !error ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📅</div>
          <h3 style={styles.emptyTitle}>No bookings found</h3>
          <p style={styles.emptyText}>You haven't made any bookings yet. Start by booking your favorite turf!</p>
        </div>
      ) : (
        <div style={styles.grid}>
          
{bookings
.filter(booking=>booking.status!=='cancelled')
.map((booking) => (
  <div 
    key={booking._id} 
    style={styles.card}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
    }}
  >
    <div style={styles.cardHeader}>
      <h3 style={styles.turfName}>{booking.turfName}</h3>

      {/*  Make badge dynamic */}
      <div
        style={{
          ...styles.statusBadge,
          background: booking.status === 'cancelled'
            ? 'linear-gradient(135deg, #a0aec0 0%, #718096 100%)'
            : styles.statusBadge.background
        }}
      >
        {booking.status === 'cancelled' ? 'Cancelled' : 'Booked'}
      </div>
    </div>

    <div style={styles.details}>
      {}
      <div 
        style={styles.detailItem}
        onMouseEnter={(e) => e.currentTarget.style.background = '#edf2f7'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#f7fafc'}
      >
        <span style={styles.detailIcon}>📅</span>
        <span style={styles.detailLabel}>Date:</span>
        <span style={styles.detailValue}>{booking.date}</span>
      </div>
      <div 
        style={styles.detailItem}
        onMouseEnter={(e) => e.currentTarget.style.background = '#edf2f7'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#f7fafc'}
      >
        <span style={styles.detailIcon}>⏰</span>
        <span style={styles.detailLabel}>Time:</span>
        <span style={styles.detailValue}>{booking.startTime} - {booking.endTime}</span>
      </div>
    </div>

    <div style={styles.actions}>
      <button 
        style={{...styles.btn, ...styles.btnSecondary}}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#e2e8f0';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#edf2f7';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        View Details
      </button>
      
      <button 
        style={{...styles.btn, ...styles.btnDanger}}
        onClick={() => handleCancel(booking._id)} // <-- this is added
        disabled={booking.status === 'cancelled'} // <-- disables if already cancelled
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)';
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(245, 101, 101, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, #fc8181 0%, #f56565 100%)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        Cancel
      </button>
    </div>
  </div>
))}

        </div>
      )}
    </div>
  );
}

export default UserBookingsPage;