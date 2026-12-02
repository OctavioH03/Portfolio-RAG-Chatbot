import { useState } from "react";
import type { ContactFormData } from "../types";
import { sendContactMessage } from "../services/contactService";
import { Button } from "../../../shared/ui/Button";
import { RiDeleteBin6Fill, RiSendPlaneFill } from "react-icons/ri";
import { InputField } from "./InputField";


export function ContactForm() {
    // DEVELOPEMNT TESTING
    const [formData, setFormData] = useState<ContactFormData>({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
    });

    const [status, setStatus] = useState<
        "idle" | "submitting" | "success" | "error"
    >("idle");

    const [error, setError] = useState("");

    const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setStatus("submitting");
        setError("");
        setFieldErrors({});

        const result = await sendContactMessage(formData);

        if (!result.ok) {
            setStatus("error");
            setError(result.error ?? "Failed to send message.");
            setFieldErrors(result.fieldErrors ?? {})
            return;
        }

        setStatus("success");
    };

    const handleClear = () => {
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
            website: "",
        });
    }

    const fieldClass = "font-body text-text-primary text-base w-full rounded-md border-2 border-background-secondary px-3 py-2 placeholder:text-text-muted focus:outline-none focus:border-accent-secondary";

    return (
        <form className="flex flex-col gap-4 w-full px-10 pb-15 max-w-2xl" onSubmit={handleSubmit}>
            <InputField errors={fieldErrors.name}>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={fieldClass}
                />
            </InputField>

            <InputField errors={fieldErrors.email}>
                <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    required
                    className={fieldClass}
                />
            </InputField>

            <InputField errors={fieldErrors.subject}>
                <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    required
                    className={fieldClass}
                />
            </InputField>

            <InputField errors={fieldErrors.message}>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message"
                    required
                    className={fieldClass}
                />
            </InputField>


            {/* Honeypot field: hidden from legitimate users */}
            <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
            />

            <div className="flex justify-between gap-4">
                <Button
                    variantStyle="ghost"
                    color="primary"
                    size="sm"
                    className="col-span-1 gap-0.5 text-red-400"
                    type="button"
                    onClick={handleClear}
                >
                    <span>Clear</span>
                    <RiDeleteBin6Fill size={16}/>
                </Button>
                <Button
                    variantStyle="solid"
                    color="primary"
                    size="sm"
                    className="col-span-2"
                >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                    <RiSendPlaneFill size={20} />
                </Button>
            </div>

            <div className="font-body text-center text-sm">
                {status === "success" && (
                    <p className="text-green-600">
                        Message sent successfully!
                    </p>
                )}

                {status === "error" && (
                    <p className="text-red-600">
                        {error}
                    </p>
                )}
            </div>

        </form>
    );
}