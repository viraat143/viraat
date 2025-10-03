
import React from 'react';

interface NeonButtonProps {
    onClick: () => void;
    children: React.ReactNode;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: 'primary' | 'secondary';
}

export const NeonButton: React.FC<NeonButtonProps> = ({ 
    onClick, 
    children, 
    disabled = false, 
    fullWidth = false,
    variant = 'primary' 
}) => {
    const primaryClasses = 'bg-cyan-500/80 text-white border-cyan-400 hover:bg-cyan-400/80 hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]';
    const secondaryClasses = 'bg-fuchsia-500/80 text-white border-fuchsia-400 hover:bg-fuchsia-400/80 hover:shadow-[0_0_25px_rgba(217,70,239,0.6)]';

    const baseClasses = `
        py-3 px-6 rounded-lg font-bold text-lg border-2 
        transition-all duration-300 transform
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
    `;

    const disabledClasses = 'disabled:bg-gray-700 disabled:border-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:shadow-none';
    const widthClass = fullWidth ? 'w-full' : '';
    const variantClasses = variant === 'primary' ? primaryClasses : secondaryClasses;

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses} ${disabledClasses} ${widthClass}`}
        >
            {children}
        </button>
    );
};
