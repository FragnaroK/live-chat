export function errorResponse(resp: any, code: number, message: string) {
    console.error(code, message);
    return resp.status(code).json({ error: message });
}
