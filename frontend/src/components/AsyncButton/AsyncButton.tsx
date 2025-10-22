import React from "react";
import { ClipLoader, DotLoader, } from "react-spinners";
interface AsyncButtonProps {
	children: React.ReactElement<ButtonProps>;
	isLoading: boolean;
	label: string;
}
interface ButtonProps {
	onClick?: () => void;
	className?: string;
	style?: React.HTMLAttributes<string>;
}
const loadingStyle = {
	display: "flex",
	padding: "0 20px",
	alignItems: "center",
	justifyContent: " center",
	width: "100%",
	color: "white",
};
const AsyncButton: React.FC<AsyncButtonProps> = ({
	children,
	isLoading,
	label,
}) => {
	const buttonProps = {
		disabled: isLoading,
		style: children.props.style,
		children: isLoading ? (
			<div style={loadingStyle}>
				<ClipLoader
					size={20}
					color="white"
				/>
			</div>
		) : (
			label
		),
	};

	return React.cloneElement(children, buttonProps);
};

export default AsyncButton;
