"use client"

import { Editable as EditablePrimitive } from "@ark-ui/react/editable"
import { CheckIcon, PencilIcon, XIcon } from "lucide-react"
import { Children, isValidElement, type ReactElement, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import styles from "./editable.module.css"

type EditableProps = Omit<EditablePrimitive.RootProps, "asChild" | "children"> & {
  label: string
  children: ReactElement | readonly [ReactElement, ...ReactNode[]]
}

function Editable({ className, label, children, autoResize = false, ...props }: EditableProps) {
  const [editor, ...actions] = Children.toArray(children)

  if (!isValidElement(editor)) {
    throw new Error("Editable requires an input or textarea as its first child.")
  }

  return (
    <EditablePrimitive.Root
      data-slot="editable-root"
      {...props}
      autoResize={autoResize}
      className={cn(styles.row, "group/editable text-base text-foreground", className)}
    >
      <EditablePrimitive.Label className="sr-only">{label}</EditablePrimitive.Label>
      <EditablePrimitive.Area className={cn(styles.field, "group/editable-field")}>
        <EditablePrimitive.Preview
          data-slot="editable-preview"
          style={{ whiteSpace: "pre-wrap" }}
          className={cn(
            styles.preview,
            "min-h-9 rounded-md border border-transparent px-2.5 py-1.5 text-base outline-none md:text-sm group-has-[textarea]/editable-field:min-h-16 group-has-[textarea]/editable-field:py-2",
            "data-placeholder-shown:text-muted-foreground data-disabled:opacity-50",
            "not-data-disabled:not-aria-readonly:cursor-text group-hover/editable:not-data-disabled:not-aria-readonly:border-input group-hover/editable:not-data-disabled:not-aria-readonly:inset-shadow-xs dark:group-hover/editable:not-data-disabled:not-aria-readonly:bg-input/30",
            "group-focus-within/editable:not-data-disabled:not-aria-readonly:border-input group-focus-within/editable:not-data-disabled:not-aria-readonly:inset-shadow-xs dark:group-focus-within/editable:not-data-disabled:not-aria-readonly:bg-input/30",
            "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive",
          )}
        />
        <EditablePrimitive.Input asChild>
          {editor}
        </EditablePrimitive.Input>
      </EditablePrimitive.Area>
      {actions}
    </EditablePrimitive.Root>
  )
}

function EditableIndicator({ className }: { className?: string }) {
  return (
    <EditablePrimitive.Context>
      {(editable) => {
        const { disabled, readOnly } = editable.getInputProps()
        if (disabled || readOnly) return null

        return (
          <div
            className={cn(
              styles.actions,
              "group-hover/editable:[&>button]:bg-muted group-focus-within/editable:[&>button]:bg-muted",
              className,
            )}
            data-slot="editable-indicator"
          >
            {editable.editing ? (
              <>
                <EditablePrimitive.SubmitTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <CheckIcon aria-hidden="true" />
                  </Button>
                </EditablePrimitive.SubmitTrigger>
                <EditablePrimitive.CancelTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <XIcon aria-hidden="true" />
                  </Button>
                </EditablePrimitive.CancelTrigger>
              </>
            ) : (
              <EditablePrimitive.EditTrigger asChild>
                <Button variant="ghost" size="icon">
                  <PencilIcon aria-hidden="true" />
                </Button>
              </EditablePrimitive.EditTrigger>
            )}
          </div>
        )
      }}
    </EditablePrimitive.Context>
  )
}

export { Editable, EditableIndicator, type EditableProps }
