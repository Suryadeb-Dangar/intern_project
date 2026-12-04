import React, {useState} from 'react'


import ProfileHeader from '../../../components/Sales_Profile/ProfileHeader';
import PersonalDetailsCard from '../../../components/Sales_Profile/PersonalDetailsCard';
import ContactInfoCard from '../../../components/Sales_Profile/ContactInfoCard';
import ProfessionalStatusCard from '../../../components/Sales_Profile/ProfessionalStatusCard';
import UploadedDocumentsCard from '../../../components/Sales_Profile/UploadedDocumentsCard';
import AccountSecurityCard from '../../../components/Sales_Profile/AccountSecurityCard';
import ProfileFormActionBar from '../../../components/Sales_Profile/ProfileFormActionBar';
import './Salesprofile.css'


// Initial dynamic state matching our defined data schema
const initialProfileData = {
  personalInfo: {
    avatarInitials: 'AM',
    legalName: 'Alex Mercer',
    roleTag: 'SENIOR ASSOCIATE',
    statusText: 'Active since Oct 2023',
    age: 34,
    location: 'NYC, USA',
    joinedDate: 'October 12, 2023',
  },
  contactInfo: {
    email: 'alex.mercer@estatesync.com',
    phoneNumber: '+1 (555) 123-4567',
  },
  professionalStatus: {
    brokerStatus: 'ACTIVE BROKER',
    employeeId: 'EMP-89921',
    assignedBroker: 'Sarah Jenkins',
    license: {
      isValid: true,
      expiryText: 'Exp: Dec 2025',
    },
  },
  documents: [
    { id: 1, name: 'W9_Form_2024.pdf', size: '2.4 MB', url: '#' },
    { id: 2, name: 'Broker_License_Copy.pdf', size: '1.1 MB', url: '#' },
  ],
  security: {
    lastPasswordChange: '4 months ago',
  },
};

const SalespersonProfilePage = () => {
  const [profileData, setProfileData] = useState(initialProfileData);
  const [isDirty, setIsDirty] = useState(false);

  // Handlers for dynamic events
  const handleShareProfile = () => {
    console.log('Sharing profile...');
  };

  const handleEditDetails = () => {
    console.log('Editing profile details...');
    setIsDirty(true);
  };

  const handleUpdateContact = () => {
    console.log('Updating contact information...');
    setIsDirty(true);
  };

  const handleViewAllDocuments = () => {
    console.log('Viewing all uploaded documents...');
  };

  const handleUploadDocument = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newDoc = {
        id: Date.now(),
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        url: '#',
      };
      setProfileData((prev) => ({
        ...prev,
        documents: [...prev.documents, newDoc],
      }));
      setIsDirty(true);
    }
  };

  const handleChangePassword = () => {
    console.log('Trigger change password modal/flow...');
  };

  const handleLogoutDevice = () => {
    console.log('Logging out device...');
  };

  const handleDiscardChanges = () => {
    setProfileData(initialProfileData);
    setIsDirty(false);
  };

  const handleSaveConfiguration = () => {
    console.log('Saving profile configuration:', profileData);
    setIsDirty(false);
  };

  return (
    <div className="profile-page-container">
      <ProfileHeader
        personalInfo={profileData.personalInfo}
        onShare={handleShareProfile}
        onEdit={handleEditDetails}
      />

      <div className="profile-main-grid">
        <div className="profile-grid-row">
          <PersonalDetailsCard personalInfo={profileData.personalInfo} />
          <ContactInfoCard
            contactInfo={profileData.contactInfo}
            onUpdateContact={handleUpdateContact}
          />
        </div>

        <div className="profile-grid-row">
          <ProfessionalStatusCard
            professionalStatus={profileData.professionalStatus}
          />
          <UploadedDocumentsCard
            documents={profileData.documents}
            onViewAll={handleViewAllDocuments}
            onUpload={handleUploadDocument}
          />
        </div>

        <div className="profile-grid-full">
          <AccountSecurityCard
            security={profileData.security}
            onChangePassword={handleChangePassword}
            onLogoutDevice={handleLogoutDevice}
          />
        </div>
      </div>

      <ProfileFormActionBar
        isDirty={isDirty}
        onDiscard={handleDiscardChanges}
        onSave={handleSaveConfiguration}
      />
    </div>
  );
};

export default SalespersonProfilePage;
