import React from 'react';

const Toolbar = ({ activeTool, setActiveTool }) => (
    <div className="flex items-center bg-gray-900/70 rounded-lg p-1 mb-6 space-x-1">
        <button
            onClick={() => setActiveTool('adjust')}
            className={`w-full p-2 rounded-md transition-colors ${activeTool === 'adjust' ? 'bg-cyan-600' : 'hover:bg-gray-700'}`}
        >
            Adjust
        </button>
        <button
            onClick={() => setActiveTool('transform')}
            className={`w-full p-2 rounded-md transition-colors ${activeTool === 'transform' ? 'bg-cyan-600' : 'hover:bg-gray-700'}`}
        >
            Transform
        </button>
    </div>
);

export default Toolbar;
