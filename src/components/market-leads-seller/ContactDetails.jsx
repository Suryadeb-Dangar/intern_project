import React from "react";
import { FileText, Mail, Smartphone, MapPin } from "lucide-react";

const ContactDetails = () => {
  return (
    <div className="info-card">
      <div className="card-header">
        <FileText size={18} className="card-icon" />
        <h3>Contact Details</h3>
      </div>
      <div className="card-body contact-list">
        <div className="contact-item">
          <Mail size={16} className="item-icon" />
          <div>
            <span className="item-label">EMAIL</span>
            <span className="item-text">sterling.j@lux.io</span>
          </div>
        </div>
        <div className="contact-item">
          <Smartphone size={16} className="item-icon" />
          <div>
            <span className="item-label">MOBILE</span>
            <span className="item-text">+1 (555) 019-2834</span>
          </div>
        </div>
        <div className="contact-item">
          <MapPin size={16} className="item-icon" />
          <div>
            <span className="item-label">PRIMARY RESIDENCE</span>
            <span className="item-text">
              1240 Prestige Way
              <br />
              Beverly Hills, CA 90210
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
