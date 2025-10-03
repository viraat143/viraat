
import React from 'react';

interface NeonInputProps {
    value: string;
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const NeonInput: React.FC<NeonInputProps> = ({ value, onChange }) => {
    return (
        <div className="mb-6">
            <label htmlFor="prompt" className="block text-lg font-semibold text-gray-200 mb-2">
                Creative Instructions
            </label>
            <textarea
                id="prompt"
                value={value}
                onChange={onChange}
                rows={4}
                placeholder="e.g., 'Model holding the juice bottle in a sunny park...'"
                className="w-full bg-gray-900/50 text-gray-200 rounded-lg border-2 border-fuchsia-500/50 focus:border-fuchsia-400 focus:ring-0 focus:shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all duration-300 p-3 resize-none"
            />
        </div>
    );
};
