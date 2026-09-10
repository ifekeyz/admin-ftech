import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { usePageHeader, useCreateEmailCampaign } from '@/hooks'
import {
  ActionSuccessDialog,
  ConfirmActionDialog,
  InlineError,
  SegmentToggle,
} from '@/components/common'
import { CustomerPicker } from '@/components/notifications'
import {
  buildCampaignHtml,
  composeCampaignSchema,
  type ComposeCampaignValues,
} from '@/components/email-campaigns'
import { cn } from '@/lib/utils'
import type { CreateEmailCampaignPayload } from '@/types/email-campaign'
import type { NotificationRecipient } from '@/types/customer-notification'

const inputClass =
  'w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

const DEFAULT_VALUES: ComposeCampaignValues = {
  subject: '',
  targetType: 'all',
  mode: 'builder',
  headline: '',
  body: '',
  buttonLabel: '',
  buttonUrl: '',
  html: '',
}

const AUDIENCE_OPTIONS: { value: ComposeCampaignValues['targetType']; label: string }[] = [
  { value: 'all', label: 'All users' },
  { value: 'selected', label: 'Selected users' },
]

const MODE_OPTIONS: { value: ComposeCampaignValues['mode']; label: string }[] = [
  { value: 'builder', label: 'Guided editor' },
  { value: 'html', label: 'Raw HTML' },
]

export default function CreateEmailCampaignPage() {
  usePageHeader('New Email Campaign', 'Compose an email and choose who receives it')
  const navigate = useNavigate()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ComposeCampaignValues>({
    resolver: zodResolver(composeCampaignSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const [recipients, setRecipients] = useState<NotificationRecipient[]>([])
  const [recipientError, setRecipientError] = useState<string | null>(null)
  const [pending, setPending] = useState<CreateEmailCampaignPayload | null>(null)
  const [created, setCreated] = useState(false)

  const createCampaign = useCreateEmailCampaign()

  const values = useWatch({ control })
  const previewHtml = useMemo(() => {
    if (values.mode === 'html') return values.html ?? ''
    return buildCampaignHtml({
      headline: values.headline || 'Your headline goes here',
      body: values.body || 'Start typing your message and it will appear here.',
      buttonLabel: values.buttonLabel,
      buttonUrl: values.buttonUrl,
    })
  }, [values])

  const targetType = values.targetType ?? 'all'
  const mode = values.mode ?? 'builder'

  const submit = (formValues: ComposeCampaignValues) => {
    setRecipientError(null)
    if (formValues.targetType === 'selected' && recipients.length === 0) {
      setRecipientError('Select at least one recipient.')
      return
    }

    const html =
      formValues.mode === 'html'
        ? (formValues.html ?? '')
        : buildCampaignHtml({
            headline: formValues.headline ?? '',
            body: formValues.body ?? '',
            buttonLabel: formValues.buttonLabel,
            buttonUrl: formValues.buttonUrl,
          })

    setPending({
      subject: formValues.subject.trim(),
      html,
      targetType: formValues.targetType,
      ...(formValues.targetType === 'selected'
        ? { targetUserIds: recipients.map((r) => r.id) }
        : {}),
    })
  }

  const confirmCreate = () => {
    if (!pending) return
    createCampaign.mutate(pending, {
      onSuccess: (result) => {
        setPending(null)
        setCreated(true)
        const id = result?.campaign?._id
        if (id) {
          setTimeout(() => navigate(`/notifications/email-campaigns/${id}`), 900)
        }
      },
    })
  }

  return (
    <>
      <Helmet>
        <title>New Email Campaign · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <button
          type='button'
          onClick={() => navigate('/notifications/email-campaigns')}
          className='inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
        >
          <ArrowLeft className='size-4' />
          Back to campaigns
        </button>

        <form
          onSubmit={handleSubmit(submit)}
          noValidate
          className='grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,480px)]'
        >
          <div className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:p-6'>
            <InlineError error={createCampaign.error} />

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='campaign-subject'
                className='text-sm font-semibold text-foreground'
              >
                Subject
              </label>
              <input
                id='campaign-subject'
                placeholder='e.g. New feature: SoftPOS is here!'
                aria-invalid={!!errors.subject}
                className={cn(inputClass, 'h-12')}
                {...register('subject')}
              />
              {errors.subject && (
                <p className='text-xs text-destructive'>{errors.subject.message}</p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <span className='text-sm font-semibold text-foreground'>Audience</span>
              <Controller
                control={control}
                name='targetType'
                render={({ field }) => (
                  <SegmentToggle
                    ariaLabel='Choose audience'
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(value)
                      if (value === 'all') {
                        setRecipients([])
                        setRecipientError(null)
                      }
                    }}
                    options={AUDIENCE_OPTIONS}
                  />
                )}
              />
            </div>

            {targetType === 'selected' && (
              <div className='flex flex-col gap-2'>
                <CustomerPicker
                  selected={recipients}
                  onChange={(next) => {
                    setRecipients(next)
                    if (next.length > 0) setRecipientError(null)
                  }}
                  ariaInvalid={!!recipientError}
                />
                <p className='text-xs text-muted-foreground'>
                  {recipients.length} recipient
                  {recipients.length === 1 ? '' : 's'} selected
                </p>
                {recipientError && (
                  <p className='text-xs text-destructive'>{recipientError}</p>
                )}
              </div>
            )}

            <div className='border-t border-[#F1F1F1] pt-5'>
              <div className='flex flex-wrap items-center justify-between gap-3'>
                <span className='text-sm font-semibold text-foreground'>
                  Email content
                </span>
                <Controller
                  control={control}
                  name='mode'
                  render={({ field }) => (
                    <SegmentToggle
                      ariaLabel='Choose editor mode'
                      value={field.value}
                      onChange={field.onChange}
                      options={MODE_OPTIONS}
                    />
                  )}
                />
              </div>

              {mode === 'builder' ? (
                <div className='mt-4 flex flex-col gap-5'>
                  <div className='flex flex-col gap-2'>
                    <label
                      htmlFor='campaign-headline'
                      className='text-sm font-semibold text-foreground'
                    >
                      Headline
                    </label>
                    <input
                      id='campaign-headline'
                      placeholder='e.g. Say hello to SoftPOS'
                      aria-invalid={!!errors.headline}
                      className={cn(inputClass, 'h-12')}
                      {...register('headline')}
                    />
                    {errors.headline && (
                      <p className='text-xs text-destructive'>
                        {errors.headline.message}
                      </p>
                    )}
                  </div>

                  <div className='flex flex-col gap-2'>
                    <label
                      htmlFor='campaign-body'
                      className='text-sm font-semibold text-foreground'
                    >
                      Message
                    </label>
                    <textarea
                      id='campaign-body'
                      rows={7}
                      placeholder={
                        'Write your message here.\n\nLeave a blank line between paragraphs.'
                      }
                      aria-invalid={!!errors.body}
                      className={cn(inputClass, 'resize-y py-3 leading-relaxed')}
                      {...register('body')}
                    />
                    {errors.body && (
                      <p className='text-xs text-destructive'>
                        {errors.body.message}
                      </p>
                    )}
                  </div>

                  <div className='grid gap-4 sm:grid-cols-2'>
                    <div className='flex flex-col gap-2'>
                      <label
                        htmlFor='campaign-button-label'
                        className='text-sm font-semibold text-foreground'
                      >
                        Button label{' '}
                        <span className='font-normal text-muted-foreground'>
                          (optional)
                        </span>
                      </label>
                      <input
                        id='campaign-button-label'
                        placeholder='e.g. Learn more'
                        className={cn(inputClass, 'h-12')}
                        {...register('buttonLabel')}
                      />
                    </div>
                    <div className='flex flex-col gap-2'>
                      <label
                        htmlFor='campaign-button-url'
                        className='text-sm font-semibold text-foreground'
                      >
                        Button link
                      </label>
                      <input
                        id='campaign-button-url'
                        placeholder='https://…'
                        aria-invalid={!!errors.buttonUrl}
                        className={cn(inputClass, 'h-12')}
                        {...register('buttonUrl')}
                      />
                      {errors.buttonUrl && (
                        <p className='text-xs text-destructive'>
                          {errors.buttonUrl.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className='mt-4 flex flex-col gap-2'>
                  <label
                    htmlFor='campaign-html'
                    className='text-sm font-semibold text-foreground'
                  >
                    HTML
                  </label>
                  <textarea
                    id='campaign-html'
                    rows={14}
                    placeholder='<h1>Heading</h1><p>Body copy…</p>'
                    aria-invalid={!!errors.html}
                    className={cn(
                      inputClass,
                      'resize-y py-3 font-mono text-xs leading-relaxed',
                    )}
                    {...register('html')}
                  />
                  {errors.html && (
                    <p className='text-xs text-destructive'>{errors.html.message}</p>
                  )}
                </div>
              )}
            </div>

            <button
              type='submit'
              className='self-start rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Review campaign
            </button>
          </div>

          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <div className='sticky top-0 flex flex-col gap-3'>
              <span className='text-sm font-semibold text-foreground'>Preview</span>
              <div className='overflow-hidden rounded-[10px] border border-[#F1F1F1]'>
                <iframe
                  title='Email preview'
                  sandbox=''
                  srcDoc={previewHtml}
                  className='h-[520px] w-full bg-white'
                />
              </div>
            </div>
          </div>
        </form>
      </div>

      <ConfirmActionDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open && !createCampaign.isPending) setPending(null)
        }}
        title='Send this campaign?'
        description={
          pending
            ? pending.targetType === 'all'
              ? 'This email will be queued for delivery to all users.'
              : `This email will be queued for delivery to ${pending.targetUserIds?.length ?? 0} selected user${
                  (pending.targetUserIds?.length ?? 0) === 1 ? '' : 's'
                }.`
            : ''
        }
        confirmLabel='Send campaign'
        isPending={createCampaign.isPending}
        onConfirm={confirmCreate}
      />

      <ActionSuccessDialog
        open={created}
        onOpenChange={setCreated}
        title='Campaign queued'
        description='The campaign was created and is being delivered.'
      />
    </>
  )
}
