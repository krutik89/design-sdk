import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ButtonTone } from '../Button/Button';
import '../Button/Button.css';
export type IconButtonSize = 'small' | 'medium' | 'large';
export type IconButtonEmphasis = 'subtle' | 'intense';
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    tone?: ButtonTone;
    size?: IconButtonSize;
    emphasis?: IconButtonEmphasis;
    icon: ReactNode;
}
export declare function IconButton({ className, tone, size, emphasis, icon, type, ...props }: IconButtonProps): import("react/jsx-runtime").JSX.Element;
