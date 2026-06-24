import { useState, useMemo } from 'react';
import {
  Scale, Star, CheckCircle2, Filter, Send, X, ShieldCheck, Download, Clock,
} from 'lucide-react';
import type { PipelineResult, Lawyer } from '../../../types';
import { generateCertificate } from '../../../lib/api';
import { gradeColor } from '../riskHelpers';

const LAWYERS: Lawyer[] = [
  {
    id: 'l1',
    name: 'Sarah Chen',
    specialization: 'Freelance',
    yearsExperience: 12,
    rating: 4.9,
    pricePerConsultation: 180,
    verified: true,
    responseTime: '24 hours',
    credentials: 'J.D. Stanford, Contract Law Specialist',
  },
  {
    id: 'l2',
    name: 'Marcus Okonkwo',
    specialization: 'Employment',
    yearsExperience: 15,
    rating: 4.8,
    pricePerConsultation: 220,
    verified: true,
    responseTime: '48 hours',
    credentials: 'J.D. Yale, Employment Law',
  },
  {
    id: 'l3',
    name: 'Priya Sharma',
    specialization: 'IP',
    yearsExperience: 10,
    rating: 4.9,
    pricePerConsultation: 200,
    verified: true,
    responseTime: '24 hours',
    credentials: 'J.D. Berkeley, IP & Copyright',
  },
  {
    id: 'l4',
    name: 'James Whitfield',
    specialization: 'NDA',
    yearsExperience: 18,
    rating: 4.7,
    pricePerConsultation: 150,
    verified: true,
    responseTime: '36 hours',
    credentials: 'J.D. Columbia, Confidentiality Law',
  },
  {
    id: 'l5',
    name: 'Elena Rodriguez',
    specialization: 'Freelance',
    yearsExperience: 8,
    rating: 4.6,
    pricePerConsultation: 120,
    verified: false,
    responseTime: '48 hours',
    credentials: 'J.D. UCLA, Contract Review',
  },
  {
    id: 'l6',
    name: 'David Kim',
    specialization: 'Employment',
    yearsExperience: 20,
    rating: 5.0,
    pricePerConsultation: 280,
    verified: true,
    responseTime: '24 hours',
    credentials: 'J.D. Harvard, Senior Employment Counsel',
  },
  {
    id: 'l7',
    name: 'Aisha Bello',
    specialization: 'IP',
    yearsExperience: 14,
    rating: 4.8,
    pricePerConsultation: 190,
    verified: true,
    responseTime: '36 hours',
    credentials: 'J.D. NYU, Technology & IP',
  },
  {
    id: 'l8',
    name: 'Thomas Reid',
    specialization: 'NDA',
    yearsExperience: 11,
    rating: 4.5,
    pricePerConsultation: 130,
    verified: false,
    responseTime: '48 hours',
    credentials: 'J.D. Georgetown, Corporate Law',
  },
];

const SPECIALIZATIONS = ['All', 'Freelance', 'NDA', 'Employment', 'IP'];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`}
        />
      ))}
      <span className="text-slate-400 text-xs ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

function AvatarInitials({ name }: { name: string }) {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2);
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white font-bold text-sm">
      {initials}
    </div>
  );
}

function LawyerCard({
  lawyer,
  selected,
  onToggle,
}: {
  lawyer: Lawyer;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`bg-slate-900/60 border rounded-2xl p-4 transition-all ${
        selected ? 'border-blue-500 ring-1 ring-blue-500/30' : 'border-slate-700/50'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <AvatarInitials name={lawyer.name} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-white font-semibold text-sm truncate">{lawyer.name}</span>
              {lawyer.verified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
              )}
            </div>
            <p className="text-slate-500 text-xs truncate">{lawyer.specialization} · {lawyer.yearsExperience}y exp</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <Stars rating={lawyer.rating} />
        <span className="text-slate-400 text-xs flex items-center gap-1">
          <Clock className="w-3 h-3" />{lawyer.responseTime}
        </span>
      </div>

      <p className="text-slate-500 text-xs mb-3 line-clamp-1">{lawyer.credentials}</p>

      <div className="flex items-center justify-between gap-2">
        <span className="text-white font-bold text-sm">${lawyer.pricePerConsultation}<span className="text-slate-500 font-normal text-xs">/review</span></span>
        <button
          onClick={onToggle}
          disabled={!selected && selected === false && false}
          className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
            selected
              ? 'bg-blue-600 text-white border border-blue-500'
              : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-600'
          }`}
        >
          {selected ? 'Selected' : 'Request Review'}
        </button>
      </div>
    </div>
  );
}

function ConfirmationModal({
  lawyers,
  pipeline,
  onClose,
  onConfirmed,
}: {
  lawyers: Lawyer[];
  pipeline: PipelineResult;
  onClose: () => void;
  onConfirmed: () => void;
}) {
  const contractType = pipeline.pass1.contract_type;
  const grade = pipeline.pass3.letter_grade;
  const wordCount = pipeline.contract_text.split(/\s+/).length;
  const pageCount = Math.max(1, Math.ceil(wordCount / 500));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" role="dialog">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <h3 className="text-white font-bold text-lg">Review Request Summary</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-slate-500 text-xs mb-1">Type</p>
              <p className="text-slate-200 text-sm font-medium">{contractType}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-1">Pages</p>
              <p className="text-slate-200 text-sm font-medium">{pageCount}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-1">Risk Grade</p>
              <p className={`text-sm font-bold ${gradeColor(grade)}`}>{grade}</p>
            </div>
          </div>

          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Sending to ({lawyers.length})</p>
            <div className="space-y-2">
              {lawyers.map((l) => (
                <div key={l.id} className="flex items-center justify-between bg-slate-800/40 border border-slate-700/50 rounded-lg p-2.5">
                  <div className="flex items-center gap-2">
                    <AvatarInitials name={l.name} />
                    <div>
                      <p className="text-slate-200 text-sm font-medium">{l.name}</p>
                      <p className="text-slate-500 text-xs">{l.credentials}</p>
                    </div>
                  </div>
                  <span className="text-slate-400 text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />{l.responseTime}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 bg-amber-950/30 border border-amber-700/30 rounded-xl py-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-xs font-semibold">Trust Seal Pending</span>
          </div>

          <button
            onClick={onConfirmed}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-colors"
          >
            Send for Review
          </button>
        </div>
      </div>
    </div>
  );
}

function CertificateDisplay({
  certificate,
  onDownload,
  onReset,
}: {
  certificate: { certificate_id: string; contract_title: string; review_date: string; lawyer_name: string; lawyer_credentials: string; risk_grade: string; verified: boolean; issued_at: string };
  onDownload: () => void;
  onReset: () => void;
}) {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-amber-500/30 rounded-2xl p-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <ShieldCheck className="w-6 h-6 text-amber-400" />
          <span className="text-amber-400 font-bold text-sm uppercase tracking-wider">Trust Certificate</span>
        </div>

        <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-full mb-4">
          <CheckCircle2 className="w-8 h-8 text-amber-400" />
        </div>

        <h3 className="text-white font-bold text-xl mb-1">{certificate.contract_title}</h3>
        <p className="text-slate-400 text-xs mb-4">Reviewed on {certificate.review_date}</p>

        <div className="bg-slate-800/50 rounded-xl p-4 mb-4 space-y-2 text-left">
          <div className="flex justify-between">
            <span className="text-slate-500 text-xs">Reviewer</span>
            <span className="text-slate-200 text-xs font-medium">{certificate.lawyer_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 text-xs">Credentials</span>
            <span className="text-slate-200 text-xs">{certificate.lawyer_credentials}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 text-xs">Risk Grade</span>
            <span className={`text-xs font-bold ${gradeColor(certificate.risk_grade as any)}`}>{certificate.risk_grade}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 text-xs">Certificate ID</span>
            <span className="text-slate-400 text-xs font-mono">{certificate.certificate_id.slice(0, 8)}</span>
          </div>
        </div>

        <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-4">
          <span className="text-emerald-400 text-xs font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />Verified by Legal Professional
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onDownload}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl font-semibold text-sm transition-colors"
          >
            <Download className="w-4 h-4" />Download
          </button>
          <button
            onClick={onReset}
            className="flex-1 py-2.5 rounded-xl font-semibold text-sm bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
          >
            Review Another
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LawyersTab({ pipeline }: { pipeline: PipelineResult }) {
  const [spec, setSpec] = useState('All');
  const [maxPrice, setMaxPrice] = useState(300);
  const [minRating, setMinRating] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [showConfirm, setShowConfirm] = useState(false);
  const [reviewedLawyers, setReviewedLawyers] = useState<Lawyer[]>([]);
  const [certificate, setCertificate] = useState<any>(null);
  const [loadingCert, setLoadingCert] = useState(false);

  const filtered = useMemo(
    () =>
      LAWYERS.filter(
        (l) =>
          (spec === 'All' || l.specialization === spec) &&
          l.pricePerConsultation <= maxPrice &&
          l.rating >= minRating
      ),
    [spec, maxPrice, minRating]
  );

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 3) {
        next.add(id);
      }
      return next;
    });
  };

  const selectedLawyers = LAWYERS.filter((l) => selected.has(l.id));

  const handleSendForReview = () => {
    setReviewedLawyers(selectedLawyers);
    setShowConfirm(false);
    // Simulate: show "complete review" buttons
  };

  const completeReview = async (lawyer: Lawyer) => {
    setLoadingCert(true);
    try {
      const cert = await generateCertificate({
        contractTitle: pipeline.pass1.contract_type || 'Freelance Agreement',
        reviewDate: new Date().toISOString().split('T')[0],
        lawyerName: lawyer.name,
        lawyerCredentials: lawyer.credentials,
        riskGrade: pipeline.pass3.letter_grade || 'B',
      });
      setCertificate(cert);
    } catch {
      // Generate locally as fallback (still uses uuid server-side normally)
      setCertificate({
        certificate_id: crypto.randomUUID(),
        contract_title: pipeline.pass1.contract_type,
        review_date: new Date().toISOString().split('T')[0],
        lawyer_name: lawyer.name,
        lawyer_credentials: lawyer.credentials,
        risk_grade: pipeline.pass3.letter_grade,
        verified: true,
        issued_at: new Date().toISOString(),
      });
    } finally {
      setLoadingCert(false);
    }
  };

  const downloadCertificate = () => {
    if (!certificate) return;
    const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Trust Certificate - ${certificate.contract_title}</title>
<style>
  body { font-family: Georgia, serif; background: #0f172a; color: #e2e8f0; margin: 0; padding: 40px; }
  .cert { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1e293b, #0f172a); border: 2px solid #f59e0b; border-radius: 20px; padding: 40px; text-align: center; }
  h1 { color: #f59e0b; font-size: 20px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 20px; }
  .seal { font-size: 48px; }
  .field { text-align: left; margin: 20px 0; }
  .label { color: #64748b; font-size: 12px; text-transform: uppercase; }
  .value { color: #e2e8f0; font-size: 14px; }
  .badge { display: inline-block; background: #064e3b; color: #34d399; padding: 8px 20px; border-radius: 20px; margin-top: 20px; }
  .id { color: #64748b; font-family: monospace; font-size: 11px; margin-top: 20px; }
</style></head>
<body><div class="cert">
  <h1>Trust Certificate</h1>
  <div class="seal">&#9989;</div>
  <h2>${certificate.contract_title}</h2>
  <div class="field"><div class="label">Reviewer</div><div class="value">${certificate.lawyer_name}</div></div>
  <div class="field"><div class="label">Credentials</div><div class="value">${certificate.lawyer_credentials}</div></div>
  <div class="field"><div class="label">Review Date</div><div class="value">${certificate.review_date}</div></div>
  <div class="field"><div class="label">Risk Grade</div><div class="value">${certificate.risk_grade}</div></div>
  <div class="badge">Verified by Legal Professional</div>
  <div class="id">Certificate ID: ${certificate.certificate_id}</div>
</div></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trust-certificate-${certificate.certificate_id.slice(0, 8)}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (certificate) {
    return <CertificateDisplay certificate={certificate} onDownload={downloadCertificate} onReset={() => { setCertificate(null); setReviewedLawyers([]); setSelected(new Set()); }} />;
  }

  return (
    <div className="space-y-4">
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
        <div className="flex items-center gap-1.5 mb-3">
          <Filter className="w-4 h-4 text-slate-500" />
          <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Filter Lawyers</span>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-slate-500 text-xs mb-1.5">Specialization</label>
            <select
              value={spec}
              onChange={(e) => setSpec(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            >
              {SPECIALIZATIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-slate-500 text-xs mb-1.5">Max Price: ${maxPrice}</label>
            <input
              type="range"
              min={100}
              max={300}
              step={20}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-500 text-xs mb-1.5">Min Rating: {minRating.toFixed(1)}</label>
            <input
              type="range"
              min={0}
              max={5}
              step={0.5}
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
        </div>
      </div>

      {reviewedLawyers.length > 0 && (
        <div className="bg-blue-950/30 border border-blue-700/40 rounded-2xl p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Scale className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">Reviews In Progress</span>
          </div>
          <div className="space-y-2">
            {reviewedLawyers.map((l) => (
              <div key={l.id} className="flex items-center justify-between bg-slate-900/50 rounded-xl p-3">
                <div className="flex items-center gap-2.5">
                  <AvatarInitials name={l.name} />
                  <div>
                    <p className="text-slate-200 text-sm font-medium">{l.name}</p>
                    <p className="text-slate-500 text-xs">{l.specialization} · Est. {l.responseTime}</p>
                  </div>
                </div>
                <button
                  onClick={() => completeReview(l)}
                  disabled={loadingCert}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-600/30 hover:bg-emerald-600/30 transition-colors disabled:opacity-60"
                >
                  {loadingCert ? 'Generating...' : 'Mark Complete'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((lawyer) => (
          <LawyerCard
            key={lawyer.id}
            lawyer={lawyer}
            selected={selected.has(lawyer.id)}
            onToggle={() => toggle(lawyer.id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10 text-slate-500 text-sm">No lawyers match your filters.</div>
      )}

      {selected.size > 0 && (
        <div className="sticky bottom-4 z-30">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-xl">
            <span className="text-slate-300 text-sm">
              {selected.size} lawyer{selected.size !== 1 ? 's' : ''} selected
              <span className="text-slate-500 ml-1">({3 - selected.size} remaining)</span>
            </span>
            <button
              onClick={() => setShowConfirm(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              <Send className="w-4 h-4" />Send for Review
            </button>
          </div>
        </div>
      )}

      {showConfirm && (
        <ConfirmationModal
          lawyers={selectedLawyers}
          pipeline={pipeline}
          onClose={() => setShowConfirm(false)}
          onConfirmed={handleSendForReview}
        />
      )}
    </div>
  );
}
