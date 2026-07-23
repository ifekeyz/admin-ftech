import { type ViewableDocument } from './document-viewer-dialog'

interface DocumentListProps {
  documents: ViewableDocument[]
  onView: (doc: ViewableDocument) => void
}

export function DocumentList({ documents, onView }: DocumentListProps) {
  return (
    <div className='flex flex-col rounded-[12px] bg-[#F6F6F6] px-4'>
      {documents.map((doc, index) => (
        <div
          key={doc.id}
          className={
            'flex items-center justify-between gap-4 py-3.5' +
            (index < documents.length - 1 ? ' border-b border-[#E5E5E5]' : '')
          }
        >
          <span className='text-sm text-foreground'>{doc.label}</span>
          <button
            type='button'
            onClick={() => onView(doc)}
            className='shrink-0 rounded-full bg-navy-700 px-5 py-2 text-xs font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            View
          </button>
        </div>
      ))}
    </div>
  )
}
