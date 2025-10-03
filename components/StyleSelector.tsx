
import React from 'react';
import { StylePreset } from '../types';

interface StyleSelectorProps {
    selectedStyle: StylePreset;
    onSelectStyle: (style: StylePreset) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
    const styles = Object.values(StylePreset);
    return (
        <div className="mb-6">
            <h3 className="block text-lg font-semibold text-gray-200 mb-3">Style Presets</h3>
            <div className="grid grid-cols-2 gap-2">
                {styles.map((style) => (
                    <button
                        key={style}
                        onClick={() => onSelectStyle(style)}
                        className={`py-2 px-3 text-sm rounded-md transition-all duration-300 font-semibold border-2
                            ${selectedStyle === style 
                                ? 'bg-fuchsia-500/20 border-fuchsia-400 text-white shadow-[0_0_10px_rgba(217,70,239,0.4)]' 
                                : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-fuchsia-500/10 hover:border-fuchsia-500/50'
                            }`}
                    >
                        {style}
                    </button>
                ))}
            </div>
        </div>
    );
};
