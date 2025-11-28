import React from 'react';
import { BarChart3, TrendingUp, Image, Clock } from 'lucide-react';

const AnalyticsPage = ({ processingHistory }) => {
  const totalProcessed = processingHistory.length;
  
  const algorithmCounts = processingHistory.reduce((acc, item) => {
    acc[item.algorithm] = (acc[item.algorithm] || 0) + 1;
    return acc;
  }, {});

  const avgBrightness = processingHistory.length > 0
    ? (processingHistory.reduce((sum, item) => sum + item.parameters.brightness, 0) / processingHistory.length).toFixed(2)
    : '0.00';

  const avgContrast = processingHistory.length > 0
    ? (processingHistory.reduce((sum, item) => sum + item.parameters.contrast, 0) / processingHistory.length).toFixed(2)
    : '0.00';

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Analytics Dashboard</h2>
          <p className="text-slate-400">Insights and statistics about your image processing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <div className="text-slate-400 text-sm">Total Processed</div>
              <Image className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-white">{totalProcessed}</div>
            <div className="text-xs text-slate-500 mt-1">Images enhanced</div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <div className="text-slate-400 text-sm">Avg Brightness</div>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-3xl font-bold text-white">{avgBrightness}</div>
            <div className="text-xs text-slate-500 mt-1">Average value</div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <div className="text-slate-400 text-sm">Avg Contrast</div>
              <BarChart3 className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-3xl font-bold text-white">{avgContrast}</div>
            <div className="text-xs text-slate-500 mt-1">Average value</div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <div className="text-slate-400 text-sm">This Session</div>
              <Clock className="w-5 h-5 text-yellow-400" />
            </div>
            <div className="text-3xl font-bold text-white">{totalProcessed}</div>
            <div className="text-xs text-slate-500 mt-1">Images processed</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Algorithm Usage
            </h3>
            
            {Object.keys(algorithmCounts).length === 0 ? (
              <div className="text-center py-8 text-slate-500">No data available yet</div>
            ) : (
              <div className="space-y-4">
                {Object.entries(algorithmCounts).map(([algo, count]) => {
                  const percentage = (count / totalProcessed * 100).toFixed(1);
                  return (
                    <div key={algo}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-slate-300">{algo}</span>
                        <span className="text-sm text-blue-400">{count} ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Processing Trends
            </h3>
            
            {processingHistory.length === 0 ? (
              <div className="text-center py-8 text-slate-500">No data available yet</div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <div>
                    <div className="text-sm text-slate-400">Most Used Algorithm</div>
                    <div className="text-lg font-semibold text-white mt-1">
                      {Object.entries(algorithmCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
                    </div>
                  </div>
                  <BarChart3 className="w-8 h-8 text-blue-400" />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <div>
                    <div className="text-sm text-slate-400">Latest Enhancement</div>
                    <div className="text-sm font-medium text-white mt-1">
                      {processingHistory[0]?.timestamp || 'N/A'}
                    </div>
                  </div>
                  <Clock className="w-8 h-8 text-green-400" />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <div>
                    <div className="text-sm text-slate-400">Success Rate</div>
                    <div className="text-lg font-semibold text-green-400 mt-1">100%</div>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-400" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;