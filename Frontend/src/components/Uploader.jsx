import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, CheckCircle } from 'lucide-react';

function Uploader({ onUpload }) {
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    handleFiles(selectedFiles);
  };

  const handleFiles = (newFiles) => {
    const imageFiles = newFiles.filter(file => file.type.startsWith('image/'));
    const filesWithMetadata = imageFiles.map(file => ({
      file,
      id: Date.now() + Math.random(),
      progress: 0,
      status: 'pending', // pending, uploading, completed, error
      title: file.name.replace(/\.[^/.]+$/, ''),
      caption: '',
      altText: '',
      tags: []
    }));
    
    setFiles(prev => [...prev, ...filesWithMetadata]);
  };

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const updateFileMetadata = (fileId, field, value) => {
    setFiles(prev => prev.map(f => 
      f.id === fileId ? { ...f, [field]: value } : f
    ));
  };

  const simulateUpload = (fileData) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target.result;
        
        // Simulate upload progress
        let progress = 0;
        const interval = setInterval(() => {
          progress += Math.random() * 30;
          if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setFiles(prev => prev.map(f => 
              f.id === fileData.id 
                ? { ...f, progress: 100, status: 'completed' }
                : f
            ));

            resolve({
              url: imageUrl,
              title: fileData.title,
              caption: fileData.caption,
              altText: fileData.altText,
              tags: fileData.tags.length > 0 ? fileData.tags.split(',').map(t => t.trim()) : []
            });
          } else {
            setFiles(prev => prev.map(f => 
              f.id === fileData.id 
                ? { ...f, progress: Math.round(progress), status: 'uploading' }
                : f
            ));
          }
        }, 200);
      };
      reader.readAsDataURL(fileData.file);
    });
  };

  const handleUploadAll = async () => {
    const pendingFiles = files.filter(f => f.status === 'pending');
    
    try {
      const uploadPromises = pendingFiles.map(simulateUpload);
      const uploadedImages = await Promise.all(uploadPromises);
      onUpload(uploadedImages);
      
      // Clear completed files after a short delay
      setTimeout(() => {
        setFiles(prev => prev.filter(f => f.status !== 'completed'));
      }, 2000);
    } catch (error) {
      console.error('Upload error:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Images</h2>
        <p className="text-gray-600">Add beautiful images to your gallery</p>
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={() => setDragOver(true)}
        onDragLeave={() => setDragOver(false)}
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragOver 
            ? 'border-blue-400 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          <div className="flex justify-center">
            <Upload className="w-12 h-12 text-gray-400" />
          </div>
          <div>
            <p className="text-lg font-medium text-gray-900">Drop images here or click to browse</p>
            <p className="text-gray-500">Supports JPG, PNG, GIF up to 10MB each</p>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Choose Files
          </button>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Files ({files.length})
            </h3>
            <button
              onClick={handleUploadAll}
              disabled={files.every(f => f.status !== 'pending')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Upload All
            </button>
          </div>

          <div className="space-y-4">
            {files.map((fileData) => (
              <FileItem
                key={fileData.id}
                fileData={fileData}
                onRemove={removeFile}
                onUpdateMetadata={updateFileMetadata}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FileItem({ fileData, onRemove, onUpdateMetadata }) {
  const [preview, setPreview] = useState(null);
  const [expanded, setExpanded] = useState(false);

  React.useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(fileData.file);
  }, [fileData.file]);

  const getStatusIcon = () => {
    switch (fileData.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'uploading':
        return <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />;
      default:
        return <ImageIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center space-x-4">
        {/* Preview */}
        <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
          {preview && (
            <img src={preview} alt="" className="w-full h-full object-cover" />
          )}
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            {getStatusIcon()}
            <p className="text-sm font-medium text-gray-900 truncate">
              {fileData.file.name}
            </p>
          </div>
          <p className="text-sm text-gray-500">
            {(fileData.file.size / 1024 / 1024).toFixed(2)} MB
          </p>
          
          {/* Progress Bar */}
          {fileData.status === 'uploading' && (
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${fileData.progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            {expanded ? 'Less' : 'Edit'}
          </button>
          <button
            onClick={() => onRemove(fileData.id)}
            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metadata Form */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={fileData.title}
              onChange={(e) => onUpdateMetadata(fileData.id, 'title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Alt Text
            </label>
            <input
              type="text"
              value={fileData.altText}
              onChange={(e) => onUpdateMetadata(fileData.id, 'altText', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Caption
            </label>
            <textarea
              value={fileData.caption}
              onChange={(e) => onUpdateMetadata(fileData.id, 'caption', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={fileData.tags}
              onChange={(e) => onUpdateMetadata(fileData.id, 'tags', e.target.value)}
              placeholder="e.g., nature, landscape, sunset"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Uploader;