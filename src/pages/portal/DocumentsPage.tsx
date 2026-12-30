import { AlertTriangle, CheckCircle2, Clock, Upload } from '../../components/Icons'
import { useState, type ChangeEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Stepper } from '../../components/Stepper'
import { usePortal } from '../../context/PortalContext'
import { usePageMeta } from '../../hooks/usePageMeta'

export function DocumentsPage() {
  usePageMeta(
    'Document Verification',
    'Upload scanned admission documents, track Pending, Approved or Returned status and re-upload if needed.'
  )
  const { user, isAuthenticated, uploadDocument, notify } = usePortal()
  const [uploadError, setUploadError] = useState('')

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  const handleFile = (docId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const validType =
      file.type === 'application/pdf' ||
      file.type === 'image/jpeg' ||
      file.type === 'image/jpg'
    if (!validType) {
      setUploadError('Only PDF or JPG files are accepted.')
      notify('Only PDF or JPG files are accepted.', 'error')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('File exceeds the 2 MB limit. Please compress and try again.')
      notify('File exceeds the 2 MB limit.', 'error')
      return
    }
    setUploadError('')
    const mb = (file.size / (1024 * 1024)).toFixed(2)
    uploadDocument(docId, file.name, `${mb} MB`)
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="card-smh p-6">
        <Stepper currentStep={user.tokenPaid ? 5 : 4} highlightCurrent />
      </div>

      <div className="card-smh p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="mb-3 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
            <h1 className="font-serif text-[26px] md:text-[32px]">
              Step 4: Verify &amp; token fee
            </h1>
            <p className="mt-1 text-[15px] text-muted">
              Upload clear PDF or JPG scans (up to [2] MB each). Staff review each document as
              Pending, Approved or Returned.
            </p>
          </div>
          {user.docsVerified && !user.tokenPaid && (
            <Link to="/payment" className="btn-primary shrink-0">
              Pay token fee
            </Link>
          )}
        </div>

        {uploadError && (
          <p role="alert" className="rounded-lg border border-danger/35 bg-danger-bg px-4 py-3 text-sm font-medium text-danger">
            {uploadError}
          </p>
        )}

        <div className="divide-y divide-line rounded-xl border border-line bg-white">
          {user.documents.map((doc) => {
            const inputId = `doc-upload-${doc.id}`
            const badge =
              doc.status === 'Approved'
                ? { label: 'Approved', cls: 'bg-success-bg text-success', Icon: CheckCircle2 }
                : doc.status === 'Returned'
                  ? { label: 'Returned', cls: 'bg-danger-bg text-danger', Icon: AlertTriangle }
                  : doc.status === 'Pending'
                    ? { label: 'Pending', cls: 'bg-warning-bg text-warning', Icon: Clock }
                    : { label: 'Not uploaded', cls: 'bg-off-white text-muted', Icon: Upload }

            return (
              <div key={doc.id} className="p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-ui text-[15px] font-medium text-deep-teal">
                      {doc.label}
                      {!doc.required && (
                        <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
                      )}
                    </p>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-ui text-xs font-medium ${badge.cls}`}>
                      <badge.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {badge.label}
                    </span>
                  </div>

                  {doc.fileName && (
                    <p className="mt-1 text-sm text-muted truncate">
                      {doc.fileName} · {doc.fileSize} · Uploaded {doc.uploadedAt}
                    </p>
                  )}

                  {doc.status === 'Returned' && doc.returnReason && (
                    <p className="mt-2 rounded-lg bg-danger-bg px-3 py-2 text-sm text-danger">
                      <strong>Please upload this document again:</strong> {doc.returnReason}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  <input
                    id={inputId}
                    type="file"
                    accept="application/pdf,image/jpeg"
                    onChange={(e) => handleFile(doc.id, e)}
                    className="sr-only"
                  />
                  <label
                    htmlFor={inputId}
                    className={
                      doc.status === 'Returned'
                        ? 'btn-primary min-h-[42px] py-2 cursor-pointer'
                        : 'btn-secondary min-h-[42px] py-2 cursor-pointer'
                    }
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    {doc.status === 'Returned'
                      ? 'Re-upload'
                      : doc.status === 'Missing'
                        ? 'Upload'
                        : 'Replace'}
                  </label>
                </div>
              </div>
            )
          })}
        </div>

        {/* Token fee action */}
        <div className="rounded-xl border border-line bg-off-white p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-ui text-[15px] font-semibold text-deep-teal">Token fee unlock</p>
            <p className="text-sm text-muted">
              {user.tokenPaid
                ? 'Token fee paid. Your admission confirmation is in progress.'
                : user.docsVerified
                  ? 'All required documents are approved. You can now pay the token fee.'
                  : 'Once admissions staff approve your documents, the Pay token button activates here.'}
            </p>
          </div>
          {user.tokenPaid ? (
            <Link to="/admission-letter" className="btn-secondary">
              View admission letter
            </Link>
          ) : (
            <Link
              to="/payment"
              aria-disabled={!user.docsVerified}
              className={
                user.docsVerified
                  ? 'btn-primary'
                  : 'btn-secondary opacity-55 pointer-events-none'
              }
            >
              Pay token
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
