export function convertDateToLocalInputFormat(utcDateString: string | null) {
	if (utcDateString === null) return null;
	try {
		const utcDate = new Date(utcDateString);

		if (isNaN(utcDate.getTime())) {
			return null; // Invalid date string
		}

		const year = utcDate.getFullYear();
		const month = String(utcDate.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
		const day = String(utcDate.getDate()).padStart(2, "0");
		const hours = String(utcDate.getHours()).padStart(2, "0");
		const minutes = String(utcDate.getMinutes()).padStart(2, "0");

		return `${year}-${month}-${day}T${hours}:${minutes}`;
	} catch (error) {
		console.error("Error converting date:", error);
		return null; // Handle potential errors gracefully
	}
}
