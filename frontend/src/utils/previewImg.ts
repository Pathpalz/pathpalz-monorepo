export const PreviewImage = (file: File, setPreviewUrl: (value: string) => void) => {
	// Generate preview URL
	const reader = new FileReader();
	reader.onload = () => {
		setPreviewUrl(reader.result as string);
	};
	reader.readAsDataURL(file);
};
