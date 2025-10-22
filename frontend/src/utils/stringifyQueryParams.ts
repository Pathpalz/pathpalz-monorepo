export default function generateQueryString(
	queryParams: Record<string, string | number | boolean>
): string {
	return new URLSearchParams(
		Object.entries(queryParams).reduce((acc, [key, value]) => {
			acc[key] = value.toString();
			return acc;
		}, {} as Record<string, string>)
	).toString();
}
