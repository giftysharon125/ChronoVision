import React, { useState } from 'react';
import { 
  Cctv, 
  MapPin, 
  Clock, 
  Settings, 
  Sliders, 
  CheckCircle, 
  AlertCircle,
  Plus,
  RefreshCw,
  Video
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function CameraManagement() {
  const { cameras, updateCameraOffset, videos } = useForensic();
  const [selectedCam, setSelectedCam] = useState(cameras[0] || null);
  const [tempOffset, setTempOffset] = useState(cameras[0]?.clockOffsetSec || 0);

  const handleSelectCam = (cam) => {
    setSelectedCam(cam);
    setTempOffset(cam.clockOffsetSec);
  };

  const handleSaveOffset = () => {
    if (selectedCam) {
      updateCameraOffset(selectedCam.id, tempOffset);
      setSelectedCam(prev => ({ ...prev, clockOffsetSec: parseFloat(tempOffset) }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <span>Virtual Camera Network Topology</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage simulated CCTV field sensors, inspect physical camera positions, and calibrate individual hardware clock drifts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Camera Cards Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cameras.map((cam) => {
              const camVideos = videos.filter(v => v.assignedCamera === cam.id);
              const isSelected = selectedCam?.id === cam.id;

              return (
                <div 
                  key={cam.id}
                  onClick={() => handleSelectCam(cam)}
                  className={`bg-white dark:bg-[#0f172a] border rounded-xl p-5 cursor-pointer transition-all shadow-sm ${
                    isSelected 
                      ? 'border-teal-500 ring-1 ring-teal-500 bg-teal-50/30 dark:bg-slate-900/90' 
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-500/30 text-teal-700 dark:text-teal-400">
                        <Cctv className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono font-bold text-sm text-slate-900 dark:text-slate-100">{cam.id}</span>
                        <h3 className="text-xs text-slate-600 dark:text-slate-300 font-medium">{cam.name}</h3>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                      {cam.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs font-mono text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                    <div className="flex items-center space-x-1.5 text-slate-700 dark:text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{cam.location}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 dark:text-slate-500">Hardware Drift Offset:</span>
                      <span className={`font-semibold ${
                        cam.clockOffsetSec === 0 ? 'text-slate-700 dark:text-slate-300' :
                        cam.clockOffsetSec > 0 ? 'text-amber-700 dark:text-amber-400' : 'text-cyan-700 dark:text-cyan-400'
                      }`}>
                        {cam.clockOffsetSec > 0 ? `+${cam.clockOffsetSec}s (Fast)` : cam.clockOffsetSec < 0 ? `${cam.clockOffsetSec}s (Slow)` : '0.0s (In Sync)'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[11px] text-slate-400 dark:text-slate-500">
                      <span>Associated Video Feeds:</span>
                      <span className="text-slate-700 dark:text-slate-300">{camVideos.length} recordings</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Camera Calibration & Offset Tuning */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 h-fit shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono mb-4 flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Sensor Drift Calibration</span>
          </h2>

          {selectedCam ? (
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono space-y-1">
                <div className="text-teal-700 dark:text-teal-400 font-bold text-sm">{selectedCam.id} - {selectedCam.name}</div>
                <div className="text-slate-600 dark:text-slate-400">{selectedCam.location}</div>
                <div className="text-[11px] text-slate-400 dark:text-slate-500">Recorded Nominal Stream Time: {selectedCam.recordedStart}</div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1">
                  Adjust Known Simulated Offset (Seconds)
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="number"
                    step="0.5"
                    value={tempOffset}
                    onChange={(e) => setTempOffset(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 font-mono focus:border-teal-500 outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Formula: Corrected Timestamp = Recorded Timestamp - Offset ({tempOffset}s)
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <div className="text-slate-800 dark:text-slate-300 font-semibold">Simulated Ground-Truth Integrity</div>
                <p className="text-[11px] leading-relaxed">
                  In this version, simulated offsets serve as ground-truth calibration for cross-camera timeline alignment.
                </p>
              </div>

              <button
                onClick={handleSaveOffset}
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-sm flex items-center justify-center space-x-2 transition-all shadow-sm"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Apply Clock Calibration</span>
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-400 dark:text-slate-500 font-mono text-center py-8">
              Select a virtual camera node to calibrate offset.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
