import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonTone = 'primary' | 'positive' | 'negative';
export type ButtonSize = 'xsmall' | 'small' | 'medium' | 'large';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    tone?: ButtonTone;
    size?: ButtonSize;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
}
export declare function Button({ className, variant, tone, size, leadingIcon, trailingIcon, children, type, ...props }: ButtonProps): import("react/jsx-runtime").JSX.Element;
