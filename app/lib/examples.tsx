import { useState } from "react";
import { Input } from "../../registry/ui/input";
import styles from "../site.module.css";

export const descriptions: Record<string, string> = {
  "geb-theme": "淡いアンバーと濃紺の配色に、Ubuntu・Noto Sans JP を組み合わせたテーマ。",
  "shake-field": "エラー状態になった入力欄を短く左右に揺らす Field。",
  input: "shadcn/ui Base Vega のスタイルを使う入力欄。",
};

const buttonClass =
  "rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-xs hover:opacity-90";

export function ThemePreview() {
  return (
    <div className={`${styles.demo} rounded-lg border border-border bg-background text-foreground`}>
      <div className={styles.swatches}>
        {[
          ["Background", "bg-background text-foreground"],
          ["Card", "bg-card text-card-foreground"],
          ["Primary", "bg-primary text-primary-foreground"],
          ["Muted", "bg-muted text-muted-foreground"],
        ].map(([label, color]) => (
          <div key={label} className={`rounded-md border border-border p-3 text-sm ${color}`}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShakePreview() {
  const [invalid, setInvalid] = useState(false);
  const [multiline, setMultiline] = useState(false);
  const inputId = "shake-preview-input";
  const errorId = "shake-preview-error";
  const control = {
    id: inputId,
    "aria-invalid": invalid,
    "aria-describedby": invalid ? errorId : undefined,
    placeholder: multiline ? "メッセージ" : "名前",
  };

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <button
          className={buttonClass}
          type="button"
          aria-pressed={invalid}
          onClick={() => setInvalid(!invalid)}
        >
          エラー状態
        </button>
        <button
          className="rounded-md border border-border px-3 py-2 text-sm"
          type="button"
          aria-pressed={multiline}
          onClick={() => {
            setInvalid(false);
            setMultiline(!multiline);
          }}
        >
          Textarea
        </button>
      </div>
      <div role="group" data-slot="field" data-invalid={invalid} className={styles.field}>
        <label htmlFor={inputId} className="text-sm font-medium">
          {multiline ? "メッセージ" : "名前"}
        </label>
        {multiline ? (
          <textarea
            {...control}
            rows={3}
            className="rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground aria-invalid:border-destructive"
          />
        ) : (
          <Input {...control} />
        )}
        {invalid && (
          <p id={errorId} role="alert" className="text-sm text-destructive">
            この項目を入力してください。
          </p>
        )}
      </div>
    </div>
  );
}

export function InputPreview() {
  return (
    <div className={styles.demo}>
      <div className={styles.field}>
        <label htmlFor="input-preview" className="text-sm font-medium">
          名前
        </label>
        <Input id="input-preview" placeholder="名前を入力" />
      </div>
      <div className={styles.field}>
        <label htmlFor="input-disabled" className="text-sm font-medium">
          無効
        </label>
        <Input id="input-disabled" disabled defaultValue="編集できません" />
      </div>
      <div className={styles.field}>
        <label htmlFor="input-invalid" className="text-sm font-medium">
          エラー
        </label>
        <Input id="input-invalid" aria-invalid defaultValue="invalid" />
      </div>
    </div>
  );
}
