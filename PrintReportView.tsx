import React from 'react';
import { ValidationReport } from '../types';

interface PrintReportViewProps {
  report: ValidationReport;
}

export const PrintReportView: React.FC<PrintReportViewProps> = ({ report }) => {
  return (
    <div className="bg-white text-slate-900 p-8 max-w-4xl mx-auto space-y-6 print:p-0 print:m-0 font-sans">
      {/* Header */}
      <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight">AI STARTUP VALIDATOR REPORT</h1>
          <p className="text-xs text-slate-600 font-mono mt-1">
            REPORT ID: {report.id} | TIMESTAMP: {new Date(report.timestamp).toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-indigo-600">{report.startupScore?.overallScore}/100</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">STARTUP SCORE</div>
        </div>
      </div>

      {/* Idea Prompt */}
      <div className="bg-slate-50 p-4 border border-slate-300">
        <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Startup Concept</h2>
        <p className="text-sm font-semibold text-slate-800 mt-1">"{report.idea}"</p>
        <div className="flex gap-4 mt-2 text-xs font-mono text-slate-600">
          <span>Industry: {report.industry}</span>
          <span>Region: {report.region}</span>
          <span>Stage: {report.targetStage}</span>
        </div>
      </div>

      {/* Executive Summary */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Executive Summary</h2>
        <p className="text-xs text-slate-800 leading-relaxed font-medium">{report.executiveSummary}</p>
      </div>

      {/* Grid Problem / Solution */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="p-3 border border-slate-300">
          <h3 className="font-bold text-slate-700 uppercase mb-1">Problem Statement</h3>
          <p className="text-slate-600">{report.problemStatement}</p>
        </div>
        <div className="p-3 border border-slate-300">
          <h3 className="font-bold text-slate-700 uppercase mb-1">Solution Advantage</h3>
          <p className="text-slate-600">{report.solution}</p>
        </div>
      </div>

      {/* Market Metrics */}
      <div className="grid grid-cols-3 gap-3 text-center border-y border-slate-300 py-3 text-xs">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">TAM</span>
          <span className="font-black text-lg text-slate-900">{report.marketSize?.tam}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">SAM</span>
          <span className="font-black text-lg text-slate-900">{report.marketSize?.sam}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">SOM</span>
          <span className="font-black text-lg text-indigo-600">{report.marketSize?.som}</span>
        </div>
      </div>

      {/* SWOT Summary */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 border border-slate-300">
          <h3 className="font-bold text-indigo-900 uppercase mb-1">Strengths</h3>
          <ul className="list-disc list-inside text-slate-700 space-y-0.5">
            {report.swotAnalysis?.strengths?.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="p-3 border border-slate-300">
          <h3 className="font-bold text-slate-700 uppercase mb-1">Opportunities</h3>
          <ul className="list-disc list-inside text-slate-700 space-y-0.5">
            {report.swotAnalysis?.opportunities?.map((o, idx) => (
              <li key={idx}>{o}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Verdict */}
      <div className="p-4 bg-slate-900 text-white text-xs">
        <h3 className="font-bold uppercase tracking-wider text-indigo-300 mb-1">Final Verdict</h3>
        <p className="font-bold text-sm">{report.startupScore?.verdict}</p>
        <p className="text-slate-300 mt-1">{report.startupScore?.recommendation}</p>
      </div>
    </div>
  );
};
