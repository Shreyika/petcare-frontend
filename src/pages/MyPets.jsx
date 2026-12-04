
import { FiPlus, FiSearch } from 'react-icons/fi';
import { useEffect, useState } from 'react';

import PetCard from '../components/PetCard';
import PetForm from '../components/PetForm';

function MyPets() {

  
  const [pets, setPets] = useState(() => {
  const savedPets = localStorage.getItem('pets');

  return savedPets ? JSON.parse(savedPets) : [];
});

useEffect(() => {
  localStorage.setItem('pets', JSON.stringify(pets));
}, [pets]);

 
  const [showForm, setShowForm] = useState(false);

  
  const [editingPet, setEditingPet] = useState(null);

  
  const [search, setSearch] = useState('');

  
  function handleSavePet(petData) {

    if (editingPet) {

      const updatedPets = pets.map((pet) =>
        pet.id === editingPet.id
          ? { ...petData, id: editingPet.id }
          : pet
      );

      setPets(updatedPets);

    } else {

      const newPet = {
        ...petData,
        id: crypto.randomUUID()
      };

      setPets((prevPets) => [...prevPets, newPet]);
    }

    setShowForm(false);
    setEditingPet(null);
  }

  // Open form for editing
  function handleEditPet(pet) {
    setEditingPet(pet);
    setShowForm(true);
  }

  // Delete a pet
  function handleDeletePet(id) {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this pet?'
    );

    if (confirmDelete) {
      setPets((prevPets) =>
        prevPets.filter((pet) => pet.id !== id)
      );
    }
  }

  // Filter pets based on search
  const filteredPets = pets.filter((pet) =>
    pet.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleCloseForm() {
    setShowForm(false);
    setEditingPet(null);
  }

  return (
    <div className="pets-page">

      <div className="pets-page-header">

        <div>
          <h1>My Pets</h1>
          <p>Manage your registered pets and their details.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingPet(null);
            setShowForm(true);
          }}
        >
          <FiPlus /> Add New Pet
        </button>

      </div>

      <div className="pets-toolbar">
        <div className="search-box">
          <FiSearch />

          <input
            type="text"
            placeholder="Search pets by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{pets.length} Registered Pets</span>
      </div>

      <div className="pets-grid">

        {filteredPets.length > 0 ? (

          filteredPets.map((pet) => (
            <PetCard
              key={pet.id}
              pet={pet}
              onEdit={handleEditPet}
              onDelete={handleDeletePet}
            />
          ))

        ) : (

          <div className="empty-state">
            <div className="empty-icon">🐾</div>

            <h3>
              {pets.length === 0
                ? 'No pets added yet'
                : 'No matching pets found'}
            </h3>

            <p>
              {pets.length === 0
                ? 'Start by adding your first pet.'
                : 'Try searching with another pet name.'}
            </p>

            {pets.length === 0 && (
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                <FiPlus /> Add Your First Pet
              </button>
            )}
          </div>

        )}

      </div>

      {showForm && (
        <PetForm
          onSave={handleSavePet}
          onClose={handleCloseForm}
          editingPet={editingPet}
        />
      )}

    </div>
  );
}

export default MyPets;
