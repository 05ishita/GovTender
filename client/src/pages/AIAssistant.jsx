import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  BrainCircuit, CheckCircle, ClipboardList, Clock, Lightbulb,
  Loader2, ShieldAlert, Sparkles, Target, UploadCloud,
  FileText, X, BriefcaseBusiness
} from "lucide-react";
import api from "../services/api";

const SAMPLE_RFP = `Government Department is seeking qualified bidders for a civil infrastructure project.

The selected bidder must demonstrate experience in project management, technical proposal writing and government procurement.

Required experience: 5+ years.
Project location: Delhi NCR.
Proposal deadline: 30 November 2026.
The proposal must include technical qualifications, financial details, project references and a compliance statement.`;

const TABS = [
  { id: "eligibility", label: "Eligibility Criteria", icon: CheckCircle },
  { id: "compliance", label: "Compliance Checklist", icon: ClipboardList },
  { id: "deadlines", label: "Submission Deadlines", icon: Clock },
  { id: "writer", label: "Writer Match", icon: Target },
];

const AIAssistant = () => {
  const [rfpText, setRfpText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("eligibility");
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);

  const uploadFile = async (file) => {
    if (!file) return;
    const allowed = [".pdf", ".docx"];
    const ext = file.name.toLowerCase().slice(file.name.lastIndexOf("."));
    if (!allowed.includes(ext)) {
      setError("Please upload a PDF or DOCX file.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("File exceeds the 50 MB limit.");
      return;
    }

    setUploading(true);
    setError("");
    setAnalysis(null);
    setFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("rfpFile", file);
      const response = await api.post("/ai/upload-rfp", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setRfpText(response.data.text || "");
      if (!response.data.text?.trim()) {
        setError("No readable text was found. Try another file or paste the text manually.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to read this file. Please try again.");
      setFileName("");
    } finally {
      setUploading(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  };

  const analyzeRfp = async () => {
    if (!rfpText.trim()) {
      setError("Upload a PDF/DOCX or paste the tender content first.");
      return;
    }
    setLoading(true);
    setError("");
    setAnalysis(null);
    try {
      const response = await api.post("/ai/analyze-rfp", { text: rfpText });
      setAnalysis(response.data.analysis);
      setActiveTab("eligibility");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to analyze the RFP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearAnalysis = () => {
    setRfpText("");
    setAnalysis(null);
    setError("");
    setFileName("");
    setActiveTab("eligibility");
    if (fileInput.current) fileInput.current.value = "";
  };

  const list = (title, items) => (
    <AnalysisSection title={title} items={items} />
  );

  const renderTab = () => {
    if (!analysis) return null;

    if (activeTab === "eligibility") {
      return <>
        <SummaryCard summary={analysis.summary} />
        {list("Eligibility & Key Requirements", analysis.keyRequirements)}
        {list("Required Skills", analysis.requiredSkills)}
        {list("Experience Requirements", analysis.experienceRequirements)}
      </>;
    }

    if (activeTab === "compliance") {
      return <>
        {list("Mandatory Compliance Checklist", analysis.keyRequirements)}
        {list("Risk Factors to Review", analysis.riskFactors)}
        {list("Recommended Actions", analysis.recommendations)}
      </>;
    }

    if (activeTab === "deadlines") {
      return <>
        {list("Key Submission Deadlines", analysis.importantDeadlines)}
        {list("Submission Recommendations", analysis.recommendations)}
      </>;
    }

    return <>
      <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
        <h3 className="font-bold text-purple-900">Suggested Writer Profile</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <ProfileBox title="Minimum Experience" value={`${analysis.suggestedWriterProfile?.minimumExperience || 0} years`} />
          <ProfileBox title="Skills" value={analysis.suggestedWriterProfile?.skills?.join(", ") || "Not specified"} />
          <ProfileBox title="Industries" value={analysis.suggestedWriterProfile?.industries?.join(", ") || "Not specified"} />
        </div>
      </div>
      {list("Writer Match Recommendations", analysis.recommendations)}
      <Link to="/create-tender" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
        <Target size={18} /> Match Writers for this RFP
      </Link>
    </>;
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
          <Sparkles size={14} /> AI Powered
        </div>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">AI RFP Assistant</h1>
        <p className="mt-2 max-w-3xl text-slate-500">
          Upload or paste a tender to extract requirements, compliance points, deadlines and writer recommendations.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700"><BrainCircuit size={22} /></div>
              <div>
                <h2 className="font-bold text-slate-900">RFP Content</h2>
                <p className="text-sm text-slate-500">Upload a file or paste text below.</p>
              </div>
            </div>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); uploadFile(e.dataTransfer.files?.[0]); }}
              className={`mt-5 rounded-2xl border-2 border-dashed p-5 text-center transition ${dragging ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-slate-50"}`}
            >
              <UploadCloud className="mx-auto text-blue-600" size={28} />
              <p className="mt-2 text-sm font-semibold text-slate-800">Drag & drop your tender file</p>
              <p className="mt-1 text-xs text-slate-500">PDF or DOCX ? Maximum 50 MB</p>
              <button type="button" onClick={() => fileInput.current?.click()} disabled={uploading}
                className="mt-3 rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">
                Browse Files
              </button>
              <input ref={fileInput} type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden" onChange={(e) => uploadFile(e.target.files?.[0])} />
            </div>

            {uploading && <div className="mt-3 flex items-center gap-2 text-sm text-blue-700"><Loader2 size={16} className="animate-spin" /> Uploading and extracting text?</div>}
            {fileName && !uploading && <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 p-2 text-sm text-emerald-700"><FileText size={16} /><span className="truncate">{fileName}</span><CheckCircle size={16} /></div>}

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Or paste RFP text</span>
              <button type="button" onClick={() => { setRfpText(SAMPLE_RFP); setFileName(""); setError(""); }} className="text-xs font-semibold text-blue-600 hover:text-blue-800">Use demo RFP</button>
            </div>

            <textarea value={rfpText} onChange={(e) => setRfpText(e.target.value)} rows={13}
              placeholder="Paste tender requirements here?" className="mt-3 w-full resize-y rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-800 outline-none focus:border-blue-500" />

            <div className="mt-2 flex justify-between text-xs text-slate-400">
              <span>{rfpText.length.toLocaleString()} characters</span>
              <button type="button" onClick={clearAnalysis} className="inline-flex items-center gap-1 hover:text-slate-700"><X size={13}/> Clear</button>
            </div>

            {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

            <button type="button" onClick={analyzeRfp} disabled={loading || uploading || !rfpText.trim()}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? <><Loader2 size={18} className="animate-spin"/> Analyzing RFP?</> : <><Sparkles size={18}/> Analyze RFP</>}
            </button>
          </div>
        </section>

        <section className="lg:col-span-3">
          {!analysis ? (
            <div className="flex min-h-[560px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <div className="max-w-md">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500"><BrainCircuit size={30}/></div>
                <h2 className="mt-5 text-xl font-bold text-slate-900">Your AI analysis will appear here</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">Upload or paste an RFP and click Analyze RFP to get a structured assessment.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700"><CheckCircle size={22}/></div>
                  <div><h2 className="text-xl font-bold text-slate-900">RFP Analysis Complete</h2><p className="text-sm text-slate-500">Review the generated insights below.</p></div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {TABS.map(({id,label,icon:Icon}) => (
                    <button key={id} type="button" onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${activeTab === id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                      <Icon size={16}/>{label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-5">{renderTab()}</div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const SummaryCard = ({summary}) => (
  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <h2 className="font-bold text-slate-900">RFP Summary</h2>
    <p className="mt-3 text-sm leading-7 text-slate-700">{summary || "No summary was generated."}</p>
  </div>
);

const AnalysisSection = ({title,items}) => {
  const safeItems = Array.isArray(items) ? items : [];
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      {safeItems.length ? <ul className="mt-4 space-y-3">{safeItems.map((item,i) => <li key={`${title}-${i}`} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600"/><span>{item}</span></li>)}</ul> : <p className="mt-4 text-sm text-slate-400">No specific information was identified.</p>}
    </div>
  );
};

const ProfileBox = ({title,value}) => (
  <div className="rounded-2xl bg-white p-4">
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</p>
    <p className="mt-2 text-sm font-semibold leading-6 text-slate-800">{value}</p>
  </div>
);

export default AIAssistant;


