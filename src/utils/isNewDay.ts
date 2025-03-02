import formatDate from "./formatDate";

export default function isNewDay(date1: string, date2?: string): boolean {
	if (!date2) return true;

	const formatedDate1 = formatDate(date1);
	const formatedDate2 = formatDate(date2);

	return formatedDate1.date !== formatedDate2.date;
}
