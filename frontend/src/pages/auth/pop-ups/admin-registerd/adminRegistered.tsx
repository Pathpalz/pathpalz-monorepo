import React from "react";
import "./adminRegisterd.css";
import { IoMdCheckmarkCircle } from "react-icons/io";
const AdminRegisteredsuccessfully: React.FC = () => {
	return (
		<div className="popup">
			<div className="popup__overlay">
				<div className="popup__content">
					<div className="popup__message">
						Admin user has been successfully registered
					</div>
					<div className="popup__icon">
						<IoMdCheckmarkCircle />
					</div>
				</div>
			</div>
		</div>
	);
};

export default AdminRegisteredsuccessfully;
// talking about the BEM Convention of CSS dont you think we might have a problem here as sometime in the future we might mistakemly use the same popup prefix in another file
// also since this is a popup css why arent we using the ecrow words as the css prefix
