import type { ChangeEvent, HTMLInputTypeAttribute } from "react";

interface Props {
    label: string;
    name: string;
    type?: HTMLInputTypeAttribute;
    value: string;
    placeholder?: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void; //Lo oocupamos para recibiur el target del evento y usar State
    'data-testid'?: string;
}

export const TextField = ({ label, name, type, value, placeholder, onChange }: Props) => {
    return (
        <>
            <div>
                <label htmlFor={label} data-testid='etiqueta'>{label}</label>
                <input type={type} id={name} name={name} value={value} placeholder={placeholder}
                    onChange={onChange}

                />
            </div>
        </>
    )
}
