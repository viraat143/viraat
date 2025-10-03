
import React, { useRef } from 'react';

interface ImageUploaderProps {
    title: string;
    onImageUpload: (file: File) => void;
    imagePreview: string | null;
}

const PlaceholderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageUpload, imagePreview }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            onImageUpload(event.target.files[0]);
        }
    };

    const handleClick = () => {
        inputRef.current?.click();
    };

    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">{title}</h3>
            <div
                onClick={handleClick}
                className="cursor-pointer relative w-full aspect-square bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 hover:border-cyan-400 transition-all duration-300 flex items-center justify-center overflow-hidden"
            >
                <input
                    type="file"
                    ref={inputRef}
                    onChange={handleFileChange}
                    accept="image/png, image/jpeg, image/webp"
                    className="hidden"
                />
                {imagePreview ? (
                    <img src={imagePreview} alt={title} className="w-full h-full object-cover" />
                ) : (
                    <div className="text-center">
                        <PlaceholderIcon />
                        <p className="mt-2 text-sm text-gray-400">Click to upload</p>
                    </div>
                )}
            </div>
        </div>
    );
};
