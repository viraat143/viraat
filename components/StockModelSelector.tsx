
import React from 'react';
import { NeonButton } from './NeonButton';

interface StockModelSelectorProps {
    stockModels: string[];
    onSelectModel: (imageBase64: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

export const StockModelSelector: React.FC<StockModelSelectorProps> = ({ stockModels, onSelectModel, onGenerate, isLoading }) => {
    return (
        <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Or Select a Stock Model</h3>
            <p className="text-sm text-gray-400 mb-4">No model photo? Generate one with AI.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 mb-4 h-48 overflow-y-auto pr-2">
                {stockModels.map((model, index) => (
                    <div
                        key={index}
                        className="aspect-square rounded-md overflow-hidden cursor-pointer border-2 border-transparent hover:border-fuchsia-500 transition-all duration-300"
                        onClick={() => onSelectModel(model)}
                    >
                        <img src={model} alt={`Stock model ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
            <NeonButton onClick={onGenerate} disabled={isLoading} fullWidth variant="secondary">
                {isLoading ? 'Generating...' : 'Generate New Models'}
            </NeonButton>
        </div>
    );
};
