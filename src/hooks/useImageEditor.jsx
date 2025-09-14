import { useState, useRef, useCallback } from 'react';

const initialFilters = { brightness: 100, contrast: 100, saturate: 100, grayscale: 0, sepia: 0, hueRotate: 0, blur: 0 };
const initialTransform = { rotation: 0, scaleX: 1, scaleY: 1 };

const useImageEditor = () => {
    const [imageFile, setImageFile] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const imageRef = useRef(null);
    const canvasRef = useRef(null);
    const [activeTool, setActiveTool] = useState('adjust');
    const [filters, setFilters] = useState(initialFilters);
    const [transform, setTransform] = useState(initialTransform);
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);

    const saveState = useCallback(() => {
        const currentState = { filters, transform };
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(currentState);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    }, [filters, transform, history, historyIndex]);

    const redrawCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const image = imageRef.current;
        if (!image || !canvas || !image.complete) return;
        const { rotation, scaleX, scaleY } = transform;
        const rad = rotation * Math.PI / 180;
        const w = image.naturalWidth;
        const h = image.naturalHeight;
        const absCos = Math.abs(Math.cos(rad));
        const absSin = Math.abs(Math.sin(rad));
        canvas.width = w * absCos + h * absSin;
        canvas.height = h * absCos + w * absSin;
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(rad);
        ctx.scale(scaleX, scaleY);
        ctx.filter = `
            brightness(${filters.brightness}%) contrast(${filters.contrast}%) 
            saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) 
            sepia(${filters.sepia}%) hue-rotate(${filters.hueRotate}deg) 
            blur(${filters.blur}px)`;
        ctx.drawImage(image, -w / 2, -h / 2);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }, [filters, transform]);

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImageFile(file);
                setImageUrl(event.target.result);
                setFilters(initialFilters);
                setTransform(initialTransform);
                setHistory([{ filters: initialFilters, transform: initialTransform }]);
                setHistoryIndex(0);
                setActiveTool('adjust');
            };
            reader.readAsDataURL(file);
        } else {
            setImageFile(null);
            setImageUrl(null);
            alert("Please upload a valid image file.");
        }
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const rotate = (deg) => setTransform(prev => ({ ...prev, rotation: (prev.rotation + deg) % 360 }));
    const flip = (axis) => setTransform(prev => ({ ...prev, [axis]: prev[axis] * -1 }));

    const undo = () => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            const prevState = history[newIndex];
            setFilters(prevState.filters);
            setTransform(prevState.transform);
            setHistoryIndex(newIndex);
        }
    };

    const resetAll = () => {
        setFilters(initialFilters);
        setTransform(initialTransform);
        saveState();
    };

    const downloadImage = () => {
        const canvas = canvasRef.current;
        if (canvas) {
            const link = document.createElement('a');
            link.download = `edited-${imageFile?.name || 'image.png'}`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
    };

    return {
        imageFile,
        imageUrl,
        imageRef,
        canvasRef,
        activeTool,
        setActiveTool,
        filters,
        setFilters,
        transform,
        setTransform,
        history,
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
    };
};

export default useImageEditor;
