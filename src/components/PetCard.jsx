
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

function PetCard({ pet, onEdit, onDelete }) {
  return (
    <div className="pet-card">

      <div className="pet-card-top">
        <div className="pet-image">
          {pet.image ? (
            <img src={pet.image} alt={pet.name} />
          ) : (
            <span>{pet.type === 'Dog' ? '🐕' : pet.type === 'Cat' ? '🐈' : '🐾'}</span>
          )}
        </div>

        <div className="pet-actions">
          <button onClick={() => onEdit(pet)}>
            <FiEdit2 />
          </button>

          <button onClick={() => onDelete(pet.id)}>
            <FiTrash2 />
          </button>
        </div>
      </div>

      <h3>{pet.name}</h3>
      <p className="pet-breed">{pet.breed || pet.type}</p>

      <div className="pet-details">
        <div>
          <span>Age</span>
          <strong>{pet.age || 'Not specified'}</strong>
        </div>

        <div>
          <span>Gender</span>
          <strong>{pet.gender}</strong>
        </div>

        <div>
          <span>Weight</span>
          <strong>{pet.weight ? `${pet.weight} kg` : 'Not specified'}</strong>
        </div>
      </div>

      {pet.notes && (
        <p className="pet-notes">{pet.notes}</p>
      )}
    </div>
  );
}

export default PetCard;
