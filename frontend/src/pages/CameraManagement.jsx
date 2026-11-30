import React, { useState } from 'react';
import { 
  Cctv, 
  MapPin, 
  Clock, 
  Sliders, 
  CheckCircle, 
  Compass, 
  Radio 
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
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>SENSOR GRID // TOPOLOGY MATRIX</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Manage simulated surveillance field nodes &bull; Monitor signal health &bull; Calibrate hardware clock drift offsets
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
                  className={`relative bg-[#090d15] border rounded-2xl p-5 cursor-pointer transition-all shadow-hud-card overflow-hidden ${
                    isSelected 
                      ? 'border-[#00f5d4] shadow-[0_0_20px_rgba(0,245,212,0.18)] bg-[#0c121e]' 
                      : 'border-white/[0.08] hover:border-white/[0.18]'
                  }`}
                >
                  <div className="hud-corner-tl"></div>
                  <div className="hud-corner-tr"></div>
                  <div className="hud-corner-bl"></div>
                  <div className="hud-corner-br"></div>

                  <div className="flex items-center justify-between mb-3 font-mono">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 text-[#00f5d4]">
                        <Cctv className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-sm text-white">{cam.id}</span>
                        <h3 className="text-xs text-slate-300 font-medium font-sans">{cam.name}</h3>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                      {cam.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs font-mono text-slate-400 border-t border-white/[0.06] pt-3">
                    <div className="flex items-center space-x-1.5 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{cam.location}</span>
                    </div>

                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-500">Hardware Drift:</span>
                      <span className={`font-bold ${
                        cam.clockOffsetSec === 0 ? 'text-slate-300' :
                        cam.clockOffsetSec > 0 ? 'text-[#ffb703]' : 'text-cyan-400'
                      }`}>
                        {cam.clockOffsetSec > 0 ? `+${cam.clockOffsetSec}s (FAST)` : cam.clockOffsetSec < 0 ? `${cam.clockOffsetSec}s (SLOW)` : '0.0s (IN SYNC)'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span>Stream Payloads:</span>
                      <span className="text-slate-300">{camVideos.length} recordings linked</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Camera Calibration & Offset Tuning */}
        <div className="lg:col-span-4 relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-6 h-fit shadow-hud-card overflow-hidden">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <h2 className="text-xs font-bold text-white uppercase tracking-widest font-mono mb-4 flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-[#00f5d4]" />
            <span>Sensor Drift Calibration</span>
          </h2>

          {selectedCam ? (
            <div className="space-y-4 font-mono">
              <div className="p-3.5 rounded-xl bg-[#0c121e] border border-white/[0.06] text-xs space-y-1">
                <div className="text-[#00f5d4] font-bold text-sm">{selectedCam.id} — {selectedCam.name}</div>
                <div className="text-slate-400 text-[11px]">{selectedCam.location}</div>
                <div className="text-[10px] text-slate-500">Nominal Stream Time: {selectedCam.recordedStart}</div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-slate-400 mb-1 font-bold">
                  Simulated Clock Offset (Seconds)
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input 
                    type="number"
                    step="0.5"
                    value={tempOffset}
                    onChange={(e) => setTempOffset(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs text-white focus:border-[#00f5d4] outline-none"
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Formula: T_corrected = T_recorded - Offset ({tempOffset}s)
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0c121e] border border-white/[0.06] text-xs text-slate-400 space-y-1">
                <div className="text-white font-bold text-[11px]">Ground-Truth Calibration</div>
                <p className="text-[10px] leading-relaxed text-slate-400">
                  Simulated offsets serve as ground-truth calibration for cross-camera timeline alignment.
                </p>
              </div>

              <button
                onClick={handleSaveOffset}
                className="w-full py-2.5 bg-[#00f5d4] hover:bg-[#00f5d4]/90 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(0,245,212,0.3)]"
              >
                <CheckCircle className="w-4 h-4" />
                <span>APPLY CLOCK CALIBRATION</span>
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-500 font-mono text-center py-8">
              Select a virtual sensor node to calibrate offset.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
