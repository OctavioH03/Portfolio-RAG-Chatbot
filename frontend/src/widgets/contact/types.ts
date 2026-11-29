export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
    website: string;
}

export interface ContactResponse {
    ok: boolean;
    confirmationSent?: boolean;
    error?: string;
    fieldErrors?: Record<string, string[] | undefined>;
}