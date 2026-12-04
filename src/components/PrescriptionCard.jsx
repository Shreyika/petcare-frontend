
function PrescriptionCard({ prescription, petName }) {
  return (
    <div className="prescription-card">
      <div className="prescription-header">
        <div>
          <h3>{prescription.medicineName}</h3>
          <p>For: {petName}</p>
        </div>

        <span className={`status-badge ${prescription.status.toLowerCase()}`}>
          {prescription.status}
        </span>
      </div>

      <div className="prescription-info">
        <p><strong>Dosage:</strong> {prescription.dosage}</p>
        <p><strong>Frequency:</strong> {prescription.frequency}</p>
        <p><strong>Duration:</strong> {prescription.duration}</p>
        <p><strong>Veterinarian:</strong> {prescription.vet}</p>
        <p><strong>Prescribed on:</strong> {prescription.prescribedDate}</p>
      </div>

      {prescription.instructions && (
        <div className="prescription-instructions">
          <strong>Instructions:</strong>
          <p>{prescription.instructions}</p>
        </div>
      )}
    </div>
  );
}

export default PrescriptionCard;
