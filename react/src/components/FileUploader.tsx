import { useState, type DragEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface FileDropzoneProps {
  /** "Drop certificate or browse". */
  title: ReactNode;
  /** Mono hint: accepted types and size. */
  hint?: ReactNode;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
}

/** Drop zone with a hidden file input; keyboard users open the picker with Enter / Space. */
export function FileDropzone({ title, hint, accept, multiple, disabled, onFiles }: FileDropzoneProps) {
  const [over, setOver] = useState(false);
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); if (!disabled) onFiles(Array.from(e.dataTransfer.files)); };
  return (
    <label className={cx('av-upload', over && 'av-upload--dragover')} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={drop} aria-disabled={disabled || undefined}>
      <input type="file" className="av-sr-only" accept={accept} multiple={multiple} disabled={disabled} onChange={e => { onFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <span className="av-upload__icon"><Icon name="upload" size={20} /></span>
      <span className="av-upload__title">{over ? 'Release to upload' : title}</span>
      {hint && !over ? <span className="av-upload__hint">{hint}</span> : null}
    </label>
  );
}

export interface FileItemProps {
  name: ReactNode;
  /** uploading (with progress), done (validated) or error. */
  status: 'uploading' | 'done' | 'error';
  /** 0–100 while uploading. */
  progress?: number;
  /** "4.2 KB · VALIDATED" or the error text. */
  meta?: ReactNode;
  onRemove?: () => void;
  onCancel?: () => void;
  onRetry?: () => void;
}

/** One file row under the drop zone. */
export function FileItem({ name, status, progress = 0, meta, onRemove, onCancel, onRetry }: FileItemProps) {
  return (
    <div className={cx('av-file', status === 'error' && 'av-file--error')}>
      {status === 'done' ? <span className="av-file__ok"><Icon name="check" size={16} strokeWidth={2} /></span>
        : status === 'error' ? <span style={{ color: 'var(--av-text-error)' }}><Icon name="alert" size={16} /></span>
        : <span style={{ color: 'var(--av-icon-tertiary)' }}><Icon name="file" size={16} /></span>}
      <span className="av-file__body">
        <span className="av-file__name">{name}</span>
        {status === 'uploading'
          ? <span className="av-progress av-progress--sm"><span className="av-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Upload progress"><span className="av-progress__fill" style={{ width: `${progress}%` }} /></span></span>
          : meta ? <span className="av-file__meta">{meta}</span> : null}
      </span>
      {status === 'uploading' && onCancel ? <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label="Cancel upload" onClick={onCancel}><Icon name="x" size={16} /></button> : null}
      {status === 'done' && onRemove ? <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label="Remove file" onClick={onRemove}><Icon name="trash" size={16} /></button> : null}
      {status === 'error' && onRetry ? <button type="button" className="av-btn av-btn--ghost av-btn--sm" onClick={onRetry}>Retry</button> : null}
    </div>
  );
}
