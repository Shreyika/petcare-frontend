
import { useEffect, useState } from 'react';
import PrescriptionCard from '../components/PrescriptionCard';

function Prescriptions() {
  // Get registered pets
  const [pets] = useState(() => {
    return JSON.parse(localStorage.getItem('pets') || '[]');
  });

  // Get saved prescriptions
  const [prescriptions, setPrescriptions] = useState(() => {
    return JSON.parse(localStorage.getItem('prescriptions') || '[]');
  });

  const [selectedPet, setSelectedPet] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Save prescriptions whenever the data changes
  useEffect(() => {
    localStorage.setItem(
      'prescriptions',
      JSON.stringify(prescriptions)
    );
  }, [prescriptions]);

  // Find the pet name using its ID
  const getPetName = (petId) => {
    const pet = pets.find(
      (item) => String(item.id) === String(petId)
    );

    return pet ? pet.name : 'Pet not found';
  };

  // Apply pet and status filters
  const filteredPrescriptions = prescriptions.filter((prescription) => {
    const matchesPet =
      selectedPet === 'All' ||
      String(prescription.petId) === String(selectedPet);

    const matchesStatus =
      selectedStatus === 'All' ||
      prescription.status === selectedStatus;

    return matchesPet && matchesStatus;
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Prescriptions</h1>
          <p>View and manage your pets' medication records.</p>
        </div>
      </div>

      <div className="prescription-summary">
        <div className="summary-card">
          <h3>{prescriptions.length}</h3>
          <p>Total Prescriptions</p>
        </div>

        <div className="summary-card">
          <h3>
            {prescriptions.filter((item) => item.status === 'Active').length}
          </h3>
          <p>Active Prescriptions</p>
        </div>

        <div className="summary-card">
          <h3>
            {prescriptions.filter((item) => item.status === 'Completed').length}
          </h3>
          <p>Completed Prescriptions</p>
        </div>
      </div>

      <div className="prescription-filters">
        <div className="form-group">
          <label>Filter by Pet</label>
          <select
            value={selectedPet}
            onChange={(e) => setSelectedPet(e.target.value)}
          >
            <option value="All">All Pets</option>

            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Filter by Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {filteredPrescriptions.length === 0 ? (
        <div className="empty-state">
          <h3>No prescriptions found</h3>
          <p>
            Prescriptions provided by your veterinarian will
            appear here.
          </p>
        </div>
      ) : (
        <div className="prescription-list">
          {filteredPrescriptions.map((prescription) => (
            <PrescriptionCard
              key={prescription.id}
              prescription={prescription}
              petName={getPetName(prescription.petId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Prescriptions;
