
import { useState } from 'react';

function AppointmentForm({ pets, onSave, onClose }) {
  const today = new Date().toLocaleDateString('en-CA');

  const [formData, setFormData] = useState({
    petId: pets[0]?.id?.toString() || '',
    vet: '',
    date: '',
    time: '',
    reason: '',
    notes: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.petId || !formData.vet || !formData.date ||
        !formData.time || !formData.reason) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.date < today) {
      setError('Please select a future date.');
      return;
    }

    const newAppointment = {
      id: Date.now(),
      ...formData,
      status: 'Pending'
    };

    onSave(newAppointment);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Book an Appointment</h2>
          <button type="button" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Pet *</label>
            <select
              name="petId"
              value={formData.petId}
              onChange={handleChange}
              required
            >
              <option value="">Choose a pet</option>
              {pets.map((pet) => (
                <option key={pet.id} value={pet.id}>
                  {pet.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Veterinarian *</label>
            <select
              name="vet"
              value={formData.vet}
              onChange={handleChange}
              required
            >
              <option value="">Choose a veterinarian</option>
              <option value="Dr. Sharma">Dr. Sharma</option>
              <option value="Dr. Mehta">Dr. Mehta</option>
              <option value="Dr. Patel">Dr. Patel</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Appointment Date *</label>
              <input
                type="date"
                name="date"
                min={today}
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Appointment Time *</label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              >
                <option value="">Choose time</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Reason for Visit *</label>
            <select
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
            >
              <option value="">Select reason</option>
              <option value="General Checkup">General Checkup</option>
              <option value="Vaccination">Vaccination</option>
              <option value="Dental Care">Dental Care</option>
              <option value="Grooming">Grooming</option>
              <option value="Illness or Injury">Illness or Injury</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Additional Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Describe any symptoms or additional information..."
              rows="3"
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AppointmentForm;
