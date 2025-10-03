
import React from 'react';

interface OutputDisplayProps {
    originalImage: string | null;
    generatedImage: string;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ originalImage, generatedImage }) => {
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = 'VIRAAT143-product-shoot.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="w-full space-y-4 animate-fade-in">
            <div className="grid grid-cols-2 gap-2">
                <div>
                    <h4 className="text-sm font-semibold text-center mb-1 text-gray-300">Original</h4>
                    <img src={originalImage || ''} alt="Original Product" className="w-full rounded-md object-cover aspect-square" />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-center mb-1 text-blue-300">Generated</h4>
                    <img src={generatedImage} alt="Generated Photoshoot" className="w-full rounded-md object-cover aspect-square" />
                </div>
            </div>
            <button
                onClick={handleDownload}
                className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] border-2 border-blue-500"
            >
                Download Image
            </button>
        </div>
    );
};
