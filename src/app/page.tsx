"use client";

import React, { useState } from 'react';
import {
  Shield, UploadCloud, CheckCircle2, AlertTriangle,
  Search, ArrowRight, Activity, Clock, ChevronRight,
  Download, FileCheck, Building2, Scale, History,
  Menu, List, Globe, Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- MOCK DATA: THE QUEUE ---
const QUEUE_DATA = [
  { id: "APP-8821", applicant: "Oakville Community Housing", project: "Riverview Redevelopment", ask: "$12.5M", score: 92, risk: "Low", status: "Ready for Review", date: "2 hrs ago" },
  { id: "APP-8824", applicant: "City of Mississauga", project: "Downtown Density Init", ask: "$4.2M", score: 88, risk: "Low", status: "Ready for Review", date: "4 hrs ago" },
  { id: "APP-8809", applicant: "GreenBuild Co-op", project: "Solar Retrofit Program", ask: "$850k", score: 45, risk: "High", status: "Flagged", date: "1 day ago" },
  { id: "APP-8792", applicant: "Sudbury Affordable Living", project: "Northern Housing", ask: "$2.1M", score: 76, risk: "Medium", status: "In Progress", date: "1 day ago" },
  { id: "APP-8755", applicant: "Transit-Oriented Dev Group", project: "Station West", ask: "$15.0M", score: 95, risk: "Low", status: "Auto-Approved", date: "2 days ago" },
];

// --- MOCK DATA: THE ANALYSIS (Bilingual) ---
const ANALYSIS_DATA = {
  en: {
    summary: "The applicant proposes a 120-unit mixed-use development replacing an existing low-density site. The proposal requests $12.5M to accelerate zoning changes and infrastructure upgrades.",
    alignment: "Strong alignment with 2025 density targets. Project is located within 500m of a transit hub, qualifying for the 'Transit-Oriented' density bonus.",
    recommendation: "CONDITIONAL APPROVAL",
    checks: [
      { title: "Applicant Eligibility", status: "pass", detail: "Registered Non-Profit active > 2 years." },
      { title: "Financial Viability", status: "pass", detail: "Debt coverage ratio (1.25) meets minimums." },
      { title: "Zoning Alignment", status: "flag", detail: "Current zoning (R4) does not support proposed height. Rezoning pending." },
      { title: "Budget Validation", status: "flag", detail: "Construction costs ($250/sqft) are 15% below regional average." },
    ]
  },
  fr: {
    summary: "Le demandeur propose un aménagement à usage mixte de 120 unités remplaçant un site existant à faible densité. La proposition demande 12,5 M$ pour accélérer les changements de zonage.",
    alignment: "Fort alignement avec les objectifs de densité de 2025. Le projet est situé à moins de 500m d'un pôle de transport, se qualifiant pour le bonus de densité.",
    recommendation: "APPROBATION CONDITIONNELLE",
    checks: [
      { title: "Admissibilité du demandeur", status: "pass", detail: "OBNL enregistré actif > 2 ans." },
      { title: "Viabilité financière", status: "pass", detail: "Le ratio de couverture de la dette (1,25) atteint les minimums." },
      { title: "Alignement de zonage", status: "flag", detail: "Le zonage actuel (R4) ne supporte pas la hauteur proposée." },
      { title: "Validation budgétaire", status: "flag", detail: "Les coûts de construction sont 15% inférieurs à la moyenne régionale." },
    ]
  }
};

export default function CivicFlowDashboard() {
  const [view, setView] = useState<'queue' | 'detail' | 'upload' | 'policy' | 'analytics'>('queue');
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [processing, setProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSimulateUpload = () => {
    setProcessing(true);
    [1, 2, 3, 4, 5].forEach((step, i) => {
      setTimeout(() => setProcessStep(step), i * 800);
    });
    setTimeout(() => {
      setProcessing(false);
      setProcessStep(0);
      setSelectedId("APP-8821");
      setView('detail');
    }, 4500);
  };

  const handleRowClick = (id: string) => {
    setSelectedId(id);
    setView('detail');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">

      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col h-screen sticky top-0 border-r border-slate-800">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-blue-600 p-1.5 rounded-lg shadow-lg shadow-blue-900/50">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">CivicFlow</span>
        </div>

        <div className="flex-1 py-6 px-3 space-y-8">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-3">Intake</h3>
            <div className="space-y-1">
              <button
                onClick={() => setView('queue')}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
                  view === 'queue' ? "bg-blue-600 text-white shadow-md" : "hover:text-white hover:bg-slate-800"
                )}
              >
                <List className="w-4 h-4" />
                <span className="font-medium">Triage Queue</span>
                <span className="ml-auto bg-blue-700 text-white text-[10px] px-1.5 py-0.5 rounded-full">5</span>
              </button>
              <button
                onClick={() => setView('upload')}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
                  view === 'upload' ? "bg-blue-600 text-white shadow-md" : "hover:text-white hover:bg-slate-800"
                )}
              >
                <UploadCloud className="w-4 h-4" />
                <span className="font-medium">Manual Upload</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-3">Intelligence</h3>
            <div className="space-y-1">
              <button
                onClick={() => setView('policy')}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
                  view === 'policy' ? "bg-blue-600 text-white shadow-md" : "hover:text-white hover:bg-slate-800"
                )}
              >
                <Scale className="w-4 h-4" />
                <span>Policy Engine</span>
              </button>
              <button
                onClick={() => setView('analytics')}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
                  view === 'analytics' ? "bg-blue-600 text-white shadow-md" : "hover:text-white hover:bg-slate-800"
                )}
              >
                <Activity className="w-4 h-4" />
                <span>Analytics</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">JS</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">J. Smith</p>
              <p className="text-xs text-slate-500 truncate">Housing Ministry</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative">

        {/* HEADER */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0 z-20">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => setView('queue')} className="hover:text-blue-600 transition-colors">Dashboard</button>
            {view !== 'queue' && view !== 'upload' && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <span className="text-slate-500">
                  {view === 'detail' ? 'Housing Accelerator Fund' :
                   view === 'policy' ? 'Policy Engine' :
                   view === 'analytics' ? 'Analytics' : 'Housing Accelerator Fund'}
                </span>
              </>
            )}
            {view === 'detail' && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <span className="font-semibold bg-slate-100 px-2 py-0.5 rounded text-slate-700">{selectedId || "APP-8821"}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-xs font-medium text-slate-600"
            >
              <Globe className="w-3 h-3" />
              {lang === 'en' ? 'English' : 'Français'}
            </button>

            <div className="h-8 w-px bg-slate-200"></div>

            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-bold tracking-wide">LIVE</span>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">

          {/* --- VIEW: UPLOAD / PROCESSING --- */}
          {view === 'upload' && (
            <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto animate-in fade-in zoom-in duration-300">
              {!processing ? (
                <div
                  onClick={handleSimulateUpload}
                  className="w-full bg-white border-2 border-dashed border-slate-300 rounded-2xl p-16 text-center hover:border-blue-500 hover:bg-blue-50/30 transition-all cursor-pointer group shadow-sm hover:shadow-md"
                >
                  <div className="w-20 h-20 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors duration-300">
                    <UploadCloud className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload Application Package</h2>
                  <p className="text-slate-500 mb-8">Drag & drop PDF, DOCX, XLSX (Max 50MB)</p>
                  <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20">
                    Select Files
                  </button>
                </div>
              ) : (
                <div className="w-full max-w-md text-center">
                  <div className="mb-8 relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <Shield className="absolute inset-0 m-auto w-8 h-8 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Processing Submission...</h2>
                  <div className="space-y-3 text-sm text-slate-500 font-medium">
                    {[
                      "Ingesting unstructured documents...",
                      "Extracting entities & financial data...",
                      "Checking legislative compliance...",
                      "Validating zoning & budget...",
                      "Generating decision brief..."
                    ].map((step, i) => (
                      <div key={i} className={cn(
                        "flex items-center gap-3 transition-all duration-500",
                        i < processStep ? "text-emerald-600 opacity-100" :
                          i === processStep ? "text-blue-600 scale-105 opacity-100" : "opacity-30"
                      )}>
                        {i < processStep ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border-2 border-current"></div>}
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* --- VIEW: QUEUE (Landing) --- */}
          {view === 'queue' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Intake Triage</h1>
                  <p className="text-slate-500 mt-1">Prioritized based on risk and completeness.</p>
                </div>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search applications..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64" />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <Filter className="w-4 h-4" /> Filter
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Application ID</th>
                      <th className="px-6 py-4 font-semibold">Applicant</th>
                      <th className="px-6 py-4 font-semibold">Project</th>
                      <th className="px-6 py-4 font-semibold">Ask</th>
                      <th className="px-6 py-4 font-semibold">Score</th>
                      <th className="px-6 py-4 font-semibold">Risk Level</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Received</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {QUEUE_DATA.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => handleRowClick(item.id)}
                        className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
                      >
                        <td className="px-6 py-4 font-mono text-slate-500">{item.id}</td>
                        <td className="px-6 py-4 font-medium text-slate-900">{item.applicant}</td>
                        <td className="px-6 py-4 text-slate-600">{item.project}</td>
                        <td className="px-6 py-4 font-mono font-medium">{item.ask}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-slate-200 rounded-full h-1.5 w-16">
                              <div className={cn("h-1.5 rounded-full", item.score > 80 ? "bg-green-500" : item.score > 50 ? "bg-yellow-500" : "bg-red-500")} style={{ width: `${item.score}%` }}></div>
                            </div>
                            <span className="text-xs font-medium">{item.score}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-xs font-medium border",
                            item.risk === 'Low' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                              item.risk === 'Medium' ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                                "bg-red-50 text-red-700 border-red-200"
                          )}>
                            {item.risk} Risk
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className={cn("w-1.5 h-1.5 rounded-full", item.status === 'Ready for Review' ? "bg-blue-500" : "bg-slate-400")}></div>
                            {item.status}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-400">{item.date}</td>
                        <td className="px-6 py-4">
                          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* --- VIEW: DETAIL (The Analysis) --- */}
          {view === 'detail' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 grid grid-cols-12 gap-6">

              {/* LEFT: CONTEXT */}
              <div className="col-span-12 lg:col-span-3 space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Applicant Profile</div>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 bg-slate-100 rounded-md">
                      <Building2 className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 leading-tight">Oakville Housing</h3>
                      <p className="text-xs text-slate-500 mt-1">Reg: 8823-991-BC</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Type</span>
                      <span className="font-medium">Non-Profit</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Standing</span>
                      <span className="text-emerald-600 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Good
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Risk Assessment</div>
                  <div className="relative pt-2 pb-6">
                    <div className="flex items-end gap-2 mb-2">
                      <span className="text-4xl font-bold text-slate-900">15</span>
                      <span className="text-sm text-slate-400 mb-1">/ 100</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 w-[15%]"></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                      Low risk profile based on financial history and applicant standing.
                    </p>
                  </div>
                </div>
              </div>

              {/* CENTER: THE BRIEF */}
              <div className="col-span-12 lg:col-span-6 space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <FileCheck className="w-5 h-5 text-blue-600" />
                    <span className="font-bold text-slate-900">Decision Brief</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setView('queue')}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 px-3 py-1.5 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors"
                    >
                      Back to Queue
                    </button>
                    <button className="text-xs font-medium text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2">
                      <Download className="w-3 h-3" /> {lang === 'en' ? 'Export PDF' : 'Exporter PDF'}
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                  <div className="p-8 space-y-8">
                    <section>
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 border-b border-slate-100 pb-2">
                        {lang === 'en' ? 'Executive Summary' : 'Sommaire Exécutif'}
                      </h3>
                      <p className="text-slate-700 leading-relaxed text-[15px]">
                        {ANALYSIS_DATA[lang].summary}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                        {lang === 'en' ? 'Compliance & Risk' : 'Conformité et Risques'}
                      </h3>
                      <div className="space-y-3">
                        {ANALYSIS_DATA[lang].checks.map((item, i) => (
                          <div key={i} className="flex items-start justify-between bg-slate-50 p-3 rounded-lg border border-slate-100 group hover:border-blue-200 transition-colors">
                            <div className="flex gap-3">
                              <div className="mt-0.5">
                                {item.status === 'pass' ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertTriangle className="w-4 h-4 text-amber-500" />}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{item.detail}</p>
                              </div>
                            </div>
                            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded uppercase", item.status === 'pass' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700")}>
                              {item.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 border-b border-slate-100 pb-2">
                        {lang === 'en' ? 'Strategic Alignment' : 'Alignement Stratégique'}
                      </h3>
                      <p className="text-slate-700 leading-relaxed mb-4 text-[15px]">{ANALYSIS_DATA[lang].alignment}</p>
                      <div className="flex flex-wrap gap-2">
                        {["Transit-Oriented", "Affordability", "Net-Zero"].map((tag, i) => (
                          <span key={i} className="text-xs font-medium px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md border border-blue-100">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </section>

                    <div className="mt-8 bg-slate-900 text-white p-6 rounded-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Shield className="w-24 h-24" />
                      </div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-semibold">AI Recommendation</p>
                      <div className="flex items-center gap-3 mb-2 relative z-10">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]"></div>
                        <h2 className="text-2xl font-bold">{ANALYSIS_DATA[lang].recommendation}</h2>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: EVIDENCE */}
              <div className="col-span-12 lg:col-span-3 space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Source Verification</div>
                    <Search className="w-4 h-4 text-slate-400" />
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: 1, source: "HAF Guidelines", page: "Sec 4.2" },
                      { id: 2, source: "Municipal Bylaw", page: "Map 4F" },
                      { id: 3, source: "StatsCan Index", page: "Q3 2025" },
                    ].map((cite) => (
                      <div key={cite.id} className="text-sm group cursor-pointer p-2 hover:bg-slate-50 rounded-lg transition-colors">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                            {cite.id}
                          </div>
                          <span className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{cite.source}</span>
                        </div>
                        <p className="text-xs text-slate-400 pl-7">
                          Ref: <span className="text-slate-500">{cite.page}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* --- VIEW: POLICY ENGINE --- */}
          {view === 'policy' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Policy Compliance Engine</h1>
                <p className="text-slate-500 mt-1">Rule sets and eligibility criteria for active programs.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Housing Accelerator Fund</h3>
                      <p className="text-xs text-slate-500">Last updated: Nov 15, 2025</p>
                    </div>
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-200">Active</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Max Funding</span>
                      <span className="font-mono font-medium">$15M</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Min Units</span>
                      <span className="font-mono font-medium">50</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Affordable %</span>
                      <span className="font-mono font-medium">≥30%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Infrastructure Grant Program</h3>
                      <p className="text-xs text-slate-500">Last updated: Oct 28, 2025</p>
                    </div>
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-200">Active</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Max Funding</span>
                      <span className="font-mono font-medium">$25M</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Project Type</span>
                      <span className="font-medium">Transit/Water</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Co-funding</span>
                      <span className="font-mono font-medium">≥40%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow opacity-50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Green Retrofit Initiative</h3>
                      <p className="text-xs text-slate-500">Last updated: Sep 12, 2025</p>
                    </div>
                    <span className="px-2 py-1 bg-slate-100 text-slate-500 text-xs font-medium rounded-full border border-slate-200">Paused</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Max Funding</span>
                      <span className="font-mono font-medium">$5M</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Energy Target</span>
                      <span className="font-mono font-medium">-30%</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                      <span className="text-slate-500">Status</span>
                      <span className="font-medium">Under Review</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --- VIEW: ANALYTICS --- */}
          {view === 'analytics' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Program Analytics</h1>
                <p className="text-slate-500 mt-1">Performance metrics across all intake streams.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Processing Speed</div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-slate-900">4.2</span>
                    <span className="text-sm text-slate-500">seconds</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                    <ArrowRight className="w-3 h-3 rotate-[-45deg]" />
                    <span>90% faster than manual</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Applications Processed</div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-slate-900">847</span>
                    <span className="text-sm text-slate-500">this month</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                    <ArrowRight className="w-3 h-3 rotate-[-45deg]" />
                    <span>+23% vs. last month</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Accuracy Rate</div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-slate-900">98.4%</span>
                    <span className="text-sm text-slate-500">verified</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Within tolerance</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4">Application Volume by Program</h3>
                <div className="space-y-4">
                  {[
                    { program: "Housing Accelerator Fund", count: 342, percent: 68 },
                    { program: "Infrastructure Grant", count: 156, percent: 31 },
                    { program: "Green Retrofit Initiative", count: 89, percent: 18 },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">{item.program}</span>
                        <span className="text-slate-500 font-mono">{item.count} applications</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
