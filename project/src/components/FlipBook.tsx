import React, { useRef, useCallback, useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { ChevronLeft, ChevronRight, RotateCcw, Loader2 } from 'lucide-react';

interface FlipBookProps {
  images: string[];
}

const FlipBook: React.FC<FlipBookProps> = ({ images }) => {
  const flipBook = useRef<any>(null);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const nextButtonClick = useCallback(() => {
    if (flipBook.current) {
      flipBook.current.flipNext();
    }
  }, []);

  const prevButtonClick = useCallback(() => {
    if (flipBook.current) {
      flipBook.current.flipPrev();
    }
  }, []);

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set([...prev, index]));
  };

  return (
    <div className="w-full h-full">
      {/* Flipbook Container */}
      <div className="relative w-full h-full">
        <HTMLFlipBook
          ref={flipBook}
          width={300}
          height={400}
          size="stretch"
          minWidth={250}
          maxWidth={1000}
          minHeight={300}
          maxHeight={1000}
          maxShadowOpacity={0.5}
          showCover={true}
          mobileScrollSupport={true}
          className=""
          style={{ width: '100%', height: '100%' }}
          startPage={0}
          drawShadow={true}
          flippingTime={600}
          usePortrait={true}
          startZIndex={0}
          autoSize={true}
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
        >
          {images.map((image, index) => (
            <div key={index} className="page bg-white w-full h-full">
              <div className="w-full h-full relative overflow-hidden">
                {!loadedImages.has(index) && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
                  </div>
                )}
                <img
                  src={image}
                  alt={`Menu page ${index + 1}`}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(index)}
                  onError={() => handleImageLoad(index)}
                />
              </div>
            </div>
          ))}
        </HTMLFlipBook>

        {/* Overlay Navigation Controls */}
        <button
          onClick={prevButtonClick}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 p-4 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-opacity duration-200"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          onClick={nextButtonClick}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-4 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-opacity duration-200"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default FlipBook;