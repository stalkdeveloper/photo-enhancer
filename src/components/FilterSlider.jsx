import React from 'react';

const FilterSlider = ({ name, label, value, min, max, unit = '', onChange, onMouseUp, onTouchEnd }) => (
    <div className="flex flex-col space-y-2">
        <div className="flex justify-between items-center">
            <label htmlFor={name} className="text-sm font-medium text-gray-300">{label}</label>
            <span className="text-sm font-mono text-cyan-400">{value}{unit}</span>
        </div>
        <input
            id={name}
            type="range"
            name={name}
            min={min}
            max={max}
            value={value}
            onChange={onChange}
            onMouseUp={onMouseUp}
            onTouchEnd={onTouchEnd}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
    </div>
);

export default FilterSlider;
