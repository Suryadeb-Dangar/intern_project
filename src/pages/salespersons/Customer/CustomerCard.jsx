const CustomerCard = ({ customer, active = false }) => {
  return (
    <div className={`customer-card ${active ? "active" : ""}`}>
      <div className="avatar">{customer.initials}</div>

      <div className="customer-info">
        <h3>{customer.name}</h3>
        <p>{customer.location}</p>
        <small>Last activity: {customer.activity}</small>
      </div>

      <span className={`status ${customer.status.toLowerCase()}`}>
        {customer.status}
      </span>
    </div>
  );
};

export default CustomerCard;