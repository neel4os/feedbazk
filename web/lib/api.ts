const API_BASE_URL =
    process.env.NODE_ENV === "development" ? "http://localhost:1323" : "";

export async function sendCode(email: string) {
    return fetch(`${API_BASE_URL}/api/email-codes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    });
}
