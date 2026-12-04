import React from "react";
import { FileText, FileUp, Eye, Download } from "lucide-react";

const DocumentsCard = () => {
  return (
    <div className="documents-card">
      {/* Header */}
      <div className="doc-header">
        <FileText size={20} strokeWidth={2.5} />
        <h2>Documents</h2>
      </div>

      <hr className="doc-divider" />

      {/* Upload Zone */}
      <div className="upload-zone">
        <FileUp size={24} strokeWidth={2} />
        <span>Click to upload</span>
      </div>

      {/* Recent Documents List */}
      <div className="recent-docs-section">
        <div className="recent-docs-title">RECENT DOCUMENTS</div>

        <div className="doc-list">
          {/* Document Item 1 */}
          <div className="doc-item">
            <div className="doc-info">
              <FileText size={18} strokeWidth={2.5} className="doc-icon" />
              <span className="doc-name">NDA_Signed.pdf</span>
            </div>
            <div className="doc-actions">
              <button className="action-btn" aria-label="View Document">
                <Eye size={16} />
              </button>
              <button className="action-btn" aria-label="Download Document">
                <Download size={16} />
              </button>
            </div>
          </div>

          {/* Document Item 2 */}
          <div className="doc-item">
            <div className="doc-info">
              <FileText size={18} strokeWidth={2.5} className="doc-icon" />
              <span className="doc-name">Property_Brochure.pdf</span>
            </div>
            <div className="doc-actions">
              <button className="action-btn" aria-label="View Document">
                <Eye size={16} />
              </button>
              <button className="action-btn" aria-label="Download Document">
                <Download size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentsCard;
