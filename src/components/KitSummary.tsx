import type { KitItem, ReviewStatus } from '../types/kit';

interface KitSummaryProps {
  items: KitItem[];
  status: ReviewStatus;
  feedbackMessage: string | null;
  onRemove: (key: string) => void;
  onMarkReviewed: () => void;
  onReset: () => void;
}

export function KitSummary({
  items,
  status,
  feedbackMessage,
  onRemove,
  onMarkReviewed,
  onReset,
}: KitSummaryProps) {
  const statusLabel =
    status === 'reviewed' ? 'Revisado' : 'Pendiente de revisión';

  return (
    <div className="kit-summary">
      <div className="summary-meta">
        <span className={`status-badge status-${status}`}>{statusLabel}</span>
        <span className="summary-count">
          Total: <strong>{items.length}</strong>
        </span>
      </div>

      {feedbackMessage ? (
        <p className="feedback-alert" role="alert">
          {feedbackMessage}
        </p>
      ) : null}

      {items.length === 0 ? (
        <p className="empty-state">Maletín vacío</p>
      ) : (
        <ul className="kit-list">
          {items.map((item) => (
            <li key={item.key} className="kit-item">
              <div className="kit-item-details">
                <span className="kit-item-label">{item.label}</span>
                <span className="kit-item-origin">
                  {item.kind === 'material'
                    ? `Material · Disp. ${item.source.quantity}`
                    : `Digital · ${item.source.format.toUpperCase()}`}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onRemove(item.key)}
              >
                Retirar
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="summary-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onMarkReviewed}
        >
          Marcar como revisado
        </button>
        <button type="button" className="btn btn-outline" onClick={onReset}>
          Reiniciar maletín
        </button>
      </div>
    </div>
  );
}