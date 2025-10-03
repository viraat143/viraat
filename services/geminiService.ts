
import { GoogleGenAI, Modality } from '@google/genai';
import { StylePreset, AspectRatio } from '../types';
import { base64ToMimeType } from '../utils/fileUtils';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getStylePrompt = (style: StylePreset): string => {
    switch (style) {
        case StylePreset.Studio:
            return "Create a professional studio photoshoot aesthetic with clean lighting, a minimalist background, and sharp focus on the product.";
        case StylePreset.Lifestyle:
            return "Create an outdoor lifestyle aesthetic with natural, bright lighting, a candid feel, and an environment that complements the product.";
        case StylePreset.Social:
            return "Create a vibrant, eye-catching social media aesthetic, similar to a high-quality Instagram post, with trendy colors and a dynamic composition.";
        case StylePreset.Ecommerce:
            return "Create a classic e-commerce image with a pure white or light gray background, perfect lighting to show product details, and no distractions.";
        default:
            return "Create a high-quality product photoshoot image.";
    }
};

export const generateStockModels = async (): Promise<string[]> => {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: 'Generate 4 diverse, full-body portraits of professional fashion models (2 male, 2 female) in a studio setting. They should be looking at the camera with neutral expressions. Use varied, neutral backgrounds. The images should be photorealistic.',
        config: {
            numberOfImages: 4,
            outputMimeType: 'image/jpeg',
            aspectRatio: '1:1',
        },
    });

    return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
};

export const generateComposition = async (
    modelImageBase64: string,
    productImageBase64: string,
    userPrompt: string,
    style: StylePreset,
    aspectRatio: AspectRatio
): Promise<string> => {
    const modelMimeType = base64ToMimeType(modelImageBase64);
    const productMimeType = base64ToMimeType(productImageBase64);
    
    const finalPrompt = `
        **Primary Goal:** Seamlessly integrate the product from the second image into the scene of the first image (the model photo), following the user's instructions.
        
        **User Instructions:** "${userPrompt || 'Place the product naturally in the model\'s hands or nearby.'}"

        **Style Instructions:** ${getStylePrompt(style)}

        **Technical Requirements:**
        - The final image must have an aspect ratio of ${aspectRatio}.
        - Ensure lighting, shadows, and perspective on the integrated product match the model's environment perfectly.
        - The final result should be a single, cohesive, photorealistic image. Do not show the original product image in the final output.
    `;

    const modelImagePart = {
        inlineData: {
            data: modelImageBase64.split(',')[1],
            mimeType: modelMimeType
        }
    };

    const productImagePart = {
        inlineData: {
            data: productImageBase64.split(',')[1],
            mimeType: productMimeType
        }
    };
    
    const textPart = { text: finalPrompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [modelImagePart, productImagePart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error('AI did not return an image. Please try a different prompt.');
};
