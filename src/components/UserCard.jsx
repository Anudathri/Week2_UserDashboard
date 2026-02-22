import InfoItem from "./InfoItem";

const UserCard = ({ user }) => {
  const { name, role, email, location } = user; // Destructuring

  return (
    <div className="card">
      <h2>{name}</h2>

      <InfoItem label="Role" value={role} />
      <InfoItem label="Email" value={email} />
      <InfoItem label="Location" value={location} />
    </div>
  );
};

export default UserCard;
