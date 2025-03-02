export default function formatDate(date: string): { date: string; time: string } {
    const dateObj = new Date(Number(date));

    return {
        date: dateObj.toLocaleDateString('en-AU'),
        time: dateObj.toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
}
