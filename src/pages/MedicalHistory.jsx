
import { useEffect, useState } from 'react';
import MedicalHistoryCard from '../components/MedicalHistoryCard';

function MedicalHistory() {
  const [pets] = useState(() => {
    return JSON.parse(localStorage.getItem('pets') || '[]');
  });

  const [selectedPet, setSelectedPet] = useState('All');


// Load medical records from localStorage.
// If none exist yet, create sample records.
const [records, setRecords] = useState(() => {
  const savedRecords = localStorage.getItem('medicalRecords');

  if (savedRecords !== null) {
    return JSON.parse(savedRecords);
  }

  const registeredPets = JSON.parse(
    localStorage.getItem('pets') || '[]'
  );

  return [
    {
      id: 1,
      petId: registeredPets[0]?.id,
      visitType: 'General Health Checkup',
      category: 'Consultation',
      visitDate: '2026-11-20',
      vet: 'Dr. Sharma',
      diagnosis: 'Healthy',
      treatment: 'Routine health examination',
      notes: 'No health concerns observed.'
    },
    {
      id: 2,
      petId: registeredPets[0]?.id,
      visitType: 'Annual Vaccination',
      category: 'Vaccination',
      visitDate: '2026-10-15',
      vet: 'Dr. Mehta',
      diagnosis: 'Due for annual vaccination',
      treatment: 'Annual vaccination administered',
      notes: 'Next vaccination as advised by veterinarian.'
    }
  ];
});

// Save records whenever they change
useEffect(() => {
  localStorage.setItem(
    'medicalRecords',
    JSON.stringify(records)
  );
}, [records]);


  const getPetName = (petId) => {
    const pet = pets.find(
      (item) => String(item.id) === String(petId)
    );

    return pet ? pet.name : 'Pet not found';
  };

  const filteredRecords = records.filter((record) => {
    return (
      selectedPet === 'All' ||
      String(record.petId) === String(selectedPet)
    );
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Medical History</h1>
          <p>Keep track of your pets' health and medical records.</p>
        </div>
      </div>

      <div className="medical-history-filter">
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

      {filteredRecords.length === 0 ? (
        <div className="empty-state">
          <h3>No medical records found</h3>
          <p>Medical records will appear here when available.</p>
        </div>
      ) : (
        <div className="medical-history-list">
          {filteredRecords.map((record) => (
            <MedicalHistoryCard
              key={record.id}
              record={record}
              petName={getPetName(record.petId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MedicalHistory;
