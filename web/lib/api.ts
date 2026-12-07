export async function sendCode(email: string) {
    return fetch("/api/email-codes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    });
}