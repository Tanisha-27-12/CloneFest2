import React, { useState } from 'react';
import { Sparkles, Download } from 'lucide-react';

function AIImageGenerator({ onImagesGenerated }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    
    try {
      // Simulate AI image generation with placeholder images
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const mockGeneratedImages = [
        {
          url: `https://picsum.photos/800/600?random=${Date.now()}&blur=0`,
          title: `AI Generated: ${prompt}`,
          caption: `Generated from prompt: "${prompt}"`,
          altText: `AI generated image based on: ${prompt}`,
          tags: ['ai-generated', ...prompt.split(' ').slice(0, 3)]
        },
        {
          url: `https://picsum.photos/800/600?random=${Date.now() + 1}&blur=0`,
          title: `AI Generated: ${prompt} (Variant)`,
          caption: `Alternative generation from prompt: "${prompt}"`,
          altText: `AI generated image variant based on: ${prompt}`,
          tags: ['ai-generated', ...prompt.split(' ').slice(0, 3)]
        }
      ];

      setGeneratedImages(mockGeneratedImages);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToGallery = () => {
    if (generatedImages.length > 0) {
      onImagesGenerated(generatedImages);
      setGeneratedImages([]);
      setPrompt('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Sparkles className="w-6 h-6 text-purple-600" />
        <h3 className="text-xl font-semibold text-gray-900">AI Image Generator</h3>
      </div>

      <form onSubmit={handleGenerate} className="mb-6">
        <div className="mb-4">
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Describe what you want to create
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="A beautiful sunset over mountains, digital art style..."
          />
        </div>
        
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Generating magical images...</span>
            </div>
          ) : (
            'Generate Images'
          )}
        </button>
      </form>

      {generatedImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-medium text-gray-900">Generated Images</h4>
            <button
              onClick={handleSaveToGallery}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Save to Gallery</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedImages.map((image, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
                <img
                  src={image.url}
                  alt={image.altText}
                  className="w-full h-48 object-cover"
                />
                <div className="p-3">
                  <h5 className="font-medium text-gray-900 text-sm">{image.title}</h5>
                  <p className="text-xs text-gray-600 mt-1">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AIImageGenerator;