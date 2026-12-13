import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Flex, Form, Input, Select } from 'antd'
import { useForm } from 'react-hook-form'
import { FormField } from '@/components/FormField'
import { CATEGORY_LABEL, PRIORITY_META, toOptions } from '@/constants'
import type { TicketInput } from '@/types'
import { ticketSchema } from './ticketSchema'

interface Props {
  initial?: TicketInput
  submitText: string
  onSubmit: (values: TicketInput) => Promise<void>
  onCancel: () => void
}

export function TicketForm({ initial, submitText, onSubmit, onCancel }: Props) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<TicketInput>({
    resolver: zodResolver(ticketSchema),
    defaultValues: initial ?? { title: '', description: '', priority: 'MEDIUM' },
  })

  return (
    <Form layout="vertical" component="div">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          control={control}
          name="title"
          label="Гарчиг"
          render={(field) => <Input {...field} value={field.value as string} />}
        />
        <FormField
          control={control}
          name="description"
          label="Тайлбар"
          render={(field) => <Input.TextArea {...field} value={field.value as string} rows={5} />}
        />
        <FormField
          control={control}
          name="category"
          label="Ангилал"
          render={(field) => (
            <Select {...field} placeholder="Сонгох" options={toOptions(CATEGORY_LABEL)} />
          )}
        />
        <FormField
          control={control}
          name="priority"
          label="Эрэмбэ"
          render={(field) => <Select {...field} options={toOptions(PRIORITY_META)} />}
        />
        <Flex gap={8} justify="flex-end">
          <Button onClick={onCancel}>Болих</Button>
          <Button type="primary" htmlType="submit" loading={isSubmitting}>
            {submitText}
          </Button>
        </Flex>
      </form>
    </Form>
  )
}
