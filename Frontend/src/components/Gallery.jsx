//gallery.jsx
import React, { useState, useEffect, useRef } from 'react';
import Lightbox from './Lightbox';

function Gallery({ images, onImageUpdate, onImageDelete, currentUser }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [visibleImages, setVisibleImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef();

  // Lazy loading implementation
  useEffect(() => {
    console.log('Setting up IntersectionObserver');
    const observer = new IntersectionObserver(
      (entries) => {
        console.log('IntersectionObserver callback triggered with', entries.length, 'entries');
        entries.forEach((entry) => {
          console.log('Processing entry:', {
            isIntersecting: entry.isIntersecting,
            imageId: entry.target.dataset.imageId,
            target: entry.target
          });
          if (entry.isIntersecting) {
            const imageId = parseInt(entry.target.dataset.imageId);
            console.log('Image entering viewport, adding to visible images:', imageId);
            setVisibleImages(prev => [...prev, imageId]);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observerRef.current = observer;
    console.log('IntersectionObserver created and stored');
    return () => observer.disconnect();
  }, []);

  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
  };

  const handleCloseLightbox = () => {
    setSelectedImageIndex(null);
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <span className="text-4xl text-gray-400">📸</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No images yet</h3>
        <p className="text-gray-600 mb-6">Start by uploading some beautiful images to your gallery</p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Image Gallery</h2>
        <p className="text-gray-600">{images.length} images in your collection</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image, index) => (
          console.log('Rendering ImageCard for image:', image.id, 'isVisible:', visibleImages.includes(image.id)),
          <ImageCard
            key={image.id}
            image={image}
            index={index}
            onClick={() => handleImageClick(index)}
            observer={observerRef.current}
            isVisible={visibleImages.includes(image.id)}
          />
        ))}
      </div>

      {selectedImageIndex !== null && (
        <Lightbox
          image={images[selectedImageIndex]}
          onClose={handleCloseLightbox}
          onNext={handleNextImage}
          onPrev={handlePrevImage}
          onUpdate={onImageUpdate}
          onDelete={onImageDelete}
          canEdit={currentUser && images[selectedImageIndex].userId === currentUser.id}
        />
      )}
    </>
  );
}

function ImageCard({ image, index, onClick, observer, isVisible }) {
  const cardRef = useRef();

  console.log('ImageCard render:', {
    imageId: image.id,
    isVisible: isVisible,
    hasObserver: !!observer
  });

  useEffect(() => {
    console.log('ImageCard useEffect for image:', image.id);
    const card = cardRef.current;
    if (card && observer) {
      card.dataset.imageId = image.id;
      console.log('Observing card for image:', image.id, card);
      observer.observe(card);
    } else {
      console.log('Cannot observe card:', {
        hasCard: !!card,
        hasObserver: !!observer,
        imageId: image.id
      });
    }
    return () => {
      if (card && observer) {
        console.log('Unobserving card for image:', image.id);
        observer.unobserve(card);
      }
    };
  }, [image.id, observer]);

  return (
    <div
      ref={cardRef}
      className="group cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-200">
        {isVisible ? (
          console.log('Rendering image for:', image.id, image.url),
          <img
            src={image.url}
            alt={image.altText || image.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          console.log('Showing loading spinner for:', image.id),
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 truncate mb-1">{image.title}</h3>
        {image.caption && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-2">{image.caption}</p>
        )}
        {image.tags && image.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {image.tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
            {image.tags.length > 3 && (
              <span className="text-xs text-gray-500">+{image.tags.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Gallery;