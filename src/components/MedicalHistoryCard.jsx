
function MedicalHistoryCard({ record, petName }) {
  return (
    <div className="medical-history-card">
      <div className="medical-history-header">
        <div>
          <h3>{record.visitType}</h3>
          <p>Pet: {petName}</p>
        </div>

        <span className="medical-type-badge">
          {record.category}
        </span>
      </div>

      <div className="medical-history-info">
        <p><strong>Visit Date:</strong> {record.visitDate}</p>
        <p><strong>Veterinarian:</strong> {record.vet}</p>
        <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
        <p><strong>Treatment:</strong> {record.treatment}</p>
      </div>

      {record.notes && (
        <div className="medical-history-notes">
          <strong>Additional Notes:</strong>
          <p>{record.notes}</p>
        </div>
      )}
    </div>
  );
}

export default MedicalHistoryCard;
