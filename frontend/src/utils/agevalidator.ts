export const isAgeGreaterThan18 = (dob: string | undefined) => {
	if (dob === undefined) return;
	const birthDate = new Date(dob); // Convert input date to a Date object
	const today = new Date(); // Get the current date

	// Calculate age in years
	let age = today.getFullYear() - birthDate.getFullYear();
	const monthDiff = today.getMonth() - birthDate.getMonth();
	const dayDiff = today.getDate() - birthDate.getDate();

	// Adjust age if the current date is before the birthdate this year
	if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
		age--;
	}

	// Check if age is greater than 18
	return age > 18;
};
