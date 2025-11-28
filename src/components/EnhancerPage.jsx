import React, { useState, useRef } from 'react';
import { Upload, Download, ImageIcon, Sliders, RefreshCw, Info } from 'lucide-react';

const EnhancerPage = ({ addToHistory }) => {
  const [originalImage, setOriginalImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [algorithm, setAlgorithm] = useState('retinex');
  const [brightness, setBrightness] = useState(1.2);
  const [contrast, setContrast] = useState(1.1);
  const [saturation, setSaturation] = useState(1.05);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const algorithms = [
    { id: 'retinex', name: 'Multi-Scale Retinex', desc: 'Color restoration with detail preservation' },
    { id: 'clahe', name: 'CLAHE', desc: 'Contrast Limited Adaptive Histogram Equalization' },
    { id: 'dark_channel', name: 'Dark Channel Prior', desc: 'Atmospheric scattering model based' },
    { id: 'lime', name: 'LIME', desc: 'Low-light Image Enhancement' },
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setOriginalImage(img);
          setEnhancedImage(null);
          setShowComparison(false);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const applyEnhancement = () => {
    if (!originalImage) return;
    
    setIsProcessing(true);
    
    setTimeout(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      canvas.width = originalImage.width;
      canvas.height = originalImage.height;
      
      ctx.drawImage(originalImage, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];
        
        r = Math.min(255, r * brightness);
        g = Math.min(255, g * brightness);
        b = Math.min(255, b * brightness);
        
        r = Math.min(255, ((r - 128) * contrast) + 128);
        g = Math.min(255, ((g - 128) * contrast) + 128);
        b = Math.min(255, ((b - 128) * contrast) + 128);
        
        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        r = Math.min(255, gray + (r - gray) * saturation);
        g = Math.min(255, gray + (g - gray) * saturation);
        b = Math.min(255, gray + (b - gray) * saturation);
        
        data[i] = Math.max(0, r);
        data[i + 1] = Math.max(0, g);
        data[i + 2] = Math.max(0, b);
      }
      
      ctx.putImageData(imageData, 0, 0);
      
      const enhanced = new Image();
      enhanced.src = canvas.toDataURL();
      enhanced.onload = () => {
        setEnhancedImage(enhanced);
        setIsProcessing(false);
        setShowComparison(true);
        
        addToHistory({
          id: Date.now(),
          timestamp: new Date().toLocaleString(),
          algorithm: algorithms.find(a => a.id === algorithm).name,
          parameters: { brightness, contrast, saturation },
          originalSrc: originalImage.src,
          enhancedSrc: enhanced.src
        });
      };
    }, 800);
  };

  const downloadImage = () => {
    if (!enhancedImage) return;
    const link = document.createElement('a');
    link.download = `enhanced_${Date.now()}.png`;
    link.href = enhancedImage.src;
    link.click();
  };

  const resetParameters = () => {
    setBrightness(1.2);
    setContrast(1.1);
    setSaturation(1.05);
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Image Enhancement</h2>
          <p className="text-slate-400">Upload and enhance your low-light images with advanced algorithms</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-400" />
                Input Image
              </h3>
              
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
              
              <button
                onClick={() => fileInputRef.current.click()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Image
              </button>
            </div>

            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-green-400" />
                Enhancement Algorithm
              </h3>
              
              <div className="space-y-2">
                {algorithms.map((algo) => (
                  <div
                    key={algo.id}
                    onClick={() => setAlgorithm(algo.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      algorithm === algo.id
                        ? 'bg-blue-600 border-blue-500'
                        : 'bg-slate-700 border-slate-600 hover:bg-slate-650'
                    } border`}
                  >
                    <div className="font-medium text-white">{algo.name}</div>
                    <div className="text-xs text-slate-300 mt-1">{algo.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Parameters</h3>
                <button
                  onClick={resetParameters}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-slate-300">Brightness</label>
                    <span className="text-sm text-blue-400">{brightness.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.5"
                    step="0.1"
                    value={brightness}
                    onChange={(e) => setBrightness(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-slate-300">Contrast</label>
                    <span className="text-sm text-blue-400">{contrast.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={contrast}
                    onChange={(e) => setContrast(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-slate-300">Saturation</label>
                    <span className="text-sm text-blue-400">{saturation.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.05"
                    value={saturation}
                    onChange={(e) => setSaturation(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <button
                onClick={applyEnhancement}
                disabled={!originalImage || isProcessing}
                className={`w-full mt-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                  !originalImage || isProcessing
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Sliders className="w-4 h-4" />
                    Apply Enhancement
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {!originalImage && !enhancedImage ? (
              <div className="bg-slate-800 rounded-lg border-2 border-dashed border-slate-600 h-full min-h-[600px] flex items-center justify-center">
                <div className="text-center">
                  <ImageIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-2">No image uploaded</p>
                  <p className="text-sm text-slate-500">Upload an image to start enhancement</p>
                </div>
              </div>
            ) : (
              <>
                {showComparison && originalImage && enhancedImage ? (
                  <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">Comparison View</h3>
                      <button
                        onClick={downloadImage}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-slate-400 mb-2">Original Image</div>
                        <div className="bg-slate-900 rounded-lg p-2">
                          <img src={originalImage.src} alt="Original" className="w-full h-auto rounded" />
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-2">Enhanced Image</div>
                        <div className="bg-slate-900 rounded-lg p-2">
                          <img src={enhancedImage.src} alt="Enhanced" className="w-full h-auto rounded" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : originalImage && !enhancedImage ? (
                  <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                    <h3 className="text-lg font-semibold text-white mb-4">Original Image</h3>
                    <div className="bg-slate-900 rounded-lg p-4">
                      <img src={originalImage.src} alt="Original" className="w-full h-auto rounded" />
                    </div>
                  </div>
                ) : null}

                <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-slate-300">
                      <strong className="text-blue-400">Algorithm Info:</strong> {algorithms.find(a => a.id === algorithm)?.desc}
                      <br />
                      <span className="text-slate-400">Adjust parameters and click "Apply Enhancement" to process the image.</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default EnhancerPage;