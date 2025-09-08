import React, { useState } from 'react';
import { Search, Upload, Image as ImageIcon } from 'lucide-react';

function VectorSearch({ images }) {
  const [searchType, setSearchType] = useState('text'); // 'text' or 'image'
  const [textQuery, setTextQuery] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleTextSearch = async (e) => {
    e.preventDefault();
    if (!textQuery.trim()) return;

    setLoading(true);
    
    try {
      // Simulate semantic search
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock semantic matching based on tags and descriptions
      const results = images.filter(img => {
        const searchableText = [
          img.title,
          img.caption,
          ...(img.tags || [])
        ].join(' ').toLowerCase();
        
        const queryWords = textQuery.toLowerCase().split(' ');
        return queryWords.some(word => searchableText.includes(word));
      }).slice(0, 6);
      
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageSearch = async (e) => {
    e.preventDefault();
    if (!imageFile) return;

    setLoading(true);
    
    try {
      // Simulate image-to-image search
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock similar image results (randomly select images for demo)
      const shuffled = [...images].sort(() => 0.5 - Math.random());
      const results = shuffled.slice(0, 4);
      
      setSearchResults(results);
    } catch (error) {
      console.error('Image search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Search className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-semibold text-gray-900">Advanced Search</h3>
      </div>

      {/* Search Type Toggle */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
        <button
          onClick={() => setSearchType('text')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            searchType === 'text'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Text Search</span>
        </button>
        <button
          onClick={() => setSearchType('image')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            searchType === 'image'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Image Search</span>
        </button>
      </div>

      {/* Search Forms */}
      {searchType === 'text' ? (
        <form onSubmit={handleTextSearch} className="mb-6">
          <div className="mb-4">
            <label htmlFor="textQuery" className="block text-sm font-medium text-gray-700 mb-2">
              Semantic Text Search
            </label>
            <input
              type="text"
              id="textQuery"
              value={textQuery}
              onChange={(e) => setTextQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe what you're looking for..."
            />
          </div>
          <button
            type="submit"
            disabled={loading || !textQuery.trim()}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleImageSearch} className="mb-6">
          <div className="mb-4">
            <label htmlFor="imageFile" className="block text-sm font-medium text-gray-700 mb-2">
              Find Similar Images
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="file"
                id="imageFile"
                accept="image/*"
                onChange={handleFileChange}
                className="flex-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <Upload className="w-5 h-5 text-gray-400" />
            </div>
            {imageFile && (
              <p className="text-sm text-green-600 mt-2">
                Selected: {imageFile.name}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading || !imageFile}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Finding Similar Images...' : 'Find Similar'}
          </button>
        </form>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">
            Search Results ({searchResults.length})
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {searchResults.map((image) => (
              <div key={image.id} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <img
                  src={image.url}
                  alt={image.altText || image.title}
                  className="w-full h-24 object-cover"
                />
                <div className="p-2">
                  <h5 className="text-sm font-medium text-gray-900 truncate">
                    {image.title}
                  </h5>
                  {image.tags && image.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {image.tags.slice(0, 2).map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs bg-blue-100 text-blue-700 px-1 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center py-8">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">
            {searchType === 'text' ? 'Analyzing semantic meaning...' : 'Analyzing visual similarity...'}
          </p>
        </div>
      )}
    </div>
  );
}

export default VectorSearch;