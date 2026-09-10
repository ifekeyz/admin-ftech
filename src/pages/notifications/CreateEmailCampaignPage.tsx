import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Users, X } from 'lucide-react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { usePageHeader, useCreateEmailCampaign } from '@/hooks'
import {
  ActionSuccessDialog,
  ConfirmActionDialog,
  InlineError,
  SegmentToggle,
} from '@/components/common'
import {
  RichEmailEditor,
  SelectRecipientsDialog,
  composeCampaignSchema,
  wrapEmailBody,
  type ComposeCampaignValues,
} from '@/components/email-campaigns'
import { cn } from '@/lib/utils'
import { sanitizeEmailHtml } from '@/lib/sanitize-html'
import type { CreateEmailCampaignPayload } from '@/types/email-campaign'
import type { NotificationRecipient } from '@/types/customer-notification'

const inputClass =
  'w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

const DEFAULT_VALUES: ComposeCampaignValues = {
  subject: '',
  targetType: 'all',
  contentHtml: '',
}

const AUDIENCE_OPTIONS: { value: ComposeCampaignValues['targetType']; label: string }[] = [
  { value: 'all', label: 'All users' },
  { value: 'selected', label: 'Selected users' },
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
  const [recipientsOpen, setRecipientsOpen] = useState(false)
  const [pending, setPending] = useState<CreateEmailCampaignPayload | null>(null)
  const [created, setCreated] = useState(false)

  const createCampaign = useCreateEmailCampaign()

  const targetType = useWatch({ control, name: 'targetType' }) ?? 'all'
  const contentHtml = useWatch({ control, name: 'contentHtml' }) ?? ''

  const previewHtml = useMemo(
    () => wrapEmailBody(sanitizeEmailHtml(contentHtml || '<p style="color:#8792a2">Your email preview appears here.</p>')),
    [contentHtml],
  )

  const submit = (formValues: ComposeCampaignValues) => {
    setRecipientError(null)
    if (formValues.targetType === 'selected' && recipients.length === 0) {
      setRecipientError('Select at least one recipient.')
      return
    }

    setPending({
      subject: formValues.subject.trim(),
      html: wrapEmailBody(sanitizeEmailHtml(formValues.contentHtml)),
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
              <div className='flex flex-col gap-3'>
                <button
                  type='button'
                  onClick={() => setRecipientsOpen(true)}
                  className={cn(
                    'inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
                    recipientError
                      ? 'border-destructive text-destructive'
                      : 'border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white',
                  )}
                >
                  <Users className='size-4' />
                  {recipients.length > 0
                    ? `Edit recipients (${recipients.length})`
                    : 'Select recipients'}
                </button>

                {recipients.length > 0 && (
                  <ul className='flex flex-wrap gap-2'>
                    {recipients.map((recipient) => (
                      <li
                        key={recipient.id}
                        className='inline-flex items-center gap-1.5 rounded-full bg-brand-100 py-1 pr-1.5 pl-3 text-xs font-semibold text-brand-700'
                      >
                        {recipient.name}
                        <button
                          type='button'
                          onClick={() =>
                            setRecipients((prev) =>
                              prev.filter((r) => r.id !== recipient.id),
                            )
                          }
                          aria-label={`Remove ${recipient.name}`}
                          className='grid size-4 place-items-center rounded-full outline-none hover:bg-brand-200 focus-visible:ring-2 focus-visible:ring-brand-500/40'
                        >
                          <X className='size-3' />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {recipientError && (
                  <p className='text-xs text-destructive'>{recipientError}</p>
                )}
              </div>
            )}

            <div className='flex flex-col gap-2 border-t border-[#F1F1F1] pt-5'>
              <span className='text-sm font-semibold text-foreground'>
                Email content
              </span>
              <Controller
                control={control}
                name='contentHtml'
                render={({ field }) => (
                  <RichEmailEditor
                    value={field.value}
                    onChange={field.onChange}
                    ariaInvalid={!!errors.contentHtml}
                  />
                )}
              />
              {errors.contentHtml && (
                <p className='text-xs text-destructive'>
                  {errors.contentHtml.message}
                </p>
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

      <SelectRecipientsDialog
        open={recipientsOpen}
        onOpenChange={setRecipientsOpen}
        selected={recipients}
        onChange={(next) => {
          setRecipients(next)
          if (next.length > 0) setRecipientError(null)
        }}
      />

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
