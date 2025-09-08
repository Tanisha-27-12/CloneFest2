import React, { useState } from 'react';
import { Search, Upload, Image as ImageIcon } from 'lucide-react';

function VectorSearch({ images, theme }) {
  const [searchType, setSearchType] = useState('text'); // 'text' or 'image'
  const [textQuery, setTextQuery] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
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
          img.title || '',
          img.caption || '',
          ...(img.tags || [])
        ].join(' ').toLowerCase();
        
        const queryWords = textQuery.toLowerCase().split(' ');
        return queryWords.some(word => 
          word.length > 2 && searchableText.includes(word)
        );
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
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImageFile = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  return (
    <div className="rounded-lg shadow-md p-6 transition-all duration-300"
         style={{ 
           backgroundColor: theme.background,
           border: `1px solid ${theme.secondary}30`,
           color: theme.text
         }}>
      <div className="flex items-center space-x-2 mb-6">
        <Search className="w-6 h-6" style={{ color: theme.primary }} />
        <h3 className="text-xl font-semibold" style={{ color: theme.text }}>Advanced Search</h3>
      </div>

      {/* Search Type Toggle */}
      <div className="flex space-x-1 rounded-lg p-1 mb-6"
           style={{ backgroundColor: theme.secondary + '20' }}>
        <button
          onClick={() => setSearchType('text')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
            searchType === 'text' ? 'shadow-sm' : 'hover:opacity-70'
          }`}
          style={{
            backgroundColor: searchType === 'text' ? theme.background : 'transparent',
            color: searchType === 'text' ? theme.primary : theme.secondary,
            border: searchType === 'text' ? `1px solid ${theme.primary}30` : 'none'
          }}
        >
          <Search className="w-4 h-4" />
          <span>Text Search</span>
        </button>
        <button
          onClick={() => setSearchType('image')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
            searchType === 'image' ? 'shadow-sm' : 'hover:opacity-70'
          }`}
          style={{
            backgroundColor: searchType === 'image' ? theme.background : 'transparent',
            color: searchType === 'image' ? theme.primary : theme.secondary,
            border: searchType === 'image' ? `1px solid ${theme.primary}30` : 'none'
          }}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Image Search</span>
        </button>
      </div>

      {/* Search Forms */}
      {searchType === 'text' ? (
        <form onSubmit={handleTextSearch} className="mb-6">
          <div className="mb-4">
            <label htmlFor="textQuery" className="block text-sm font-medium mb-2"
                   style={{ color: theme.text }}>
              Semantic Text Search
            </label>
            <input
              type="text"
              id="textQuery"
              value={textQuery}
              onChange={(e) => setTextQuery(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200"
              style={{ 
                borderColor: theme.secondary,
                backgroundColor: theme.background,
                color: theme.text,
                '--tw-ring-color': theme.primary
              }}
              placeholder="Describe what you're looking for..."
            />
          </div>
          <button
            type="submit"
            disabled={loading || !textQuery.trim()}
            className="w-full py-2 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:opacity-90"
            style={{ 
              backgroundColor: theme.primary,
              color: 'white'
            }}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleImageSearch} className="mb-6">
          <div className="mb-4">
            <label htmlFor="imageFile" className="block text-sm font-medium mb-2"
                   style={{ color: theme.text }}>
              Find Similar Images
            </label>
            
            {!imageFile ? (
              <div className="flex items-center justify-center w-full">
                <label htmlFor="imageFile" 
                       className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                       style={{ 
                         borderColor: theme.secondary,
                         backgroundColor: theme.secondary + '10'
                       }}>
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-2" style={{ color: theme.secondary }} />
                    <p className="text-sm" style={{ color: theme.text }}>
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs" style={{ color: theme.secondary }}>
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                  <input
                    id="imageFile"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border"
                     style={{ 
                       borderColor: theme.secondary + '30',
                       backgroundColor: theme.secondary + '10'
                     }}>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden"
                         style={{ backgroundColor: theme.secondary + '20' }}>
                      {imagePreview && (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium" style={{ color: theme.text }}>
                        {imageFile.name}
                      </p>
                      <p className="text-xs" style={{ color: theme.secondary }}>
                        {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearImageFile}
                    className="text-sm px-3 py-1 rounded-md hover:opacity-80 transition-opacity"
                    style={{ 
                      backgroundColor: theme.secondary + '20',
                      color: theme.secondary
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <button
            type="submit"
            disabled={loading || !imageFile}
            className="w-full py-2 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:opacity-90"
            style={{ 
              backgroundColor: theme.primary,
              color: 'white'
            }}
          >
            {loading ? 'Finding Similar Images...' : 'Find Similar'}
          </button>
        </form>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4"
               style={{ borderColor: theme.primary, borderTopColor: 'transparent' }}></div>
          <p style={{ color: theme.secondary }}>
            {searchType === 'text' ? 'Analyzing semantic meaning...' : 'Analyzing visual similarity...'}
          </p>
        </div>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && !loading && (
        <div>
          <h4 className="text-lg font-medium mb-4" style={{ color: theme.text }}>
            Search Results ({searchResults.length})
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {searchResults.map((image) => (
              <div key={image.id} 
                   className="rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 border cursor-pointer"
                   style={{ 
                     backgroundColor: theme.secondary + '10',
                     borderColor: theme.secondary + '30'
                   }}>
                <img
                  src={image.url}
                  alt={image.altText || image.title}
                  className="w-full h-24 object-cover"
                />
                <div className="p-2">
                  <h5 className="text-sm font-medium truncate" style={{ color: theme.text }}>
                    {image.title}
                  </h5>
                  {image.tags && image.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {image.tags.slice(0, 2).map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs px-1 py-0.5 rounded"
                          style={{ 
                            backgroundColor: theme.accent + '20',
                            color: theme.accent
                          }}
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

      {/* No Results */}
      {searchResults.length === 0 && !loading && (textQuery || imageFile) && (
        <div className="text-center py-8">
          <Search className="w-12 h-12 mx-auto mb-4" style={{ color: theme.secondary }} />
          <p className="text-lg font-medium mb-2" style={{ color: theme.text }}>No results found</p>
          <p style={{ color: theme.secondary }}>
            Try different search terms or upload a different image
          </p>
        </div>
      )}
    </div>
  );
}

export default VectorSearch;