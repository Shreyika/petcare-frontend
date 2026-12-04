
import { useEffect, useState } from 'react';
import AppointmentForm from '../components/AppointmentForm';

function Appointments() {
  // Get registered pets from localStorage
  const [pets] = useState(() => {
    return JSON.parse(localStorage.getItem('pets') || '[]');
  });

  // Load previously saved appointments
  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem('appointments') || '[]');
  });

  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('All');

  // Save appointments whenever the list changes
  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Add a new appointment
  const handleAddAppointment = (newAppointment) => {
    setAppointments((prev) => [...prev, newAppointment]);
    setShowForm(false);
  };

  // Cancel an appointment
  const handleCancelAppointment = (id) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this appointment?'
    );

    if (!confirmCancel) return;

    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status: 'Cancelled' }
          : appointment
      )
    );
  };

  // Get pet name using the pet ID
  const getPetName = (petId) => {
    const pet = pets.find((item) => String(item.id) === String(petId));
    return pet ? pet.name : 'Pet not found';
  };

  // Filter appointments by status
  const filteredAppointments = appointments.filter((appointment) => {
    if (filter === 'All') return true;
    return appointment.status === filter;
  });

  // Sort appointments by date
  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    return new Date(a.date) - new Date(b.date);
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Appointments</h1>
          <p>Manage your pets' veterinary appointments.</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => setShowForm(true)}
          disabled={pets.length === 0}
        >
          + Book Appointment
        </button>
      </div>

      {pets.length === 0 && (
        <div className="empty-state">
          <h3>No pets registered yet</h3>
          <p>Please add a pet before booking an appointment.</p>
        </div>
      )}

      <div className="appointment-filters">
        {['All', 'Pending', 'Confirmed', 'Cancelled'].map((status) => (
          <button
            key={status}
            className={filter === status ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {sortedAppointments.length === 0 ? (
        <div className="empty-state">
          <h3>No appointments found</h3>
          <p>Your appointments will appear here once booked.</p>
        </div>
      ) : (
        <div className="appointment-list">
          {sortedAppointments.map((appointment) => (
            <div className="appointment-card" key={appointment.id}>
              <div className="appointment-details">
                <h3>{getPetName(appointment.petId)}</h3>
                <p><strong>Veterinarian:</strong> {appointment.vet}</p>
                <p><strong>Date:</strong> {appointment.date}</p>
                <p><strong>Time:</strong> {appointment.time}</p>
                <p><strong>Reason:</strong> {appointment.reason}</p>

                {appointment.notes && (
                  <p><strong>Notes:</strong> {appointment.notes}</p>
                )}
              </div>

              <div className="appointment-actions">
                <span className={`status-badge ${appointment.status.toLowerCase()}`}>
                  {appointment.status}
                </span>

                {appointment.status !== 'Cancelled' && (
                  <button
                    className="btn-danger"
                    onClick={() => handleCancelAppointment(appointment.id)}
                  >
                    Cancel Appointment
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <AppointmentForm
          pets={pets}
          onSave={handleAddAppointment}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Appointments;
