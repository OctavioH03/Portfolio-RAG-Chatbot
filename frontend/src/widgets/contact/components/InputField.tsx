interface InputFieldProps {
    errors?: string[];
    children: React.ReactNode;
}

export function InputField({ errors, children }: InputFieldProps) {
    return (
        <div className="flex flex-col">
            {children}
            <p className="font-body text-xs text-red-600">
                {errors?.[0]}
            </p>
        </div>
    )
}