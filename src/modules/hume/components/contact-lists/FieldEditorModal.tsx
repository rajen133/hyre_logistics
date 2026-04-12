import React, { useEffect, useState } from "react";
import { Alert, Input, Modal, Select, Switch } from "antd";
import { MyButton } from "components";
import { AppIconType, HumeContactFieldType, HumeContactListField } from "interfaces";
import { normalizeFieldKey } from "../../utils/contactList";

type FieldDraft = HumeContactListField & { optionsText?: string };

interface Props {
  open: boolean;
  title: string;
  field?: FieldDraft | null;
  uniqueCount?: number;
  onCancel: () => void;
  onSave: (field: FieldDraft) => void;
}

const FIELD_TYPES: Array<{ label: string; value: HumeContactFieldType }> = [
  { label: "Email", value: "email" },
  { label: "Phone", value: "phone" },
  { label: "Text", value: "text" },
  { label: "Boolean", value: "boolean" },
  { label: "Number", value: "number" },
  { label: "Date", value: "date" },
  { label: "Single Option", value: "single_option" },
  { label: "Multi Option", value: "multi_option" },
];

const UNIQUE_TYPES = new Set<HumeContactFieldType>(["text", "email", "phone", "date", "number"]);

function createEmptyField(index = 0): FieldDraft {
  return {
    key: `field_${index + 1}`,
    label: "",
    type: "text",
    required: false,
    primaryEmail: false,
    primaryPhone: false,
    isUnique: false,
    optionsText: "",
  };
}

function normalizeOptions(value?: string) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function FieldEditorModal({ open, title, field, uniqueCount = 0, onCancel, onSave }: Props) {
  const [draft, setDraft] = useState<FieldDraft>(createEmptyField());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const next = field
      ? {
          ...field,
          optionsText: field.optionsText || field.options?.join(", ") || "Option 1, Option 2",
        }
      : {
          ...createEmptyField(),
          optionsText: "Option 1, Option 2",
        };
    setDraft(next);
    setError(null);
  }, [field, open]);

  const canUsePrimaryEmail = draft.type === "email";
  const canUsePrimaryPhone = draft.type === "phone";
  const canUseUnique = UNIQUE_TYPES.has(draft.type) && (draft.isUnique || uniqueCount === 0);
  const isOptionType = draft.type === "single_option" || draft.type === "multi_option";

  const update = (next: Partial<FieldDraft>) => {
    setDraft((prev) => {
      const merged = { ...prev, ...next };
      if (merged.type !== "email") merged.primaryEmail = false;
      if (merged.type !== "phone") merged.primaryPhone = false;
      if (!UNIQUE_TYPES.has(merged.type)) merged.isUnique = false;
      if (merged.type !== "single_option" && merged.type !== "multi_option") {
        merged.optionsText = "";
      } else if (!merged.optionsText) {
        merged.optionsText = "Option 1, Option 2";
      }
      return merged;
    });
  };

  const handleSave = () => {
    if (!draft.label.trim()) {
      setError("Label is required");
      return;
    }
    if (!draft.type) {
      setError("Field type is required");
      return;
    }
    if (isOptionType) {
      const options = normalizeOptions(draft.optionsText);
      if (options.length < 2) {
        setError("Add at least two options");
        return;
      }
    }
    onSave({
      ...draft,
      key: normalizeFieldKey(draft.label) || draft.key,
      optionsText: isOptionType ? draft.optionsText : "",
    });
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      title={title}
      width={760}
      centered
      destroyOnClose
    >
      <div className="flex flex-col gap-4">
        {error && <Alert type="error" message={error} showIcon />}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 p-4">
            <div className="text-sm font-medium text-gray-500">Label</div>
            <Input
              value={draft.label}
              onChange={(event) => update({ label: event.target.value })}
              placeholder="Customer name"
              size="large"
              className="mt-2"
            />
          </div>
          <div className="rounded-xl border border-gray-200 p-4">
            <div className="text-sm font-medium text-gray-500">Type</div>
            <Select
              value={draft.type}
              onChange={(value) => update({ type: value })}
              options={FIELD_TYPES}
              size="large"
              className="mt-2 w-full"
            />
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <div className="font-medium">Rules</div>
              <div className="text-sm text-gray-500">
                Key is generated automatically and stays hidden.
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2">
              <div>
                <div className="text-sm font-medium">Required</div>
                <div className="text-xs text-gray-500">Must be filled before saving a contact</div>
              </div>
              <Switch
                checked={Boolean(draft.required)}
                onChange={(checked) => update({ required: checked })}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2">
              <div>
                <div className="text-sm font-medium">Unique</div>
                <div className="text-xs text-gray-500">Value cannot repeat in the same list</div>
              </div>
              {canUseUnique ? (
                <Switch
                  checked={Boolean(draft.isUnique)}
                  onChange={(checked) => update({ isUnique: checked })}
                />
              ) : (
                <span className="text-sm text-gray-400">Hidden</span>
              )}
            </div>

            {canUsePrimaryEmail ? (
              <div className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2">
                <div>
                  <div className="text-sm font-medium">Primary Email</div>
                  <div className="text-xs text-gray-500">Shown only for email fields</div>
                </div>
                <Switch
                  checked={Boolean(draft.primaryEmail)}
                  onChange={(checked) => update({ primaryEmail: checked })}
                />
              </div>
            ) : null}

            {canUsePrimaryPhone ? (
              <div className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2">
                <div>
                  <div className="text-sm font-medium">Primary Phone</div>
                  <div className="text-xs text-gray-500">Shown only for phone fields</div>
                </div>
                <Switch
                  checked={Boolean(draft.primaryPhone)}
                  onChange={(checked) => update({ primaryPhone: checked })}
                />
              </div>
            ) : null}
          </div>

          {isOptionType && (
            <div className="mt-4">
              <div className="mb-2 text-sm font-medium">Options</div>
              <Input.TextArea
                rows={4}
                value={draft.optionsText || "Option 1, Option 2"}
                onChange={(event) => update({ optionsText: event.target.value })}
                placeholder="Option 1, Option 2"
              />
              <div className="mt-2 text-xs text-gray-500">
                Enter at least two comma-separated options.
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <MyButton name="Cancel" variant="outlined" onClick={onCancel} />
          <MyButton name="Save Field" iconType={AppIconType.ADD} onClick={handleSave} />
        </div>
      </div>
    </Modal>
  );
}

export default FieldEditorModal;
