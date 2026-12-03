import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Editable } from "../../registry/ui/editable";
import { Button } from "../../registry/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../registry/ui/select";
import { Switch } from "../../registry/ui/switch";
import { Textarea } from "../../registry/ui/textarea";
import { Input } from "../../registry/ui/input";
import styles from "../site.module.css";

export const descriptions: Record<string, string> = {
  "geb-theme": "淡いアンバーと濃紺の配色に、Ubuntu・Noto Sans JP を組み合わせたテーマ。",
  "shake-field": "エラー状態になった入力欄を短く左右に揺らす Field。",
  input: "shadcn/ui Base Vega のスタイルを使う入力欄。",
  button: "操作を実行するボタン。用途に合わせて外観とサイズを選べます。",
  textarea: "複数行のテキストを入力する欄。",
  select: "候補を開いて項目を選ぶ入力欄。",
  editable: "表示中のテキストをその場で編集できます。",
  switch: "設定のオンとオフを切り替えるスイッチ。",
};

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
        <Button
          variant={invalid ? "default" : "outline"}
          type="button"
          aria-pressed={invalid}
          onClick={() => setInvalid(!invalid)}
        >
          エラー状態
        </Button>
        <Button
          variant={multiline ? "default" : "outline"}
          type="button"
          aria-pressed={multiline}
          onClick={() => {
            setInvalid(false);
            setMultiline(!multiline);
          }}
        >
          Textarea
        </Button>
      </div>
      <div role="group" data-slot="field" data-invalid={invalid} className={styles.field}>
        <label htmlFor={inputId} className="text-sm font-medium">
          {multiline ? "メッセージ" : "名前"}
        </label>
        {multiline ? <Textarea {...control} rows={3} /> : <Input {...control} />}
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
          通常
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
      <div className={styles.field}>
        <label htmlFor="input-file" className="text-sm font-medium">
          ファイル
        </label>
        <Input id="input-file" type="file" />
      </div>
    </div>
  );
}

export function ButtonPreview() {
  return (
    <div className={styles.demo}>
      <div className={styles.field}>
        <h3 className="text-sm font-medium">バリアント</h3>
        <div className={styles.controls}>
          {(["default", "outline", "secondary", "ghost", "destructive", "link"] as const).map(
            (variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ),
          )}
        </div>
      </div>
      <div className={styles.field}>
        <h3 className="text-sm font-medium">サイズ</h3>
        <div className={styles.controls}>
          {(["xs", "sm", "default", "lg"] as const).map((size) => (
            <Button key={size} size={size}>
              {size}
            </Button>
          ))}
        </div>
      </div>
      <div className={styles.field}>
        <h3 className="text-sm font-medium">アイコンサイズ</h3>
        <div className={styles.controls}>
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
            <div key={size} className={styles.iconExample}>
              <Button size={size} aria-label={`追加 (${size})`}>
                <PlusIcon />
              </Button>
              <span className="text-xs text-muted-foreground">{size}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <Button disabled>無効</Button>
        <Button aria-invalid>エラー</Button>
      </div>
    </div>
  );
}

export function TextareaPreview() {
  return (
    <div className={styles.demo}>
      <div className={styles.field}>
        <label htmlFor="textarea-default" className="text-sm font-medium">
          通常
        </label>
        <Textarea id="textarea-default" placeholder="メモを入力" />
      </div>
      <div className={styles.field}>
        <label htmlFor="textarea-disabled" className="text-sm font-medium">
          無効
        </label>
        <Textarea id="textarea-disabled" disabled defaultValue="編集できません" />
      </div>
      <div className={styles.field}>
        <label htmlFor="textarea-invalid" className="text-sm font-medium">
          エラー
        </label>
        <Textarea id="textarea-invalid" aria-invalid defaultValue="入力を確認" />
      </div>
    </div>
  );
}

const fruits = [
  { value: "apple", label: "りんご" },
  { value: "orange", label: "みかん" },
  { value: "pear", label: "なし" },
];

export function SelectPreview() {
  return (
    <div className={styles.demo}>
      {[
        { id: "default", label: "未選択" },
        { id: "selected", label: "選択済み", defaultValue: "apple" },
        { id: "small", label: "小サイズ", size: "sm" as const },
        { id: "disabled", label: "無効", disabled: true },
        { id: "invalid", label: "エラー", invalid: true },
      ].map(({ id, label, defaultValue, size, disabled, invalid }) => (
        <div key={id} className={styles.field}>
          <label htmlFor={`select-${id}`} className="text-sm font-medium">
            {label}
          </label>
          <Select items={fruits} defaultValue={defaultValue ?? null} disabled={disabled}>
            <SelectTrigger id={`select-${id}`} size={size} aria-invalid={invalid}>
              <SelectValue>
                {(value) => fruits.find((fruit) => fruit.value === value)?.label ?? "果物を選択"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>果物</SelectLabel>
                {fruits.map(({ value, label }) => (
                  <SelectItem key={value} value={value} disabled={value === "pear"}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
              <SelectSeparator />
              <SelectItem value={null}>選択を解除</SelectItem>
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  );
}

export function SwitchPreview() {
  return (
    <div className={styles.demo}>
      {[
        { id: "off", label: "オフ" },
        { id: "on", label: "オン", defaultChecked: true },
        { id: "small", label: "小サイズ", size: "sm" as const },
        { id: "disabled", label: "無効", disabled: true },
        { id: "invalid", label: "エラー", "aria-invalid": true },
      ].map(({ id, label, ...props }) => (
        <div key={id} className={styles.switchExample}>
          <Switch id={`switch-${id}`} {...props} />
          <label htmlFor={`switch-${id}`} className="text-sm font-medium">
            {label}
          </label>
        </div>
      ))}
    </div>
  );
}

export function EditablePreview() {
  return (
    <div className={styles.demo}>
      <Editable
        label="プロジェクト名"
        defaultValue="プロジェクト名"
        className="text-2xl font-bold tracking-tight text-primary"
      />
      <Editable
        label="説明"
        defaultValue="プロジェクトの説明"
        className="text-sm italic text-muted-foreground"
      />
      <Editable label="メモ" placeholder="メモを入力" />
      <Editable label="状態" defaultValue="編集できません" disabled />
    </div>
  );
}
