import React from 'react';
import { MaintenanceTicket, RiskLevel } from '../types';

interface TicketDetailProps {
  ticket: MaintenanceTicket;
  onBack: () => void;
}

const TicketDetail: React.FC<TicketDetailProps> = ({ ticket, onBack }) => {
  const getPriorityColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return 'bg-rose-500 text-white';
      case RiskLevel.HIGH: return 'bg-orange-500 text-white';
      case RiskLevel.MEDIUM: return 'bg-amber-500 text-white';
      default: return 'bg-emerald-500 text-white';
    }
  };

  return (
    <div className="p-6 lg:p-12 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <nav className="flex items-center space-x-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <button onClick={onBack} className="hover:text-blue-600 transition-colors">Maintenance Hub is here</button>
            <i className="fas fa-chevron-right text-[8px]"></i>
            <span className="text-slate-900">{ticket.id}</span>
          </nav>

          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{ticket.leakArea}</h1>
            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${getPriorityColor(ticket.priority)}`}>
              {ticket.priority} Priority
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs hover:bg-slate-50 transition-all shadow-sm">
            <i className="fas fa-share-nodes mr-2"></i> Export Data
          </button>

          <button className="px-6 py-3 bg-[#1a237e] text-white rounded-2xl font-black text-xs shadow-xl shadow-indigo-500/20 hover:bg-[#121858] transition-all">
            Mark as Resolved
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT */}
        <div className="lg:col-span-8 space-y-8">

          {/* Asset Metadata */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-lg font-black text-slate-900 mb-8">Asset Intelligence</h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Asset ID', value: ticket.assetMetadata?.assetId, icon: 'fa-tag' },
                { label: 'Zone', value: ticket.assetMetadata?.zone, icon: 'fa-map-location-dot' },
                { label: 'Year', value: ticket.assetMetadata?.installedYear, icon: 'fa-calendar-check' },
                { label: 'Material', value: ticket.assetMetadata?.materialType, icon: 'fa-layer-group' }
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-xs text-slate-400">{item.label}</p>
                  <p className="text-sm font-bold">{item.value || '-'}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Diagnosis */}
          <div className="bg-[#f8faff] p-8 rounded-[2.5rem] border border-blue-100">
            <h3 className="text-lg font-black mb-8">AI Diagnosis</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Probability */}
              <div className="text-center">
                <div className="text-2xl font-black">
                  {ticket.aiDiagnosis?.leakProbability ?? 0}%
                </div>
                <p className="text-xs text-slate-400">Leak Probability</p>
              </div>

              {/* Vibration */}
              <div>
                <p className="text-xs">Vibration</p>
                <p className="text-sm font-bold">
                  {ticket.aiDiagnosis?.vibrationAnomaly ?? '-'}
                </p>
              </div>

              {/* Pressure */}
              <div>
                <p className="text-xs">Pressure</p>
                <p className="text-sm font-bold">
                  {ticket.aiDiagnosis?.pressureDeviation ?? '-'}
                </p>
              </div>

            </div>
          </div>

          {/* Notes */}
          <div className="bg-white p-8 rounded-[2.5rem] border">
            <h3 className="text-lg font-black mb-4">Notes</h3>

            <textarea
              placeholder="Add notes..."
              className="w-full p-4 border rounded-lg"
            ></textarea>
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-4 space-y-8">

          {/* Timeline */}
          <div className="bg-white p-8 rounded-[2.5rem] border">
            <h3 className="text-lg font-black mb-6">Timeline</h3>

            {(ticket.timeline || []).map((event) => (
              <div key={event.id} className="mb-4">
                <p className="text-xs font-bold">{event.status}</p>
                <p className="text-xs text-slate-400">{event.timestamp}</p>
                <p className="text-sm">{event.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default TicketDetail;