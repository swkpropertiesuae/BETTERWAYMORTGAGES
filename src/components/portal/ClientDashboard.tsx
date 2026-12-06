'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, CheckCircle2, FileUp, LogOut, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import { SITE, waLink } from '@/data/site';
import { FIELD, JourneyTracker, Notice, aed, callApi, fmtDate } from './shared';

type Doc = {
  id: string;
  owner: 'main_applicant' | 'co_borrower' | 'property';
  category: string;
  name: string;
  mandatory: boolean;
  status: 'pending' | 'uploaded' | 'verified' | 'rejected';
  fileName?: string;
  uploadedAt?: string;
  notes?: string;
};

type Application = {
  refId: string;
  createdAt: string;
  advisorName: string;
  pipelineStage: string;
  propertyDetails: { community: string; emirate: string; propertyValueAed: number; requestedLoanAed: number; transactionType: string };
  mainApplicant: { fullName: string };
  coBorrower?: { fullName: string } | null;
  documents: Doc[];
  notes: Array<{ id: string; authorType: 'staff' | 'client'; authorName: string; message: string; createdAt: string }>;
  bankApplications?: Array<{ bankName: string; status: string; appliedAt: string }>;
};

const STATUS: Record<Doc['status'], [string, string]> = {
  pending: ['Needed', 'border-line bg-[#fbfaf7] text-slate'],
  uploaded: ['Received', 'border-[#e6d6aa] bg-[#faf5e8] text-[#8a6518]'],
  verified: ['Checked', 'border-[#c5e4da] bg-teal-50 text-teal-700'],
  rejected: ['Upload again', 'border-[#f3c6c3] bg-[#fdf0ef] text-[#8a1c19]'],
};

const OWNER_LABEL: Record<Doc['owner'], string> = {
  main_applicant: 'Your documents',
  co_borrower: 'Co-borrower documents',
  property: 'Property documents',
};

const clean = (msg?: string) => (msg || '').replace(/^[A-Z_]+:\s*/, '');

/** The signed-in client's own application, served by Betterway OS through the website relay. */
export default function ClientDashboard() {
  const router = useRouter();
  const [app, setApp] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const targetDoc = useRef<string | null>(null);

  const load = useCallback(async () => {
    const { ok, status, data } = await callApi<{ application?: Application }>('/api/portal/me');
    if (status === 401) {
      router.replace('/portal/login');
      return;
    }
    if (ok && data.application) setApp(data.application);
    else setError(clean(data.error) || 'Your application could not be loaded.');
    setLoading(false);
  }, [router]);

  useEffect(() => {
    void load();
  }, [load]);

  const pick = (docId: string) => {
    targetDoc.current = docId;
    fileInput.current?.click();
  };

  const upload = async (file: File | undefined) => {
    const docId = targetDoc.current;
    if (fileInput.current) fileInput.current.value = '';
    if (!file || !docId) return;
    if (file.size > 10 * 1024 * 1024) {
      setError('Files must be 10 MB or smaller. Try a lower-resolution scan or photo.');
      return;
    }
    setError(null);
    setFlash(null);
    setUploading(docId);
    const form = new FormData();
    form.append('docId', docId);
    form.append('file', file);
    const { ok, data } = await callApi<{ application?: Application }>('/api/portal/documents/file', { form });
    setUploading(null);
    if (ok && data.application) {
      setApp(data.application);
      setFlash(`${file.name} uploaded. Our team has been notified.`);
    } else setError(clean(data.error) || 'Upload failed. Please try again.');
  };

  const send = async () => {
    if (!message.trim()) return;
    setSending(true);
    const { ok, data } = await callApi<{ application?: Application }>('/api/portal/notes', { json: { message: message.trim() } });
    setSending(false);
    if (ok && data.application) {
      setApp(data.application);
      setMessage('');
    } else setError(clean(data.error) || 'Message not sent. Please try again.');
  };

  const signOut = async () => {
    await callApi('/api/portal/auth', { json: { action: 'logout' } });
    router.replace('/portal/login');
  };

  if (loading) return <div className="card animate-pulse text-sm text-slate">Loading your application…</div>;
  if (!app) return <Notice tone="error">{error || 'Your application could not be loaded.'}</Notice>;

  const required = app.documents.filter((d) => d.mandatory);
  const requiredDone = required.filter((d) => d.status === 'uploaded' || d.status === 'verified').length;
  const groups = (['main_applicant', 'co_borrower', 'property'] as const).map((o) => [o, app.documents.filter((d) => d.owner === o)] as const).filter(([, d]) => d.length);
  const notes = [...app.notes].sort((x, y) => x.createdAt.localeCompare(y.createdAt));

  return (
    <div className="grid gap-6">
      <input ref={fileInput} type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx" onChange={(e) => void upload(e.target.files?.[0])} />

      <div className="card flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">Application</p>
          <p className="num mt-1 text-xl font-semibold text-navy">{app.refId}</p>
          <p className="mt-1 text-sm text-slate">
            {app.mainApplicant.fullName}
            {app.coBorrower ? ` & ${app.coBorrower.fullName}` : ''} · applied {fmtDate(app.createdAt)} · advisor {app.advisorName}
          </p>
          <p className="mt-1 text-sm text-slate">
            {app.propertyDetails.community}, {app.propertyDetails.emirate} · loan {aed(app.propertyDetails.requestedLoanAed)} on {aed(app.propertyDetails.propertyValueAed)}
          </p>
        </div>
        <button type="button" onClick={() => void signOut()} className="btn btn-ghost !py-2 text-sm">
          <LogOut size={15} /> Sign out
        </button>
      </div>

      <section className="card" aria-labelledby="progress-h">
        <h2 id="progress-h" className="h3 mb-4">
          Where your application is
        </h2>
        <JourneyTracker stageCode={app.pipelineStage} />
      </section>

      {error && <Notice tone="error">{error}</Notice>}
      {flash && <Notice tone="success">{flash}</Notice>}

      <section className="card" aria-labelledby="docs-h">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 id="docs-h" className="h3">
            Documents
          </h2>
          <p className="text-sm text-slate">
            <strong className="num text-navy">
              {requiredDone} of {required.length}
            </strong>{' '}
            required documents received
          </p>
        </div>
        <div className="mb-5 h-2 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${required.length ? (requiredDone / required.length) * 100 : 0}%` }} />
        </div>
        <div className="grid gap-6">
          {groups.map(([owner, docs]) => (
            <div key={owner}>
              <h3 className="mb-2 text-sm font-semibold text-navy">{OWNER_LABEL[owner]}</h3>
              <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
                {docs.map((d) => {
                  const [label, cls] = STATUS[d.status];
                  return (
                    <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink">
                          {d.name}
                          {d.mandatory && <span className="text-[#9b1f1c]"> *</span>}
                        </p>
                        <p className="truncate text-xs text-slate">
                          {d.fileName ? `${d.fileName} · ${fmtDate(d.uploadedAt)}` : d.category}
                          {d.status === 'rejected' && d.notes ? ` · ${d.notes}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${cls}`}>{label}</span>
                        {d.status !== 'verified' && (
                          <button
                            type="button"
                            onClick={() => pick(d.id)}
                            disabled={uploading !== null}
                            className="inline-flex items-center gap-1.5 rounded-btn border border-line px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal disabled:opacity-50"
                            aria-label={`Upload ${d.name}`}
                          >
                            <FileUp size={14} /> {uploading === d.id ? 'Uploading…' : d.fileName ? 'Replace' : 'Upload'}
                          </button>
                        )}
                        {d.status === 'verified' && <CheckCircle2 size={18} className="text-teal" aria-label="Checked" />}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate">
          <ShieldCheck size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          PDF, photo, Word or Excel, up to 10 MB each. Files are stored privately and only your Betterway team can open them.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card" aria-labelledby="banks-h">
          <h2 id="banks-h" className="h3 mb-3 flex items-center gap-2">
            <Building2 size={18} className="text-teal" /> Banks
          </h2>
          {app.bankApplications && app.bankApplications.length ? (
            <ul className="divide-y divide-line">
              {app.bankApplications.map((b) => (
                <li key={`${b.bankName}-${b.appliedAt}`} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="font-medium text-ink">{b.bankName}</span>
                  <span className="text-right text-slate">
                    {b.status}
                    <span className="block text-xs">{fmtDate(b.appliedAt)}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-relaxed text-slate">Your advisor chooses the banks with you once your documents are in. Each bank you apply to appears here with its status.</p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-slate">Your advisor will explain each bank&rsquo;s offer and terms to you directly.</p>
        </section>

        <section className="card" aria-labelledby="msg-h">
          <h2 id="msg-h" className="h3 mb-3 flex items-center gap-2">
            <MessageSquare size={18} className="text-teal" /> Messages
          </h2>
          <ul className="max-h-72 space-y-2.5 overflow-y-auto pe-1">
            {notes.map((n) => (
              <li key={n.id} className={`rounded-2xl px-3.5 py-2.5 text-sm ${n.authorType === 'client' ? 'ms-8 bg-teal-50 text-teal-700' : 'me-8 bg-[#fbfaf7] text-ink'}`}>
                <p className="text-[11px] font-semibold opacity-70">
                  {n.authorType === 'client' ? 'You' : n.authorName} · {fmtDate(n.createdAt)}
                </p>
                <p className="mt-0.5 whitespace-pre-line leading-relaxed">{n.message}</p>
              </li>
            ))}
          </ul>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <label className="sr-only" htmlFor="portal-msg">
              Message to your advisor
            </label>
            <input id="portal-msg" className={`${FIELD} !mt-0`} placeholder="Write to your advisor…" maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} />
            <button type="submit" className="btn btn-primary !px-4" disabled={sending || !message.trim()} aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
          <p className="mt-3 text-xs text-slate">
            Urgent?{' '}
            <a href={waLink(`Hi Betterway, my application reference is ${app.refId}.`)} className="font-semibold text-teal underline">
              WhatsApp us
            </a>{' '}
            or call <a href={SITE.phoneHref} className="font-semibold text-teal underline">{SITE.phone}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
