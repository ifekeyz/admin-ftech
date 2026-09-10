import { useState, type ReactNode } from 'react'
import { EditorContent, useEditor, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import Image from '@tiptap/extension-image'
import {
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Link as LinkIcon,
  Link2Off,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo2,
  Redo2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { EditorUrlDialog } from './editor-url-dialog'

interface RichEmailEditorProps {
  value: string
  onChange: (html: string) => void
  ariaInvalid?: boolean
}

export function RichEmailEditor({ value, onChange, ariaInvalid }: RichEmailEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { rel: 'noopener noreferrer', target: '_blank' },
        },
      }),
      Placeholder.configure({
        placeholder: 'Write your email…',
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Image.configure({ HTMLAttributes: { style: 'max-width:100%;height:auto;' } }),
    ],
    content: value || '',
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
    editorProps: {
      attributes: {
        class: 'email-editor-content',
      },
    },
  })

  if (!editor) return null

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[10px] border border-[#E7E7E7] bg-card transition-colors focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/25',
        ariaInvalid && 'border-destructive',
      )}
    >
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}

interface ToolbarProps {
  editor: Editor
}

function Toolbar({ editor }: ToolbarProps) {
  const [linkOpen, setLinkOpen] = useState(false)
  const [imageOpen, setImageOpen] = useState(false)

  const applyLink = (url: string) => {
    if (!url) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  const removeLink = () =>
    editor.chain().focus().extendMarkRange('link').unsetLink().run()

  const applyImage = (url: string) => {
    if (url) editor.chain().focus().setImage({ src: url }).run()
  }

  return (
    <>
    <div className='flex flex-wrap items-center gap-0.5 border-b border-[#F1F1F1] bg-[#F9FAFB] p-1.5'>
      <ToolbarButton
        label='Bold'
        active={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Italic'
        active={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Underline'
        active={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <Underline className='size-4' />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        label='Heading 1'
        active={editor.isActive('heading', { level: 1 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      >
        <Heading1 className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Heading 2'
        active={editor.isActive('heading', { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <Heading2 className='size-4' />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        label='Bullet list'
        active={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Numbered list'
        active={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className='size-4' />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        label='Add link'
        active={editor.isActive('link')}
        onClick={() => setLinkOpen(true)}
      >
        <LinkIcon className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Remove link'
        active={false}
        disabled={!editor.isActive('link')}
        onClick={removeLink}
      >
        <Link2Off className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Insert image'
        active={false}
        onClick={() => setImageOpen(true)}
      >
        <ImageIcon className='size-4' />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        label='Align left'
        active={editor.isActive({ textAlign: 'left' })}
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
      >
        <AlignLeft className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Align center'
        active={editor.isActive({ textAlign: 'center' })}
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
      >
        <AlignCenter className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Align right'
        active={editor.isActive({ textAlign: 'right' })}
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
      >
        <AlignRight className='size-4' />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        label='Undo'
        active={false}
        disabled={!editor.can().undo()}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <Undo2 className='size-4' />
      </ToolbarButton>
      <ToolbarButton
        label='Redo'
        active={false}
        disabled={!editor.can().redo()}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <Redo2 className='size-4' />
      </ToolbarButton>
    </div>

      <EditorUrlDialog
        open={linkOpen}
        onOpenChange={setLinkOpen}
        title='Add link'
        label='Link URL'
        initialValue={(editor.getAttributes('link').href as string) ?? ''}
        confirmLabel='Apply link'
        onRemove={editor.isActive('link') ? removeLink : undefined}
        removeLabel='Remove link'
        onSubmit={applyLink}
      />
      <EditorUrlDialog
        open={imageOpen}
        onOpenChange={setImageOpen}
        title='Insert image'
        label='Image URL'
        placeholder='https://…/image.png'
        confirmLabel='Insert image'
        onSubmit={applyImage}
      />
    </>
  )
}

interface ToolbarButtonProps {
  label: string
  active: boolean
  disabled?: boolean
  onClick: () => void
  children: ReactNode
}

function ToolbarButton({
  label,
  active,
  disabled = false,
  onClick,
  children,
}: ToolbarButtonProps) {
  return (
    <button
      type='button'
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'grid size-8 place-items-center rounded-[6px] text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:opacity-40',
        active && 'bg-navy-700 text-white hover:bg-navy-600',
      )}
    >
      {children}
    </button>
  )
}

function Divider() {
  return <span className='mx-1 h-5 w-px bg-[#E7E7E7]' />
}
