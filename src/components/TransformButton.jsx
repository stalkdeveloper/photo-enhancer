import React from 'react';

const TransformButton = ({ children, onClick }) => (
    <button
        onClick={() => { onClick(); }}
        className="w-full flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 transition-colors duration-200 text-white font-semibold py-2 px-4 rounded-lg"
    >
        {children}
    </button>
);

export default TransformButton;
