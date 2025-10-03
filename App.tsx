
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { NeonInput } from './components/NeonInput';
import { StyleSelector } from './components/StyleSelector';
import { AspectRatioSelector } from './components/AspectRatioSelector';
import { NeonButton } from './components/NeonButton';
import { OutputDisplay } from './components/OutputDisplay';
import { StockModelSelector } from './components/StockModelSelector';
import { Loader } from './components/Loader';
import { ParticleBackground } from './components/ParticleBackground';
import { fileToBase64 } from './utils/fileUtils';
import { generateStockModels, generateComposition } from './services/geminiService';
import { StylePreset, AspectRatio } from './types';

const App: React.FC = () => {
    const [modelImage, setModelImage] = useState<string | null>(null);
    const [productImage, setProductImage] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [selectedStyle, setSelectedStyle] = useState<StylePreset>(StylePreset.Studio);
    const [selectedAspectRatio, setSelectedAspectRatio] = useState<AspectRatio>(AspectRatio.Square);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [stockModels, setStockModels] = useState<string[]>([]);
    const [isGeneratingModels, setIsGeneratingModels] = useState<boolean>(false);

    const handleModelImageUpload = async (file: File) => {
        const base64 = await fileToBase64(file);
        setModelImage(base64);
    };

    const handleProductImageUpload = async (file: File) => {
        const base64 = await fileToBase64(file);
        setProductImage(base64);
        setGeneratedImage(null);
    };

    const handleGenerateStockModels = useCallback(async () => {
        setIsGeneratingModels(true);
        setError(null);
        try {
            const models = await generateStockModels();
            setStockModels(models);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to generate stock models.');
        } finally {
            setIsGeneratingModels(false);
        }
    }, []);

    const handleSelectStockModel = (imageBase64: string) => {
        setModelImage(imageBase64);
    };

    const handleGenerate = async () => {
        if (!modelImage || !productImage) {
            setError('Please upload both a model and a product image.');
            return;
        }
        setIsLoading(true);
        setLoadingMessage('Composing your vision...');
        setError(null);
        setGeneratedImage(null);

        try {
            const result = await generateComposition(modelImage, productImage, prompt, selectedStyle, selectedAspectRatio);
            setGeneratedImage(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-gray-900 text-white font-sans">
            <ParticleBackground />
            <div className="relative z-10 flex flex-col items-center p-4 sm:p-6 md:p-8">
                <Header />

                <main className="w-full max-w-7xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Inputs */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10">
                            <h2 className="text-xl font-bold text-cyan-300 mb-4">1. Upload Images</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                                <ImageUploader title="Product Photo" onImageUpload={handleProductImageUpload} imagePreview={productImage} />
                                <ImageUploader title="Model Photo" onImageUpload={handleModelImageUpload} imagePreview={modelImage} />
                            </div>
                        </div>
                         <StockModelSelector 
                            stockModels={stockModels} 
                            onSelectModel={handleSelectStockModel} 
                            onGenerate={handleGenerateStockModels}
                            isLoading={isGeneratingModels}
                         />
                    </div>
                    
                    {/* Middle Column: Controls */}
                    <div className="lg:col-span-4 space-y-6">
                         <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl border border-fuchsia-500/20 h-full flex flex-col shadow-lg shadow-fuchsia-500/10">
                            <div>
                                <h2 className="text-xl font-bold text-fuchsia-300 mb-4">2. Customize Your Shot</h2>
                                <NeonInput value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                                <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />
                                <AspectRatioSelector selectedAspectRatio={selectedAspectRatio} onSelectAspectRatio={setSelectedAspectRatio} />
                            </div>
                            <div className="mt-auto pt-6">
                                <NeonButton onClick={handleGenerate} disabled={isLoading || !modelImage || !productImage} fullWidth>
                                    {isLoading ? 'Generating...' : 'Generate Photoshoot'}
                                </NeonButton>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Output */}
                    <div className="lg:col-span-4">
                        <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl border border-blue-500/20 h-full shadow-lg shadow-blue-500/10">
                            <h2 className="text-xl font-bold text-blue-300 mb-4">3. Final Result</h2>
                             <div className="flex items-center justify-center h-full min-h-[300px] lg:min-h-0">
                                {isLoading && <Loader message={loadingMessage} />}
                                {error && <p className="text-red-400 text-center">{error}</p>}
                                {!isLoading && !error && generatedImage && (
                                    <OutputDisplay originalImage={productImage} generatedImage={generatedImage} />
                                )}
                                {!isLoading && !error && !generatedImage && (
                                    <div className="text-center text-gray-400">
                                        <p>Your generated product shoot will appear here.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
