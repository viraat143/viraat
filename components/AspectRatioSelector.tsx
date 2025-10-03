
import React from 'react';
import { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
    selectedAspectRatio: AspectRatio;
    onSelectAspectRatio: (ratio: AspectRatio) => void;
}

export const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedAspectRatio, onSelectAspectRatio }) => {
    const ratios = Object.values(AspectRatio);
    return (
        <div>
            <label htmlFor="aspect-ratio" className="block text-lg font-semibold text-gray-200 mb-2">
                Image Size
            </label>
            <select
                id="aspect-ratio"
                value={selectedAspectRatio}
                onChange={(e) => onSelectAspectRatio(e.target.value as AspectRatio)}
                className="w-full bg-gray-900/50 text-gray-200 rounded-lg border-2 border-fuchsia-500/50 focus:border-fuchsia-400 focus:ring-0 focus:shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all duration-300 p-3"
            >
                {ratios.map((ratio) => (
                    <option key={ratio} value={ratio}>
                        {ratio}
                    </option>
                ))}
            </select>
        </div>
    );
};
