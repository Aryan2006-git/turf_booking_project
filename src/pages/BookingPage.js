import React, { useState, useEffect } from 'react'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaComments, FaMapMarkerAlt, FaClock, FaRupeeSign, FaCalendarAlt, FaSignOutAlt,FaLogOut} from 'react-icons/fa';
import Chat from '../components/Chat';
import jsPDF from "jspdf";

const API_BASE_URL = process.env.REACT_APP_API_URL;

const BookingPage = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlots, setSelectedSlots] = useState({});
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [receiptData, setReceiptData] = useState(null);
  const [processing, setProcessing] = useState(false);

  


  const sportTimeSlots = {
    Cricket: ['6:00 AM', '7:00 AM', '8:00 AM', '5:00 PM', '6:00 PM'],
    Football: ['6:30 AM', '7:30 AM', '8:30 AM', '5:30 PM', '6:30 PM'],
    Pickleball: ['7:00 AM', '8:00 AM', '6:00 PM', '7:00 PM'],
    Badminton: ['6:15 AM', '7:15 AM', '5:15 PM', '6:15 PM', '7:15 PM'],
  };

  const durations = ['30min', '1hr', '1.5hr', '2hr'];

  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  useEffect(() => {
    const fetchTurfs = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/turfs/all-turfs`);

        setTurfs(res.data);
      } catch (err) {
        console.error('Error fetching turfs:', err);
        alert("Could not fetch turf data.");
      } finally {
        setLoading(false);
      }
    };

    fetchTurfs();

    const fetchBookedSlots=async()=>{
      try {
      const res = await axios.get(`${API_BASE_URL}
/api/bookings/booked-slots/${selectedDate}`);
      setBookedSlots(res.data);
    } catch (error) {
      console.error('Error fetching booked slots:', error);
    }
    };
    fetchBookedSlots();

  }, [selectedDate]);

  const isSlotBooked = (turfName, sport, time) => {
    return bookedSlots.some(
      (b) =>
        b.turfName === turfName &&
        b.sportName === sport &&
        b.startTime === time &&
        b.status === 'Booked'
    );
  };

  const handleSlotSelect = (turfName, sport, slot, duration) => {
    setSelectedSlots((prev) => ({
      ...prev,
      [turfName]: {
        ...prev[turfName],
        [sport]: { time: slot, duration },
      },
    }));
  };

  // helper: parse duration strings to hours (supports '30min', '1hr', '1.5hr', '2hr')
const parseDurationToHours = (d) => {
  if (!d) return 0;
  const s = String(d).toLowerCase().trim();
  if (s.includes('min')) {
    const mins = parseInt(s.replace(/\D/g, ''), 10) || 0;
    return mins / 60;
  }
  // '1hr' or '1.5hr' or '1.5 h' etc.
  const num = parseFloat(s.replace(/[^\d.]/g, '')) || 0;
  return num;
};

// helper: get price per hour from turf object (flexible field names)
const getPricePerHourFromTurf = (turf, sport) => {
  if (!turf) return 0;

  // common field names to try (adjust order if your API uses a different field)
  if (typeof turf.rates === 'number' && turf.rates > 0) return turf.rates;
  if (typeof turf.ratePerHour === 'number' && turf.ratePerHour > 0) return turf.ratePerHour;
  if (typeof turf.price === 'number' && turf.price > 0) return turf.price;
  if (typeof turf.turfPrice === 'number' && turf.turfPrice > 0) return turf.turfPrice;

  // nested pricing object e.g. pricing: { Cricket: 500 }
  if (turf.pricing && typeof turf.pricing === 'object') {
    // try sport-specific key (case-insensitive)
    const keys = Object.keys(turf.pricing || {});
    const foundKey = keys.find(k => k.toLowerCase() === String(sport).toLowerCase());
    if (foundKey) return Number(turf.pricing[foundKey]) || 0;
  }

  // fallback: attempt to coerce string numeric fields
  const possible = ['rates', 'ratePerHour', 'price', 'turfPrice'];
  for (const f of possible) {
    if (turf[f] !== undefined && turf[f] !== null) {
      const val = Number(turf[f]);
      if (!Number.isNaN(val)) return val;
    }
  }

  return 0;
};

const handleBooking = async (turfName, sport) => {
  const selected = selectedSlots[turfName]?.[sport];
  if (!selected) return null;

  const turf = turfs.find((t) => t.turfName === turfName);
  if (!turf) {
    alert('Turf not found');
    return null;
  }

  try {
    const token = localStorage.getItem('token');

    // Save booking in backend
    const res = await axios.post(
      `${API_BASE_URL}
/api/bookings`,
      {
        day: new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' }),
        date: selectedDate,
        startTime: selected.time,
        duration: selected.duration,
        turfName,
        sportName: sport,
        ownerId: turf._id,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert(
      `Booking confirmed for ${sport} at ${turfName} on ${selectedDate} at ${selected.time} for ${selected.duration}`
    );

    // --- compute pricing based on turf data ---
    const pricePerHour = getPricePerHourFromTurf(turf, sport);
    const hours = parseDurationToHours(selected.duration);
    const totalAmount = Number((pricePerHour * hours).toFixed(2));

    // return booking info (use backend id if available)
    const bookingId = res?.data?._id || Math.floor(Math.random() * 10000000);
    return {
      bookingId,
      turfName,
      sport,
      date: selectedDate,
      day: new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' }),
      time: selected.time,
      duration: selected.duration,
      ownerId: turf._id,
      // pricing fields
      pricePerHour,
      hours,
      totalAmount,
    };
  } catch (error) {
    console.error('Booking error:', error);
    alert('Failed to book. Try again.');
    return null;
  }
};

const handlePayment = async (turfName, sport) => {
  // prevent double clicks
  if (processing) return;
  setProcessing(true);

  try {
    const bookingInfo = await handleBooking(turfName, sport);
    if (!bookingInfo) {
      setProcessing(false);
      return;
    }

    const receipt = {
      receiptId: Math.floor(Math.random() * 1000000),
      paidOn: new Date().toLocaleString(),
      ...bookingInfo,
    };

    setReceiptData(receipt);

    // small delay to ensure state set (optional)
    setTimeout(() => {
      downloadReceiptPDF();
      setProcessing(false);
    }, 180);
  } catch (err) {
    console.error(err);
    setProcessing(false);
  }
};

// helper: format number as Indian Rupee string
const formatINR = (value) => {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(num);
};

/* Fancy PDF generator: improved layout, header, table-like amount block,
   supports receiptData.logoBase64 (optional). */
const downloadReceiptPDF = () => {
  if (!receiptData) {
    alert('No receipt data. Please complete booking / payment first.');
    return;
  }

  // safe numeric coercion
  const pricePerHour = Number(receiptData.pricePerHour) || 0;
  const hours = Number(receiptData.hours) || 0;
  const totalAmount = Number(receiptData.totalAmount) || pricePerHour * hours || 0;

  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.width;
  const leftMargin = 40;

  // larger header to avoid overlap
  const headerHeight = 110;
  doc.setFillColor(40, 110, 60); // dark green
  doc.rect(0, 0, pageWidth, headerHeight, 'F');

  // Title (left)
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  const titleY = 44; // vertical position inside header
  doc.text('TurfBooker', leftMargin, titleY);

  // Subtitle under title
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Booking Receipt', leftMargin, titleY + 18);

  // Logo (right) - larger and pushed to the right edge
  const logoSize = 70;
  const logoX = pageWidth - leftMargin - logoSize;
  const logoY = 18;
  if (receiptData.logoBase64) {
    try {
      doc.addImage(receiptData.logoBase64, 'JPEG', logoX, logoY, logoSize, logoSize);
    } catch (e) {
      // fallback to placeholder circle
      doc.setFillColor(255, 255, 255);
      doc.circle(logoX + logoSize / 2, logoY + logoSize / 2, logoSize / 2, 'F');
    }
  } else {
    // placeholder circle with initials
    doc.setFillColor(255, 255, 255);
    doc.circle(logoX + logoSize / 2, logoY + logoSize / 2, logoSize / 2, 'F');
    doc.setTextColor(40, 110, 60);
    doc.setFontSize(14);
    const initials = (receiptData.turfName || 'Turf').split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase();
    const initialsWidth = doc.getTextWidth(initials);
    doc.text(initials, logoX + (logoSize / 2) - (initialsWidth / 2), logoY + logoSize / 2 + 5);
    doc.setTextColor(255,255,255); // keep header text color consistent below
  }

  // Meta info (Receipt ID, Paid On) — align to the right but left of logo
  const metaBoxRight = logoX - 12; // keep some gap from logo
  const metaWidth = 260;
  const metaX = Math.max(leftMargin + 200, metaBoxRight - metaWidth); // ensure not on top of title
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  // place labels and values stacked
  doc.text('Receipt ID:', metaX, titleY - 2);
  doc.setFont('helvetica', 'normal');
  doc.text(String(receiptData.receiptId || '-'), metaX + 70, titleY - 2);

  doc.setFont('helvetica', 'bold');
  doc.text('Paid On:', metaX, titleY + 14);
  doc.setFont('helvetica', 'normal');
  // wrap paidOn if too long
  const paidLines = doc.splitTextToSize(String(receiptData.paidOn || '-'), 140);
  doc.text(paidLines, metaX + 70, titleY + 14);

  // start content below header with comfortable spacing
  let y = headerHeight + 18;

  // Booking / Turf details: use splitTextToSize for turfName to avoid overflow
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  // turf name block (left column)
  const leftColX = leftMargin;
  const colGap = 20;
  const rightColX = pageWidth / 2 + colGap;
  const turfNameWidth = rightColX - leftColX - 10;

  const turfNameLines = doc.splitTextToSize(receiptData.turfName || 'Turf', turfNameWidth);
  doc.text(turfNameLines, leftColX, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  // other fields (sport, date, day, time, duration) below turf name
  const detailsStartY = y + (turfNameLines.length * 14) + 8;
  doc.text(`Sport: ${receiptData.sport || '-'}`, leftColX, detailsStartY);
  doc.text(`Date: ${receiptData.date || '-'}`, leftColX, detailsStartY + 16);
  doc.text(`Day: ${receiptData.day || '-'}`, leftColX, detailsStartY + 32);
  doc.text(`Time: ${receiptData.time || '-'}`, leftColX, detailsStartY + 48);
  doc.text(`Duration: ${receiptData.duration || '-'}`, leftColX, detailsStartY + 64);

  // Booking details right column
  doc.setFont('helvetica', 'bold');
  doc.text('Booking Details', rightColX, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`Booking ID: ${receiptData.bookingId || '-'}`, rightColX, y + 18);
  doc.text(`Owner ID: ${receiptData.ownerId || '-'}`, rightColX, y + 34);

  // move y to below details area
  y = Math.max(detailsStartY + 80, y + 90);

  // Amount box
  const boxX = leftMargin;
  const boxW = pageWidth - leftMargin * 2;
  const boxH = 96;
  doc.setDrawColor(200);
  // Use rounded rect if available, otherwise fallback to normal rect
  if (typeof doc.roundedRect === 'function') {
    doc.roundedRect(boxX, y, boxW, boxH, 6, 6);
  } else {
    doc.rect(boxX, y, boxW, boxH);
  }

  // inside the box — labels left, values right-aligned
  const labelX = boxX + 16;
  const valueX = boxX + boxW - 20;
  let innerY = y + 26;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Price per Hour', labelX, innerY);
  doc.setFont('helvetica', 'normal');
  const priceStr = formatINR(pricePerHour);
  doc.text(priceStr, valueX - doc.getTextWidth(priceStr), innerY);

  innerY += 18;
  doc.setFont('helvetica', 'bold');
  doc.text('Hours Booked', labelX, innerY);
  doc.setFont('helvetica', 'normal');
  const hoursStr = String(hours);
  doc.text(hoursStr, valueX - doc.getTextWidth(hoursStr), innerY);

  innerY += 18;
  doc.setFont('helvetica', 'bold');
  doc.text('Total Amount', labelX, innerY);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(40, 110, 60);
  const totalStr = formatINR(totalAmount);
  doc.text(totalStr, valueX - doc.getTextWidth(totalStr), innerY);
  doc.setTextColor(0, 0, 0);

  // footer note
  y += boxH + 30;
  doc.setFontSize(10);
  doc.text('This is a computer generated receipt and does not require a signature.', leftMargin, y);
  doc.text('Contact support@turfbooker.example if you have questions.', leftMargin, y + 16);

  // Save with friendly filename
  const safeTurfName = (receiptData.turfName || 'receipt').replace(/\s+/g, '_').replace(/[^\w_-]/g, '');
  const filename = `TurfReceipt_${safeTurfName}_${receiptData.receiptId || ''}.pdf`;
  doc.save(filename);
};






  if (loading) return (
    <div style={styles.loadingContainer}>
      <div style={styles.loadingSpinner}></div>
      <p style={styles.loadingText}>Loading turfs...</p>
    </div>
  );
  const handleLogout = () => {
  localStorage.removeItem('token');
  navigate('/'); // or use `navigate('/login')` if you're using react-router
};


  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.heading}>🏟️ Book Your Perfect Turf</h1>
          <p style={styles.subheading}>Find and book the best turfs in your area</p>
        </div>
        
        <div style={styles.iconWrapper}>
          <FaUserCircle 
            size={32} 
            style={styles.headerIcon} 
            onClick={() => navigate('/my-bookings')} 
            title="My Profile"
          />
          <FaComments 
            size={28}
            onClick={() => setShowChat((prev) => !prev)}
            style={styles.headerIcon}
            title="Open Chat"
          />
          <FaSignOutAlt
            size={26}
            onClick={handleLogout}
            style={styles.headerIcon}
            title="Logout"
          />

        </div>
      </div>

      {/* Chat Popup */}
      {showChat && (
        <div style={styles.chatPopup}>
          <div style={styles.chatHeader}>
            <span>💬 Chat Support</span>
            <button 
              style={styles.chatClose}
              onClick={() => setShowChat(false)}
            >
              
            </button>
          </div>
          <Chat />
        </div>
      )}

      {/* Date Selection Section */}
      <div style={styles.dateSection}>
        <div style={styles.dateSectionHeader}>
          <FaCalendarAlt style={styles.dateIcon} />
          <h3 style={styles.dateTitle}>Select Date</h3>
        </div>
        <div style={styles.dateScroll}>
          {dates.map((date) => {
            const dateObj = new Date(date);
            const isToday = date === new Date().toISOString().split('T')[0];
            return (
              <button
                key={date}
                style={styles.dateBtn(selectedDate === date, isToday)}
                onClick={() => setSelectedDate(date)}
              >
                <div style={styles.dateBtnDay}>
                  {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div style={styles.dateBtnDate}>
                  {dateObj.getDate()}
                </div>
                {isToday && <div style={styles.todayLabel}>Today</div>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Turfs Grid */}
      <div style={styles.turfsGrid}>
        {turfs.map((turf, index) => (
          <div key={index} style={styles.turfCard}>
            {/* Turf Image */}
            <div style={styles.turfImageContainer}>
              {turf.images?.length > 0 ? (
                <img src={turf.images[0]} alt={turf.turfName} style={styles.turfImage} />
              ) : (
                <div style={styles.placeholderImage}>
                  <span style={styles.placeholderText}>🏟️</span>
                </div>
              )}
              
            </div>

            {/* Turf Content */}
            <div style={styles.turfContent}>
              <div style={styles.turfHeader}>
                <h3 style={styles.turfName}>{turf.turfName}</h3>
                <div style={styles.ratingBadge}>⭐ 3.5  </div>
              </div>

              {/* Turf Info Grid */}
              <div style={styles.turfInfoGrid}>
                <div style={styles.infoItem}>
                  <FaMapMarkerAlt style={styles.infoIcon} />
                  <span style={styles.infoText}>{turf.location}</span>
                </div>
                <div style={styles.infoItem}>
                  <FaRupeeSign style={styles.infoIcon} />
                  <span style={styles.infoText}>₹{turf.rates}/hr</span>
                </div>
                <div style={styles.infoItem}>
                  <FaClock style={styles.infoIcon} />
                  <span style={styles.infoText}>{turf.timings}</span>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.infoIcon}>⏱️</span>
                  <span style={styles.infoText}>{turf.slotDuration} slots</span>
                </div>
              </div>

              {/* Sports Available */}
              <div style={styles.sportsSection}>
                <h4 style={styles.sportsTitle}>Available Sports</h4>
                <div style={styles.sportsTags}>
                  {turf.sportsAvailable?.map((sport) => (
                    <span key={sport} style={styles.sportTag}>
                      {sport}
                    </span>
                  ))}
                </div>
              </div>

              {/* Booking Section for each sport */}
              {turf.sportsAvailable.map((sport) => (
                <div key={sport} style={styles.sportBookingSection}>
                  <div style={styles.sportHeader}>
                    <h4 style={styles.sportTitle}>{sport} Booking</h4>
                    <div style={styles.durationSelector}>
                      <label style={styles.durationLabel}>Duration:</label>
                      <select
                        style={styles.durationDropdown}
                        value={selectedSlots[turf.turfName]?.[sport]?.duration || '1hr'}
                        onChange={(e) => {
                          const existingSlot = selectedSlots[turf.turfName]?.[sport]?.time || '';
                          handleSlotSelect(turf.turfName, sport, existingSlot, e.target.value);
                        }}
                      >
                        {durations.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div style={styles.slotsContainer}>
                    <p style={styles.slotsLabel}>Available Time Slots:</p>
                    <div style={styles.slots}>
                      {sportTimeSlots[sport]?.map((slot) => {
                        const isBooked = isSlotBooked(turf.turfName, sport, slot);
                        return (
                          <button
                            key={slot}
                            style={{
                              ...styles.slot(selectedSlots[turf.turfName]?.[sport]?.time === slot),
                              backgroundColor: isBooked ? '#ccc' : undefined,
                              cursor: isBooked ? 'not-allowed' : 'pointer',
                            }}
                            onClick={() =>
                              !isBooked &&
                              handleSlotSelect(
                                turf.turfName,
                                sport,
                                slot,
                                selectedSlots[turf.turfName]?.[sport]?.duration || '1hr'
                              )
                            }
                            disabled={isBooked}
                          >
                            {slot} {isBooked ? ' (Booked)' : ''}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Book Button */}
                  {/* BOOK + PAY buttons (side-by-side, each half width) */}
<div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
  <button
    style={{ ...styles.bookBtn(!selectedSlots[turf.turfName]?.[sport]), width: '48%' }}
    disabled={!selectedSlots[turf.turfName]?.[sport]}
    onClick={() => handleBooking(turf.turfName, sport)}
  >
    {selectedSlots[turf.turfName]?.[sport]
      ? `Book ${sport} - ${selectedSlots[turf.turfName][sport].time}`
      : `Select ${sport} Slot`}
  </button>

  <button
    style={{ ...styles.bookBtn(!selectedSlots[turf.turfName]?.[sport]), width: '48%' }}
    disabled={!selectedSlots[turf.turfName]?.[sport] || processing}
    onClick={() => handlePayment(turf.turfName, sport)}
  >
    {processing ? 'Processing...' : 'Pay'}
  </button>
</div>

{/* Show Download only after receiptData for this turf+sport exists */}
{receiptData && receiptData.turfName === turf.turfName && receiptData.sport === sport && (
  <div style={{ marginTop: '12px' }}>
    <button
      style={{ ...styles.bookBtn(false), padding: '12px 16px', width: '100%' }}
      onClick={downloadReceiptPDF}
    >
      Download PDF
    </button>
  </div>
)}





                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p style={styles.footerText}>🏟️ TurfBooker - Your Premier Turf Booking Platform</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #2d5a27 0%, #4a7c59 25%, #81c784 50%, #a5d6a7 75%, #c8e6c9 100%)',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  },
  
  // Loading Styles
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #2d5a27 0%, #4a7c59 25%, #81c784 50%)',
  },
  loadingSpinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #rgba(255,255,255,0.3)',
    borderTop: '4px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '20px',
    fontSize: '18px',
    color: '#ffffff',
    fontWeight: '500',
  },

  // Header Styles
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 30px',
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '3px solid #4caf50',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  headerContent: {
    flex: 1,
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
    margin: '5px 0 0 0',
    fontWeight: '400',
  },
  iconWrapper: {
    display: 'flex',
    gap: '15px',
  },
  headerIcon: {
    cursor: 'pointer',
    color: '#2e7d32',
    padding: '8px',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#e8f5e8',
      transform: 'scale(1.1)',
    },
  },

  // Chat Popup Styles
  chatPopup: {
    position: 'fixed',
    top: '100px',
    right: '30px',
    width: '350px',
    maxHeight: '500px',
    backgroundColor: '#ffffff',
    borderRadius: '15px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    zIndex: 1000,
    overflow: 'hidden',
    border: '2px solid #4caf50',
  },
  chatHeader: {
    padding: '15px 20px',
    backgroundColor: '#4caf50',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: '600',
  },
  chatClose: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '24px',
    cursor: 'pointer',
    padding: '0',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Date Section Styles
  dateSection: {
    padding: '30px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(5px)',
    margin: '0 30px 30px 30px',
    borderRadius: '20px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
  },
  dateSectionHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
  },
  dateIcon: {
    fontSize: '24px',
    color: '#4caf50',
    marginRight: '10px',
  },
  dateTitle: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#2e7d32',
    margin: 0,
  },
  dateScroll: {
    display: 'flex',
    gap: '15px',
    overflowX: 'auto',
    paddingBottom: '10px',
  },
  dateBtn: (isSelected, isToday) => ({
    padding: '15px 20px',
    borderRadius: '15px',
    border: `2px solid ${isSelected ? '#4caf50' : '#e0e0e0'}`,
    cursor: 'pointer',
    backgroundColor: isSelected ? '#4caf50' : '#ffffff',
    color: isSelected ? '#ffffff' : '#333',
    minWidth: '80px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    position: 'relative',
    boxShadow: isSelected ? '0 4px 15px rgba(76, 175, 80, 0.3)' : '0 2px 8px rgba(0,0,0,0.1)',
    transform: isSelected ? 'translateY(-2px)' : 'none',
  }),
  dateBtnDay: {
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: '5px',
  },
  dateBtnDate: {
    fontSize: '18px',
    fontWeight: '800',
  },
  todayLabel: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#ff5722',
    color: 'white',
    fontSize: '10px',
    padding: '2px 6px',
    borderRadius: '10px',
    fontWeight: '600',
  },

  // Turfs Grid Styles
  turfsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '30px',
    padding: '0 30px 30px 30px',
  },
  turfCard: {
    backgroundColor: '#ffffff',
    borderRadius: '25px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    transition: 'all 0.3s ease',
    border: '1px solid #e8f5e8',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
    },
  },
  turfImageContainer: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
  },
  turfImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: '48px',
  },
  turfBadge: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    backgroundColor: '#ff9800',
    color: 'white',
    padding: '5px 12px',
    borderRadius: '15px',
    fontSize: '12px',
    fontWeight: '600',
  },
  turfContent: {
    padding: '25px',
  },
  turfHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  turfName: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1b5e20',
    margin: 0,
  },
  ratingBadge: {
    backgroundColor: '#4caf50',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '600',
  },

  // Info Grid Styles
  turfInfoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginBottom: '20px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  infoIcon: {
    fontSize: '16px',
    color: '#4caf50',
  },
  infoText: {
    fontSize: '14px',
    color: '#666',
    fontWeight: '500',
  },

  // Sports Section Styles
  sportsSection: {
    marginBottom: '25px',
  },
  sportsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: '10px',
  },
  sportsTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  sportTag: {
    backgroundColor: '#e8f5e8',
    color: '#2e7d32',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    border: '1px solid #c8e6c9',
  },

  // Sport Booking Section Styles
  sportBookingSection: {
    backgroundColor: '#f8fcf8',
    padding: '20px',
    borderRadius: '15px',
    marginBottom: '20px',
    border: '1px solid #e8f5e8',
  },
  sportHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    flexWrap: 'wrap',
    gap: '10px',
  },
  sportTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#2e7d32',
    margin: 0,
  },
  durationSelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  durationLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  },
  durationDropdown: {
    padding: '8px 12px',
    borderRadius: '8px',
    border: '2px solid #e8f5e8',
    fontSize: '14px',
    backgroundColor: '#ffffff',
    color: '#2e7d32',
    fontWeight: '500',
    cursor: 'pointer',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  },

  // Slots Styles
  slotsContainer: {
    marginBottom: '20px',
  },
  slotsLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px',
  },
  slots: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
    gap: '10px',
  },
  slot: (isSelected) => ({
    padding: '12px 16px',
    borderRadius: '10px',
    border: `2px solid ${isSelected ? '#4caf50' : '#e0e0e0'}`,
    cursor: 'pointer',
    backgroundColor: isSelected ? '#4caf50' : '#ffffff',
    color: isSelected ? '#ffffff' : '#333',
    fontSize: '14px',
    fontWeight: '600',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    boxShadow: isSelected ? '0 4px 15px rgba(76, 175, 80, 0.3)' : '0 2px 5px rgba(0,0,0,0.1)',
    transform: isSelected ? 'translateY(-1px)' : 'none',
  }),

  // Book Button Styles
  bookBtn: (disabled) => ({
    width: '100%',
    backgroundColor: disabled ? '#bdbdbd' : '#4caf50',
    color: '#ffffff',
    border: 'none',
    padding: '15px 20px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: disabled ? 'none' : '0 4px 15px rgba(76, 175, 80, 0.3)',
    transform: disabled ? 'none' : 'translateY(-1px)',
  }),

  // Footer Styles
  footer: {
    backgroundColor: 'rgba(46, 125, 50, 0.9)',
    color: 'white',
    padding: '30px',
    textAlign: 'center',
    marginTop: '50px',
  },
  footerText: {
    fontSize: '16px',
    fontWeight: '500',
    margin: 0,
  },
};

export default BookingPage;



  