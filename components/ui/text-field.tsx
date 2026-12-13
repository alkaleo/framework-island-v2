import * as React from "react"
import { CircleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

type TextFieldBaseProps = {
  label: string
  placeholder?: string
  value?: string
  defaultValue?: string
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  type?: React.HTMLInputTypeAttribute
  name?: string
  id?: string
  disabled?: boolean
  required?: boolean
  error?: boolean
  helperText?: string
  className?: string
  inputClassName?: string
}

export type TextFieldProps = TextFieldBaseProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    keyof TextFieldBaseProps
  >

export function TextField({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = "text",
  name,
  id,
  disabled = false,
  required = false,
  error = false,
  helperText,
  className,
  inputClassName,
  "aria-describedby": ariaDescribedByProp,
  "aria-invalid": ariaInvalidProp,
  ...rest
}: TextFieldProps) {
  const reactId = React.useId()
  const inputId = id ?? reactId
  const descriptionId = `${inputId}-description`
  const showDescription = Boolean(helperText)

  const describedBy =
    [showDescription ? descriptionId : undefined, ariaDescribedByProp]
      .filter(Boolean)
      .join(" ") || undefined

  return (
    <div className={cn("flex flex-col gap-12", className)}>
      <label
        htmlFor={inputId}
        className={cn(
          "text-body-md text-text-secondary",
          disabled ? "text-border" : undefined
        )}
      >
        {label}
        {required ? (
          <span className="text-brand-secondary" aria-hidden={true}>
            {" "}
            *
          </span>
        ) : null}
      </label>

      <div
        className={cn(
          "flex h-48 w-full items-center gap-8 border border-solid bg-surface-secondary px-16 py-12 transition-colors rounded-xxs",
          disabled
            ? "border-border hover:border-text-primary focus-within:border-text-primary"
            : error
              ? "border-brand-secondary hover:border-text-primary focus-within:border-text-primary"
              : "border-border hover:border-text-primary focus-within:border-text-primary"
        )}
      >
        <input
          {...rest}
          id={inputId}
          type={type}
          name={name}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          aria-invalid={error ? true : ariaInvalidProp}
          aria-describedby={describedBy}
          className={cn(
            "min-h-0 min-w-0 flex-1 border-0 bg-transparent text-body-md text-text-primary outline-none placeholder:text-text-secondary disabled:cursor-not-allowed disabled:text-border disabled:placeholder:text-border",
            inputClassName
          )}
        />

        {error ? (
          <CircleAlert
            className="h-20 w-20 shrink-0 text-brand-secondary"
            aria-hidden={true}
          />
        ) : null}
      </div>

      {showDescription ? (
        <p
          id={descriptionId}
          className={cn(
            "text-body-sm",
            error ? "text-brand-secondary" : "text-text-secondary"
          )}
        >
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
