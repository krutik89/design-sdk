import type { AnchorHTMLAttributes, ReactNode } from 'react';
import type { ButtonSize, ButtonTone } from '../Button/Button';
import '../Button/Button.css';
export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    tone?: ButtonTone;
    size?: ButtonSize;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
}
export declare function LinkButton({ className, tone, size, leadingIcon, trailingIcon, children, ...props }: LinkButtonProps): import("react/jsx-runtime").JSX.Element;
