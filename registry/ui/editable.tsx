import { Editable as EditablePrimitive } from "@ark-ui/react/editable"
import { cn } from "@/lib/utils"

type EditableProps = Omit<EditablePrimitive.RootProps, "asChild" | "children"> & {
  label: string
}

function Editable({ className, label, autoResize = true, ...props }: EditableProps) {
  const textClassName =
    "rounded-[min(var(--radius-md),0.4em)] border border-transparent px-1 outline-none data-disabled:opacity-50"

  return (
    <EditablePrimitive.Root
      {...props}
      autoResize={autoResize}
      data-slot="editable"
      className={cn("text-base text-foreground", className)}
    >
      <EditablePrimitive.Label className="sr-only">{label}</EditablePrimitive.Label>
      <EditablePrimitive.Area>
        <EditablePrimitive.Preview
          data-slot="editable-preview"
          className={cn(
            textClassName,
            "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive data-placeholder-shown:text-muted-foreground not-data-disabled:not-aria-readonly:cursor-text not-data-disabled:not-aria-readonly:hover:bg-muted",
          )}
        />
        <EditablePrimitive.Input
          data-slot="editable-input"
          className={cn(
            textClassName,
            "bg-transparent [font:inherit] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive",
          )}
        />
      </EditablePrimitive.Area>
    </EditablePrimitive.Root>
  )
}

export { Editable, type EditableProps }
