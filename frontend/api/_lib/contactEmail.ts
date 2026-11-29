// RESEND email logic
import dotenv from 'dotenv';
dotenv.config();
import { Resend } from 'resend';
import type { ContactFormData } from './contactSchema.js';

const resend = new Resend(process.env.RESEND_API_KEY);
const contactFrom = process.env.CONTACT_FROM as string;
const contactTo = process.env.CONTACT_TO as string;

export async function sendContactEmail(contactFormData: ContactFormData) {
    try {
        const { error: contactError } = await resend.emails.send({
            from: `Portfolio Contact <${contactFrom}>`,
            to: contactTo,
            replyTo: contactFormData.email,
            subject: `Portfolio Contact: ${contactFormData.subject}`,
            text: `
    Name: ${contactFormData.name}
    Email: ${contactFormData.email}
    
    Message: 
    ${contactFormData.message}
            `
        })
        if (contactError) {
            console.error("Contact email error:", contactError);
            return {
                success: false,
                error: contactError
            }
        }
        return { success: true };
    } catch (error) {
        console.error("Contact email exception:", error);
        return {
            success: false,
            error: error
        }
    }
}

// Resend dev only allows sending to your own email address without a private domain

// export async function sendConfirmationEmail(contactFormData: ContactFormData) {

//     try {
//         const { error: confirmationError } = await resend.emails.send({
//             from: process.env.CONTACT_FROM!,
//             to: contactFormData.email,
//             subject: "Thank you for reaching out!",
//             text: `
// Hi ${contactFormData.name},

// Thanks for reaching out through my portfolio!

// I've received your message and will get back to you as soon as possible.

// Best regards,
// Octavio
//     `,
//         });

//         if (confirmationError) {
//             console.error("Confirmation email error:", confirmationError)
//             return {
//                 success: false,
//                 error: confirmationError
//             }
//         }
//         return { success: true };
//     } catch (error) {
//         console.error("Confirmation email exception:", error);
//         return {
//             success: false,
//             error: error
//         }
//     }

// }