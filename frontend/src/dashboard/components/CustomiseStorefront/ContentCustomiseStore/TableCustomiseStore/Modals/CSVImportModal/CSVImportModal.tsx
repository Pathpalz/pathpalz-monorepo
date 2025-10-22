import "./CSVImportModal.css";
import { useRef, useState } from "react";
import Modal from "react-modal";
import trashicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_traschicon.svg";
import uploadimage from "@/assets/dashboardscreen/storefront/dashboard_storefront_uploadimage_desktop.png";
import { Icon } from "@iconify/react/dist/iconify.js";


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

	// Handle file selection
	const handleImageClick = () => {
		fileInputRef.current!.click(); // Programmatically open the file input
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = e.target.files ? e.target.files[0] : null;
		if (selectedFile && selectedFile.name.endsWith(".csv")) {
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
		const formData = new FormData();
		formData.append("file", file);
	};

	// Close modal if not open
	if (!isCSVModalOpen) return null;

	return (
		<div>
			<Modal
				isOpen={isCSVModalOpen}
				onRequestClose={closeCSVModal}
				contentLabel="Import CSV"
				className="bidding-csv-import"
				style={{
					overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)" },
					content: {
						margin: "auto",
						padding: "20px",
						borderRadius: "8px",
						background: "#fff",
						width: "50%",
					},
				}}
			>
				<div className="bidding-csv-import__content__container">
					<div className="bidding-csv-import__content__subcontainer">
						<div className="bidding-csv-import__content__top">
							<div>Import products by CSV</div>
							<div onClick={closeCSVModal}>x</div>
						</div>
						{!file ? (
							<div className="bidding-csv-import__content__middle">
								<input
									type="file"
									accept=".csv"
									ref={fileInputRef}
									onChange={handleFileChange}
									style={{ display: "none" }}
								/>
								<img
									src={uploadimage}
									alt="Upload CSV"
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
								<div className="bidding-csv-import__uploaded-content-container">
									<div className="bidding-csv-import__uploaded-content">
										<div className="bidding-csv-import__uploaded-item">
											<div className="bidding-csv-import__uploaded-items bidding-csv-import__uploaded--icon">
												<Icon icon="heroicons:paper-clip" />
											</div>
											<div className="bidding-csv-import__uploaded-items">
												{file.name}
											</div>
										</div>{" "}
										<div className="bidding-csv-import__uploaded-items">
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
						<div className="bidding-csv-import__content__bottom">
							<div className="bidding-csv-import__content__download__csv">
								<span>Download sample CSV</span>
							</div>
							<div className="bidding-csv-import__content__buttons">
								<button
									className="bidding-csv-import__content__cancel__button"
									onClick={closeCSVModal}
								>
									Cancel
								</button>
								<button
									className="bidding-csv-import__content__uploadandpreview__button"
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
		</div>
	);
};

export default CSVImportModal;
