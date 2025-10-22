import Modal from "react-modal";
import "./CompleteKycToContinue.css";
Modal.setAppElement("#root");

import React from "react";


interface CompleteKycToContinueProps {
	isModalOpen: boolean;

	closeModal: (param: boolean) => void;
}

const CompleteKycToContinue: React.FC<CompleteKycToContinueProps> = ({
	isModalOpen,
	closeModal,

}) => {


	const content = {
		maxWidth: "700px",
		width: "100%",
		height: "650px",
		margin: "auto",
		padding: "0px 0px",
		border: "none",
		outline: "none",
		fontSize: "17px",
		fontFamily: "Inter",
		display: "flex",
		overflow: "hidden",
		justifyContent: "space-between",
		borderRadius: "8px",
		background: "#fff",
		flexDirection: `column`,
	};
	const overlay = { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 };
	const ModalStyleOne = {
		overlay,
		content,
	};
	const CloseModal = () => {
		closeModal(false);

	};
	return (
		<div className="chat-modal">
			<Modal
				isOpen={isModalOpen}
				onRequestClose={CloseModal}
				contentLabel={"Chat"}
				style={ModalStyleOne}
			>
        You must be verified to perform that action!
      </Modal>
		</div>
	);
};

export default CompleteKycToContinue;
