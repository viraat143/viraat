
import React from 'react';

interface LoaderProps {
    message: string;
}

export const Loader: React.FC<LoaderProps> = ({ message }) => {
    return (
        <div className="text-center">
            <div className="w-16 h-16 border-4 border-dashed border-cyan-400 rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-lg text-cyan-300 font-semibold">{message}</p>
        </div>
    );
};
