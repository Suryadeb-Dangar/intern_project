import React from 'react';

const UploadedDocumentsCard = ({ documents, onViewAll, onUpload }) => {
  return (
    <div className="profile-card uploaded-documents-card">
      <div className="profile-card-header">
        <div className="profile-card-title">
          <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
          </svg>
          <h2>UPLOADED DOCUMENTS</h2>
        </div>
        <button
          type="button"
          className="btn-text-action"
          onClick={onViewAll}
        >
          VIEW ALL
        </button>
      </div>

      <div className="profile-card-body">
        <div className="document-list">
          {documents.map((doc) => (
            <div className="document-row-card" key={doc.id}>
              <div className="document-info">
                <svg
                  className="pdf-file-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5z" />
                </svg>
                <a
                  href={doc.url}
                  className="document-name"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {doc.name}
                </a>
              </div>
              <span className="document-size">{doc.size}</span>
            </div>
          ))}
        </div>

        <label className="btn-dotted-upload">
          <svg className="upload-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z" />
          </svg>
          <span>UPLOAD NEW DOCUMENT</span>
          <input
            type="file"
            onChange={onUpload}
            accept=".pdf,.png,.jpg,.jpeg"
            hidden
          />
        </label>
      </div>
    </div>
  );
};

export default UploadedDocumentsCard;   