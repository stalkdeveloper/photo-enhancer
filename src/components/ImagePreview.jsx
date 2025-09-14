import React from 'react';

const ImagePreview = ({ imageUrl, redrawCanvas, canvasRef, imageRef }) => (
    <div className="relative w-full h-full flex items-center justify-center">
        {imageUrl ? (
            <>
                <img ref={imageRef} src={imageUrl} alt="Original" className="hidden" onLoad={redrawCanvas} />
                <canvas ref={canvasRef} className="max-w-full max-h-[85vh] object-contain rounded-lg" />
            </>
        ) : (
            <div className="text-center text-gray-500 flex flex-col items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                </svg>
                <p>Your image will appear here.</p>
            </div>
        )}
    </div>
);

export default ImagePreview;
