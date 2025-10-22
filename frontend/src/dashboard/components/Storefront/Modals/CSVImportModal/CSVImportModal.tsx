import "./CSVImportModal.css";
import { useRef, useState } from "react";
import Modal from "react-modal";
import trashicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_traschicon.svg";
import uploadimage from "@/assets/dashboardscreen/storefront/dashboard_storefront_uploadimage_desktop.png";
import { Icon } from "@iconify/react/dist/iconify.js";
import * as XLSX from "xlsx";
import { BusinessProductType } from "@/interfaces/storefront";
import ProductPreviewModal from "../ProductPreviewModal/ProductPreviewModal";
import { useAppDispatch } from "@/store/hook";
import { UploadCsvXlsx } from "@/store/slices/storefront";
import toast from "react-hot-toast";
Modal.setAppElement("#root");

interface CSVImportModalProps {
  isCSVModalOpen: boolean;
  closeCSVModal: () => void;
  title?: string;
}

const CSVImportModal: React.FC<CSVImportModalProps> = ({
  isCSVModalOpen,
  closeCSVModal,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [previewItem, setPreviewItem] = useState<BusinessProductType | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const dispatch = useAppDispatch();
  // Handle file selection
  const handleImageClick = () => {
    fileInputRef.current!.click(); // Programmatically open the file input
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    if (
      selectedFile &&
      (selectedFile.name.endsWith(".csv") ||
        selectedFile.name.endsWith(".xlsx"))
    ) {
      setFile(selectedFile);
      setMessage("");
    } else {
      setMessage("Please select a valid CSV file.");
    }
  };

  // Handle file upload
  const handleFileUpload = async () => {
    if (!file) {
      setMessage("No file selected!");
      return;
    }

    setUploading(true);
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const fileExt = file.name.split(".").pop()?.toLowerCase();
      const data = e.target?.result;

      let workbook;
      if (fileExt === "csv") {
        // Parse CSV as a plain string
        workbook = XLSX.read(data, { type: "string" });
      } else {
        // Parse XLSX as an array buffer
        const uint8Array = new Uint8Array(data as ArrayBuffer);
        workbook = XLSX.read(uint8Array, { type: "array" });
      }

      // Get the first sheet
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      // Convert sheet to JSON
      const jsonData: any[] = XLSX.utils.sheet_to_json(sheet);

      if (jsonData.length > 0) {
        const firstItem = jsonData[0] as BusinessProductType;
        setPreviewItem(firstItem);
        setModalOpen(true);
      }
    };

    // Read file as string for CSV, ArrayBuffer for XLSX
    if (file.name.endsWith(".csv")) {
      reader.readAsText(file);
    } else {
      reader.readAsArrayBuffer(file);
    }
  };

  const UploadFile = () => {
    if (!file) return toast.error("Upload a file");
    const formData = new FormData();

    formData.append("file", file);
    dispatch(UploadCsvXlsx(formData));
  };

  // Close modal if not open
  if (!isCSVModalOpen) return null;

  return (
    <div>
      <Modal
        isOpen={isCSVModalOpen}
        onRequestClose={() => {
          closeCSVModal();
          setUploading(false);
        }}
        contentLabel="Import CSV"
        className="business-product-csv-import"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            margin: "auto",
            padding: "20px",
            borderRadius: "8px",
            background: "#fff",
            width: "700px",
          },
        }}
      >
        <div className="business-product-csv-import__content__container">
          <div className="business-product-csv-import__content__subcontainer">
            <div className="business-product-csv-import__content__top">
              <div>Import products by CSV</div>
              <div onClick={closeCSVModal}>x</div>
            </div>
            {!file ? (
              <div className="business-product-csv-import__content__middle">
                <input
                  type="file"
                  accept=".csv, .xlsx"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
                <img
                  src={uploadimage}
                  alt="Upload CSV or XLSX file"
                  onClick={handleImageClick}
                  style={{
                    width: "100%",
                    height: "100%",
                    cursor: "pointer",
                  }}
                />
              </div>
            ) : (
              <div>
                <div className="business-product-csv-import__uploaded-content-container">
                  <div className="business-product-csv-import__uploaded-content">
                    <div className="business-product-csv-import__uploaded-item">
                      <div className="business-product-csv-import__uploaded-items business-product-csv-import__uploaded--icon">
                        <Icon icon="heroicons:paper-clip" />
                      </div>
                      <div className="business-product-csv-import__uploaded-items">
                        {file.name}
                      </div>
                    </div>{" "}
                    <div className="business-product-csv-import__uploaded-items">
                      {" "}
                      <img
                        src={trashicon}
                        alt="Remove"
                        onClick={() => setFile(null)}
                        style={{ cursor: "pointer" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
            {message && <div className="message">{message}</div>}
            <div className="business-product-csv-import__content__bottom">
              <div className="business-product-csv-import__content__download__csv">
                <span>Download sample CSV or XLSX </span>
              </div>
              <div className="business-product-csv-import__content__buttons">
                <button
                  className="business-product-csv-import__content__cancel__button"
                  onClick={() => {
                    closeCSVModal();
                    setUploading(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  className="business-product-csv-import__content__uploadandpreview__button"
                  onClick={handleFileUpload}
                  disabled={uploading}
                >
                  {uploading ? "Uploading..." : "Upload and Preview"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {previewItem && (
        <ProductPreviewModal
          isUploading={setUploading}
          itemPreviewModalOpen={modalOpen}
          Item={previewItem}
          isCSVXLSX
          togglePreviewModal={setModalOpen}
          UploadFile={UploadFile}
        />
      )}
    </div>
  );
};

export default CSVImportModal;
