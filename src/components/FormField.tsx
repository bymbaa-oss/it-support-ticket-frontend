import { Form } from 'antd'
import type { ReactElement } from 'react'
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form'

interface Props<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  label: string
  render: (field: {
    id: string
    value: T[FieldPath<T>]
    onChange: (...event: unknown[]) => void
    onBlur: () => void
  }) => ReactElement
}

/** React Hook Form-ийг Ant Design-ийн Form.Item-тэй холбоно */
export function FormField<T extends FieldValues>({ control, name, label, render }: Props<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item
          label={label}
          htmlFor={name}
          validateStatus={fieldState.error ? 'error' : undefined}
          help={fieldState.error?.message}
        >
          {render({ id: name, value: field.value, onChange: field.onChange, onBlur: field.onBlur })}
        </Form.Item>
      )}
    />
  )
}
