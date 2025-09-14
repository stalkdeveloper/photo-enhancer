import React, { useEffect } from 'react';

// import Icon from './components/Icon';
import FilterSlider from './components/FilterSlider';
import TransformButton from './components/TransformButton';
import Toolbar from './components/Toolbar';
import ImagePreview from './components/ImagePreview';
import useImageEditor from './hooks/useImageEditor';
import { FaUndo, FaRedo, FaArrowsAltH, FaArrowsAltV } from 'react-icons/fa';

const filterSliders = [
    { name: 'brightness', label: 'Brightness', min: 0, max: 200, unit: '%' },
    { name: 'contrast', label: 'Contrast', min: 0, max: 200, unit: '%' },
    { name: 'saturate', label: 'Saturation', min: 0, max: 200, unit: '%' },
    { name: 'grayscale', label: 'Grayscale', min: 0, max: 100, unit: '%' },
    { name: 'sepia', label: 'Sepia', min: 0, max: 100, unit: '%' },
    { name: 'hueRotate', label: 'Hue Rotate', min: 0, max: 360, unit: '°' },
    { name: 'blur', label: 'Blur', min: 0, max: 20, unit: 'px' },
];


const App = () => {
    const {
        // imageFile,
        imageUrl,
        imageRef,
        canvasRef,
        activeTool,
        setActiveTool,
        filters,
        // setFilters,
        transform,
        // setTransform,
        // history,
        historyIndex,
        saveState,
        redrawCanvas,
        handleImageUpload,
        handleFilterChange,
        rotate,
        flip,
        undo,
        resetAll,
        downloadImage,
    } = useImageEditor();

    useEffect(() => {
        if (imageUrl) redrawCanvas();
    }, [imageUrl, filters, transform, redrawCanvas]);

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-4">
            <main className="container mx-auto max-w-7xl w-full">
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                        Picture Editor
                    </h1>
                    <p className="mt-3 text-lg text-gray-400">Upload an image to start editing.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Controls Panel */}
                    <aside className="lg:col-span-4 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-gray-700/50 flex flex-col">
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                        <label
                            htmlFor="file-upload"
                            className="w-full text-center bg-cyan-600 hover:bg-cyan-700 transition-all duration-300 text-white font-bold py-3 px-4 rounded-lg cursor-pointer shadow-lg hover:shadow-cyan-500/30 mb-6"
                        >
                            {imageUrl ? 'Change Image' : 'Upload Image'}
                        </label>

                        {imageUrl && (
                            <>
                                <div className="flex-grow">
                                    {/* Toolbar */}
                                    <Toolbar activeTool={activeTool} setActiveTool={setActiveTool} />
                                    {/* Tool Controls */}
                                    <div className="space-y-4">
                                        {activeTool === 'adjust' && (
                                            <>
                                                {filterSliders.map(({ name, label, min, max, unit }) => (
                                                    <FilterSlider
                                                        key={name}
                                                        name={name}
                                                        label={label}
                                                        value={filters[name]}
                                                        min={min}
                                                        max={max}
                                                        unit={unit}
                                                        onChange={handleFilterChange}
                                                        onMouseUp={saveState}
                                                        onTouchEnd={saveState}
                                                    />
                                                ))}
                                            </>
                                        )}
                                        {activeTool === 'transform' && (
                                            <div className="grid grid-cols-2 gap-4">
                                                <TransformButton onClick={() => { rotate(-90); saveState(); }}>
                                                  <FaUndo className="w-6 h-6" /> Rotate Left
                                                </TransformButton>

                                                <TransformButton onClick={() => { rotate(90); saveState(); }}>
                                                  <FaRedo className="w-6 h-6" /> Rotate Right
                                                </TransformButton>

                                                <TransformButton onClick={() => { flip('scaleX'); saveState(); }}>
                                                  <FaArrowsAltH className="w-6 h-6" /> Flip Horizontal
                                                </TransformButton>

                                                <TransformButton onClick={() => { flip('scaleY'); saveState(); }}>
                                                  <FaArrowsAltV className="w-6 h-6" /> Flip Vertical
                                                </TransformButton>

                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col gap-4 pt-6 border-t border-gray-700/50 mt-6">
                                    <div className="flex gap-4">
                                        <button
                                            onClick={undo}
                                            disabled={historyIndex <= 0}
                                            className="w-full bg-gray-600 hover:bg-gray-700 transition-colors duration-300 text-white font-bold py-3 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Undo
                                        </button>
                                        <button
                                            onClick={resetAll}
                                            className="w-full bg-red-600 hover:bg-red-700 transition-colors duration-300 text-white font-bold py-3 px-4 rounded-lg"
                                        >
                                            Reset
                                        </button>
                                    </div>
                                    <button
                                        onClick={downloadImage}
                                        className="w-full bg-blue-600 hover:bg-blue-700 transition-colors duration-300 text-white font-bold py-3 px-4 rounded-lg"
                                    >
                                        Download Image
                                    </button>
                                </div>
                            </>
                        )}
                    </aside>

                    {/* Image Preview Area */}
                    <div className="lg:col-span-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-gray-700/50 flex items-center justify-center min-h-[70vh]">
                        <ImagePreview imageUrl={imageUrl} redrawCanvas={redrawCanvas} canvasRef={canvasRef} imageRef={imageRef} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
