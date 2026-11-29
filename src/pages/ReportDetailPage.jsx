import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import CategoryIcon from '../components/CategoryIcon.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { getCategory, STATUS } from '../constants/categories.js'
import { deleteReport, getPhoto, getReport, setReportStatus } from '../db.js'
import {
  formatAccuracy,
  formatCoordinates,
  formatDateTime,
  openStreetMapUrl,
} from '../utils/format.js'

export default function ReportDetailPage({ reportId, onEdit, onDeleted, onShowOnMap }) {
  const report = useLiveQuery(() => getReport(reportId), [reportId])
  const photo = useLiveQuery(() => getPhoto(reportId), [reportId])
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  if (deleting) {
    return <p className="status-text">Deleting report…</p>
  }

  if (report === undefined) {
    return <p className="status-text">Loading report…</p>
  }

  if (report === null) {
    return <p className="status-text">This report no longer exists.</p>
  }

  const category = getCategory(report.category)
  const resolved = report.status === STATUS.RESOLVED
  const hasPosition = report.latitude != null

  function handleToggleStatus() {
    setReportStatus(reportId, resolved ? STATUS.OPEN : STATUS.RESOLVED)
  }

  async function handleDelete() {
    setConfirmingDelete(false)
    setDeleteError(null)
    setDeleting(true)
    try {
      await deleteReport(reportId)
      onDeleted()
    } catch {
      // The report is still there, so show it again with a message.
      setDeleting(false)
      setDeleteError('The report could not be deleted. Please try again.')
    }
  }

  return (
    <article className="report-detail">
      {photo ? (
        <img src={photo} alt={`Photo of the reported problem: ${category.label}`} className="photo" />
      ) : (
        <p className="photo photo--empty">{photo === undefined ? 'Loading photo…' : 'No photo'}</p>
      )}

      <header className="report-detail__header">
        <h2 className="report-detail__title">
          <CategoryIcon categoryId={report.category} size={32} />
          {category.label}
        </h2>
        <StatusBadge status={report.status} />
      </header>

      <p className="report-detail__description">{report.description}</p>

      <dl className="detail-list">
        <dt>Location</dt>
        <dd>
          {hasPosition ? (
            <>
              {formatCoordinates(report.latitude, report.longitude)} (
              {formatAccuracy(report.accuracy)})
              <br />
              <a
                href={openStreetMapUrl(report.latitude, report.longitude)}
                target="_blank"
                rel="noreferrer"
              >
                Open in OpenStreetMap
              </a>
              <button
                type="button"
                className="button button--secondary detail-list__button"
                onClick={() => onShowOnMap(reportId)}
              >
                Show on map
              </button>
            </>
          ) : (
            'No position recorded'
          )}
        </dd>

        {report.locationNote && (
          <>
            <dt>Location note</dt>
            <dd>{report.locationNote}</dd>
          </>
        )}

        <dt>Reported</dt>
        <dd>{formatDateTime(report.createdAt)}</dd>

        {report.updatedAt !== report.createdAt && (
          <>
            <dt>Last updated</dt>
            <dd>{formatDateTime(report.updatedAt)}</dd>
          </>
        )}
      </dl>

      {deleteError && (
        <p className="message message--error" role="alert">
          {deleteError}
        </p>
      )}

      <div className="action-list">
        <button type="button" className="button button--primary" onClick={handleToggleStatus}>
          {resolved ? 'Reopen report' : 'Mark as resolved'}
        </button>
        <button type="button" className="button button--secondary" onClick={() => onEdit(reportId)}>
          Edit report
        </button>
        <button
          type="button"
          className="button button--danger-outline"
          onClick={() => setConfirmingDelete(true)}
        >
          Delete report
        </button>
      </div>

      {confirmingDelete && (
        <ConfirmDialog
          title="Delete this report?"
          message="The report and its photo will be removed from this device. This cannot be undone."
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setConfirmingDelete(false)}
        />
      )}
    </article>
  )
}
