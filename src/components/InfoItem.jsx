const InfoItem = ({ label, value }) => {
  return (
    <div className="info-item">
      <span className="label">{label}:</span>
      <span className="value">{value}</span>
    </div>
  );
};

export default InfoItem;
