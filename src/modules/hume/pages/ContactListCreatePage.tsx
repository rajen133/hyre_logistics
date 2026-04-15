import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Card, Input } from "antd";
import { MyButton, MyConfirm, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import {
  AppIconType,
  HumeContactFieldType,
  HumeContactList,
  HumeContactListField,
  HumeContactListSourceType,
} from "interfaces";
import Api from "services/Api";
import { useNavigate, useParams } from "react-router-dom";
import {
  normalizeFieldKey,
  unwrapApiData,
  validateContactField,
  validateContactListFieldSet,
} from "../utils/contactList";
import FieldEditorModal from "../components/contact-lists/FieldEditorModal";

const { TextArea } = Input;
const { getApi, postApi, deleteApi } = Api();

type FieldDraft = HumeContactListField & { optionsText?: string };

function createDefaultField(type: HumeContactFieldType = "text", index = 0): FieldDraft {
  const label =
    type === "email"
      ? "Email"
      : type === "phone"
        ? "Phone"
        : index === 0
          ? "Name"
          : `Field ${index + 1}`;
  return {
    key: normalizeFieldKey(label) || `field_${index + 1}`,
    label,
    type,
    required: false,
    primaryEmail: type === "email",
    primaryPhone: type === "phone",
    optionsText: type === "single_option" || type === "multi_option" ? "Option 1, Option 2" : "",
  };
}

function normalizeDraftField(field: FieldDraft): HumeContactListField {
  return {
    key: normalizeFieldKey(field.label) || field.key,
    label: field.label,
    type: field.type,
    required: field.required,
    primaryEmail: field.primaryEmail,
    primaryPhone: field.primaryPhone,
    isUnique: field.isUnique,
    min: field.min,
    max: field.max,
    minLen: field.minLen,
    maxLen: field.maxLen,
    pattern: field.pattern,
    options:
      field.type === "single_option" || field.type === "multi_option"
        ? String(field.optionsText || "")
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        : undefined,
  };
}

function getDefaultFields() {
  return [
    createDefaultField("text", 0),
    createDefaultField("email", 1),
    createDefaultField("phone", 2),
  ];
}

function ContactListCreatePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const [existingList, setExistingList] = useState<HumeContactList | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<FieldDraft[]>(getDefaultFields());
  const [fieldEditorOpen, setFieldEditorOpen] = useState(false);
  const [fieldEditorIndex, setFieldEditorIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const canEditFields = !existingList?.isSeed;

  const fetchList = useCallback(async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      const res = await getApi(ApiUrl.hume.contactListDetails(id));
      const data = unwrapApiData<HumeContactList>(res);
      if (data) {
        setExistingList(data);
        setName(data.name || "");
        setDescription(data.description || "");
        setFields(
          (data.fields || []).length > 0
            ? data.fields.map((field) => ({
                ...field,
                optionsText: field.options?.join(", ") || "",
              }))
            : getDefaultFields()
        );
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load contact list.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const fieldErrors = useMemo(() => {
    return fields.map((field) => validateContactField(normalizeDraftField(field)));
  }, [fields]);

  const canSave = useMemo(() => {
    if (!name.trim()) return false;
    if (fieldErrors.some(Boolean)) return false;
    return validateContactListFieldSet(fields.map(normalizeDraftField)) === null;
  }, [fieldErrors, fields, name]);

  const uniqueCount = useMemo(() => fields.filter((field) => field.isUnique).length, [fields]);

  const saveField = (draft: FieldDraft) => {
    const normalized = {
      ...draft,
      key: normalizeFieldKey(draft.label) || draft.key,
      optionsText:
        draft.type === "single_option" || draft.type === "multi_option"
          ? draft.optionsText || "Option 1, Option 2"
          : "",
    };
    setFields((prev) => {
      if (fieldEditorIndex === null) return [...prev, normalized];
      return prev.map((field, current) => (current === fieldEditorIndex ? normalized : field));
    });
    setFieldEditorOpen(false);
    setFieldEditorIndex(null);
  };

  const openAddField = () => {
    setFieldEditorIndex(null);
    setFieldEditorOpen(true);
  };

  const openEditField = (index: number) => {
    setFieldEditorIndex(index);
    setFieldEditorOpen(true);
  };

  const removeField = (index: number) => {
    setFields((prev) => prev.filter((_, current) => current !== index));
  };

  const saveList = async () => {
    const normalizedFields = fields.map(normalizeDraftField);
    const validation = validateContactListFieldSet(normalizedFields);
    if (validation) {
      setError(validation);
      return;
    }
    try {
      setIsSaving(true);
      const res = await postApi(ApiUrl.hume.contactLists, {
        _id: id,
        name: name.trim(),
        description: description.trim() || undefined,
        sourceType: "custom" as HumeContactListSourceType,
        fields: normalizedFields,
      });
      const created = unwrapApiData<string | { _id?: string }>(res);
      const createdId = typeof created === "string" ? created : created?._id;
      navigate(
        createdId ? PageLinks.hume.contactListDetail(createdId) : PageLinks.hume.contactLists
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save contact list.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    if (!existingList?._id || existingList?.isSeed) return;
    MyConfirm({
      title: "Delete contact list",
      content: "This will remove the list and its custom contacts.",
      okText: "Delete",
      onOk: async () => {
        await deleteApi(ApiUrl.hume.contactListDelete(existingList._id));
        navigate(PageLinks.hume.contactLists);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Contact List" : "Create Contact List"}
      backLink={PageLinks.hume.contactLists}
      titleRightChildren={
        isEdit && !existingList?.isSeed ? (
          <MyButton name="Delete" variant="outlined" onClick={handleDelete} />
        ) : undefined
      }
      transparentPage
    >
      <div className="flex flex-col gap-4">
        {error && <Alert type="error" message={error} showIcon />}
        {existingList?.isSeed && (
          <Alert
            type="info"
            showIcon
            message="Seed contact lists are read-only. You can view them here but field edits are disabled."
          />
        )}
        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Contact list name"
              size="large"
              disabled={existingList?.isSeed}
            />
            <TextArea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Description"
              rows={3}
              className="md:col-span-2"
              disabled={existingList?.isSeed}
            />
          </div>
        </Card>

        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="font-semibold text-base">Fields</div>
                <div className="text-sm text-gray-400">({fields.length}/15)</div>
              </div>
              <div className="text-sm text-gray-500">
                Define the data you want to store and validate for each contact in this list.
              </div>
            </div>
            <MyButton
              name="Add Field"
              iconType={AppIconType.ADD}
              onClick={openAddField}
              disabled={!canEditFields || fields.length >= 15}
            />
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(160px,1fr)_minmax(0,1.4fr)_140px] gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
              <div>Field</div>
              <div>Type</div>
              <div>Details</div>
              <div className="text-right">Actions</div>
            </div>
            {isLoading ? (
              <div className="px-4 py-8 text-center text-gray-500">Loading...</div>
            ) : (
              fields.map((field, index) => {
                const normalized = normalizeDraftField(field);
                const validation = fieldErrors[index];
                const optionPreview = normalized.options?.length
                  ? normalized.options.join(" • ")
                  : null;
                const ruleSummary = [
                  normalized.required ? "Required" : "Optional",
                  normalized.isUnique ? "Unique" : null,
                  normalized.primaryEmail ? "Primary Email" : null,
                  normalized.primaryPhone ? "Primary Phone" : null,
                ]
                  .filter(Boolean)
                  .join(" • ");
                return (
                  <div
                    key={`${field.key}-${index}`}
                    onClick={() => canEditFields && openEditField(index)}
                    className={`grid cursor-pointer grid-cols-[minmax(0,2fr)_minmax(160px,1fr)_minmax(0,1.4fr)_140px] gap-3 border-b border-gray-100 px-4 py-4 last:border-b-0 ${
                      canEditFields ? "hover:bg-gray-50" : "cursor-not-allowed opacity-70"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate font-medium text-gray-900">
                        {field.label || "Untitled field"}
                      </div>
                    </div>
                    <div className="text-sm text-gray-700">{field.type.replace(/_/g, " ")}</div>
                    <div className="min-w-0">
                      <div className="text-sm text-gray-700">{ruleSummary || "No extra rules"}</div>
                      {optionPreview ? (
                        <div className="mt-1 text-sm text-gray-500">{optionPreview}</div>
                      ) : null}
                      {validation ? (
                        <div className="mt-1 text-sm text-red-500">{validation}</div>
                      ) : null}
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <MyButton
                        name="Delete"
                        variant="outlined"
                        onClick={(event) => {
                          event.stopPropagation();
                          removeField(index);
                        }}
                        disabled={!canEditFields}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <MyButton
            name="Cancel"
            variant="outlined"
            onClick={() => navigate(PageLinks.hume.contactLists)}
          />
          <MyButton
            name={isEdit ? "Save Changes" : "Create List"}
            onClick={() => void saveList()}
            loading={isSaving}
            disabled={!canSave || existingList?.isSeed}
          />
        </div>
      </div>

      <FieldEditorModal
        open={fieldEditorOpen}
        title={fieldEditorIndex === null ? "Add Field" : "Edit Field"}
        field={fieldEditorIndex === null ? null : fields[fieldEditorIndex]}
        uniqueCount={
          fieldEditorIndex === null
            ? uniqueCount
            : Math.max(uniqueCount - (fields[fieldEditorIndex]?.isUnique ? 1 : 0), 0)
        }
        onCancel={() => {
          setFieldEditorOpen(false);
          setFieldEditorIndex(null);
        }}
        onSave={saveField}
      />
    </PageTemplate>
  );
}

export default ContactListCreatePage;
