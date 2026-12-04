
import { useEffect, useState } from 'react';

function PetForm({ onSave, onClose, editingPet }) {

  const initialForm = {
    name: '',
    type: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    weight: '',
    dob: '',
    image: '',
    notes: ''
  };

  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (editingPet) {
      setFormData(editingPet);
    } else {
      setFormData(initialForm);
    }
  }, [editingPet]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image.');
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert('Image must be smaller than 2 MB.');
        return;
      }

      const reader = new FileReader();

      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: reader.result
        }));
      };

      reader.readAsDataURL(file);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Please enter your pet name.');
      return;
    }

    onSave(formData);
    setFormData(initialForm);
  }

  return (
    <div className="modal-overlay">

      <div className="pet-form-modal">

        <div className="form-header">
          <h2>{editingPet ? 'Edit Pet' : 'Add New Pet'}</h2>

          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Pet Name *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter pet name"
              required
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Pet Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Dog</option>
                <option>Cat</option>
                <option>Bird</option>
                <option>Rabbit</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Breed</label>
              <input
                name="breed"
                value={formData.breed}
                onChange={handleChange}
                placeholder="Enter breed"
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Age (years)</label>
              <input
                type="number"
                name="age"
                min="0"
                max="100"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Unknown</option>
              </select>
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Weight (kg)</label>
              <input
                type="number"
                name="weight"
                min="0"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                placeholder="Enter weight"
              />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-group">
            <label>Pet Picture</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {formData.image && (
              <img
                src={formData.image}
                alt="Pet preview"
                className="image-preview"
              />
            )}
          </div>

          <div className="form-group">
            <label>Additional Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any allergies, habits or other details..."
              rows="3"
            />
          </div>

          <div className="form-buttons">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {editingPet ? 'Update Pet' : 'Save Pet'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default PetForm;
