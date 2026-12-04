
import {
  FiHeart,
  FiCalendar,
  FiFileText,
  FiActivity
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  // Get data from localStorage
  const pets = JSON.parse(localStorage.getItem('pets') || '[]');
  const appointments = JSON.parse(
    localStorage.getItem('appointments') || '[]'
  );
  const prescriptions = JSON.parse(
    localStorage.getItem('prescriptions') || '[]'
  );
  const medicalRecords = JSON.parse(
    localStorage.getItem('medicalRecords') || '[]'
  );

  // Get today's date in YYYY-MM-DD format
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  // Upcoming appointments only
  const upcomingAppointments = appointments
    .filter((appointment) =>
      appointment.date >= todayString &&
      appointment.status !== 'Cancelled'
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  // Active prescriptions
  const activePrescriptions = prescriptions.filter(
    (prescription) => prescription.status === 'Active'
  );

  // Dashboard statistics
  const stats = [
    {
      title: 'Total Pets',
      value: pets.length,
      icon: <FiHeart />,
      description: 'Registered pets'
    },
    {
      title: 'Appointments',
      value: upcomingAppointments.length,
      icon: <FiCalendar />,
      description: 'Upcoming appointments'
    },
    {
      title: 'Prescriptions',
      value: activePrescriptions.length,
      icon: <FiFileText />,
      description: 'Active prescriptions'
    },
    {
      title: 'Medical Records',
      value: medicalRecords.length,
      icon: <FiActivity />,
      description: 'Total health records'
    }
  ];

  // Format appointment date
  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-IN',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }
    );
  };

  // Get pet details using appointment petId
  const getPetName = (petId) => {
    const pet = pets.find(
      (item) => String(item.id) === String(petId)
    );

    return pet ? pet.name : 'Pet not found';
  };

  return (
    <div className="dashboard-content">

      <div className="welcome-section">
        <div>
          <h1>Welcome back, Shreya!</h1>
          <p>Here's an overview of your pets' health and activities.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate('/pets')}
        >
          + Add New Pet
        </button>
      </div>

      {/* Dashboard Statistics */}
      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">
              {item.icon}
            </div>

            <h3>{item.value}</h3>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">

        {/* Registered Pets */}
        <section className="content-card">
          <h3>My Pets</h3>
          <p>Your registered companions</p>

          {pets.length === 0 ? (
            <p>No pets registered yet.</p>
          ) : (
            pets.slice(0, 4).map((pet) => (
              <div className="pet-row" key={pet.id}>
                <div className="pet-avatar">
                  {pet.image ? (
                    <img src={pet.image} alt={pet.name} />
                  ) : (
                    pet.type?.toLowerCase() === 'cat' ? '🐈' : '🐕'
                  )}
                </div>

                <div>
                  <strong>{pet.name}</strong>
                  <p>
                    {pet.breed || pet.type || 'Pet'}
                    {pet.age ? ` · ${pet.age} years` : ''}
                  </p>
                </div>
              </div>
            ))
          )}

          {pets.length > 4 && (
            <button
              className="primary-button"
              onClick={() => navigate('/pets')}
            >
              View All Pets
            </button>
          )}
        </section>

        {/* Upcoming Appointment */}
        <section className="content-card">
          <h3>Upcoming Appointment</h3>
          <p>Your next veterinary visit</p>

          {upcomingAppointments.length === 0 ? (
            <div className="appointment-box">
              <p>No upcoming appointments.</p>
              <button
                className="primary-button"
                onClick={() => navigate('/appointments')}
              >
                Book Appointment
              </button>
            </div>
          ) : (
            <div className="appointment-box">
              <h4>
                {getPetName(upcomingAppointments[0].petId)}
              </h4>

              <p>{upcomingAppointments[0].reason}</p>
              <p>📅 {formatDate(upcomingAppointments[0].date)}</p>
              <p>🕒 {upcomingAppointments[0].time}</p>

              <span className="status-badge">
                {upcomingAppointments[0].status}
              </span>
            </div>
          )}

          {upcomingAppointments.length > 1 && (
            <button
              className="primary-button"
              onClick={() => navigate('/appointments')}
            >
              View All Appointments
            </button>
          )}
        </section>

      </div>

    </div>
  );
}

export default Dashboard;
