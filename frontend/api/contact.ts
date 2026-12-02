// POST /api/contact
import { contactSchema } from "./_lib/contactSchema.js";
import {
    sendContactEmail,
    // sendConfirmationEmail
} from "./_lib/contactEmail.js";
import { z } from "zod";
import { isRateLimited } from "./_lib/contactSecurity.js";

export async function POST(request: Request) {
    let body: unknown
    try {
        body = await request.json();
    } catch (error) {
        return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
        const { fieldErrors } = z.flattenError(parsed.error)
        console.log(fieldErrors)
        return Response.json(
            { fieldErrors: fieldErrors },
            { status: 400 },
        )
    }

    // Honeypot: real users leave this empty.
    if (parsed.data.website) {
        return Response.json({ ok: true })
    }
    // Limit people from spamming
    if (await isRateLimited(request)) {
        return Response.json({ error: "Too many contact requests" }, { status: 429 })
    }

    const contact = await sendContactEmail(parsed.data)
    if (!contact.success) {
        return Response.json({ error: contact.error }, { status: 502 })
    }

    // Confirmation failure shouldn't prevent contact email
    // const confirmationSent = await sendConfirmationEmail(parsed.data)

    return Response.json({
        ok: true,
        // confirmationSent: confirmationSent
    })
}