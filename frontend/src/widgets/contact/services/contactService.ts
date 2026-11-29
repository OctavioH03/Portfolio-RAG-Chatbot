import type {
    ContactFormData,
    ContactResponse
} from "../types";

export async function sendContactMessage(data: ContactFormData): Promise<ContactResponse> {
    try {
        const response = await fetch("http://localhost:3000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result: ContactResponse = await response.json();
        console.log(result)

        if (!response.ok) {
            return {
                ok: false,
                error: result.error ?? "Something went wrong. Please try again.",
                fieldErrors: result.fieldErrors ?? undefined,
                confirmationSent: result.confirmationSent
            };
        }

        return result;

    } catch (error) {
        return {
            ok: false,
            error: "Unable to reach the server. Please try again later."
        }
    }
}