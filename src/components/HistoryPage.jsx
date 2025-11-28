import React from 'react';
import { Clock, Download, Trash2 } from 'lucide-react';

const HistoryPage = ({ processingHistory }) => {
  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Processing History</h2>
          <p className="text-slate-400">View all your previously enhanced images</p>
        </div>

        {processingHistory.length === 0 ? (
          <div className="bg-slate-800 rounded-lg border border-slate-700 p-12 text-center">
            <Clock className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-400 mb-2">No History Yet</h3>
            <p className="text-slate-500">Start enhancing images to see your processing history here</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processingHistory.map((item) => (
              <div key={item.id} className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
                <div className="grid grid-cols-2 gap-1 p-2 bg-slate-900">
                  <img src={item.originalSrc} alt="Original" className="w-full h-32 object-cover rounded" />
                  <img src={item.enhancedSrc} alt="Enhanced" className="w-full h-32 object-cover rounded" />
                </div>
                
                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                    <Clock className="w-4 h-4" />
                    <span>{item.timestamp}</span>
                  </div>
                  
                  <div className="mb-3">
                    <div className="text-sm font-medium text-white mb-1">Algorithm</div>
                    <div className="text-sm text-blue-400">{item.algorithm}</div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="text-sm font-medium text-white mb-1">Parameters</div>
                    <div className="text-xs text-slate-400 space-y-1">
                      <div>Brightness: {item.parameters.brightness.toFixed(2)}</div>
                      <div>Contrast: {item.parameters.contrast.toFixed(2)}</div>
                      <div>Saturation: {item.parameters.saturation.toFixed(2)}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;