import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Card, Input, InputNumber, Select, Tag } from "antd";
import { MyButton, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import { AppIconType, HumeContact, HumeContactList, HumeSegment } from "interfaces";
import Api from "services/Api";
import { useNavigate, useParams } from "react-router-dom";
import {
  buildSegmentFilter,
  getAllowedSegmentOperators,
  getSegmentOperatorValueType,
  humanize,
  parseSegmentFilter,
  unwrapApiData,
  type SegmentRuleDraft,
} from "../utils/contactList";
import ContactRecordsTable from "../components/contact-lists/ContactRecordsTable";
import { useHumeAccess } from "../access";

const { TextArea } = Input;
const { getApi, postApi } = Api();
type SegmentPreviewResponse = {
  docs: HumeContact[];
  totalDocs: number | null;
  totalLabel: string;
  previewLimit: number;
  hasMore: boolean;
  countCapped: boolean;
};
const SEGMENT_NAME_MAX_LENGTH = 100;
const SEGMENT_DESCRIPTION_MAX_LENGTH = 500;

function SegmentCreatePage() {
  const navigate = useNavigate();
  const { listId, segmentId } = useParams();
  const { canReadContacts } = useHumeAccess();
  const [list, setList] = useState<HumeContactList | null>(null);
  const [segment, setSegment] = useState<HumeSegment | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [rules, setRules] = useState<SegmentRuleDraft[]>([
    { field: "", operator: "equals", value: "" },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [previewContacts, setPreviewContacts] = useState<HumeContact[]>([]);
  const [previewCountLabel, setPreviewCountLabel] = useState("0");
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const descriptionLength = description.trim().length;

  const fetchList = useCallback(async () => {
    if (!listId) return;
    try {
      const [listRes, segmentRes] = await Promise.all([
        getApi(ApiUrl.hume.contactListDetails(listId)),
        segmentId ? getApi(ApiUrl.hume.segmentDetails(segmentId)) : Promise.resolve(null),
      ]);
      const listData = unwrapApiData<HumeContactList>(listRes);
      setList(listData);
      if (segmentRes) {
        const segmentData = unwrapApiData<HumeSegment>(segmentRes);
        const parsedRules = parseSegmentFilter(listData?.fields || [], segmentData?.query?.filter);
        setSegment(segmentData);
        setName(segmentData?.name || "");
        setDescription(segmentData?.description || "");
        setRules(
          parsedRules.length > 0 ? parsedRules : [{ field: "", operator: "equals", value: "" }]
        );
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load contact list.");
    }
  }, [listId, segmentId]);

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const availableFields = useMemo(() => list?.fields || [], [list]);

  const updateRule = (index: number, next: Partial<SegmentRuleDraft>) => {
    setRules((prev) =>
      prev.map((rule, current) => {
        if (current !== index) return rule;
        const field = next.field ?? rule.field;
        const operator = next.operator ?? rule.operator;
        return { ...rule, ...next, field, operator };
      })
    );
  };

  const previewState = useMemo(() => {
    const activeRules = rules.filter((rule) => rule.field || String(rule.value || "").trim());
    if (activeRules.length === 0) {
      return {
        canPreview: false,
        filter: null as Record<string, unknown> | null,
        message: "Add at least one active rule to see the segment preview.",
      };
    }

    for (const rule of activeRules) {
      if (!rule.field) {
        return {
          canPreview: false,
          filter: null,
          message: "Select a field for every rule to see the segment preview.",
        };
      }

      const valueType = getSegmentOperatorValueType(rule.operator);
      if (valueType === "none") continue;

      const raw = rule.value.trim();
      if (!raw) {
        return {
          canPreview: false,
          filter: null,
          message: "Complete every rule value to see the segment preview.",
        };
      }

      if (valueType === "range") {
        const [start, end] = raw.split(",").map((item) => item.trim());
        if (!start || !end) {
          return {
            canPreview: false,
            filter: null,
            message: "Range rules need both values, separated by a comma.",
          };
        }
      }
    }

    const filter = buildSegmentFilter(availableFields, rules);
    if (Object.keys(filter).length === 0) {
      return {
        canPreview: false,
        filter: null,
        message: "Rules are not valid yet. Finish the rule syntax to see the preview.",
      };
    }

    return { canPreview: true, filter, message: null };
  }, [availableFields, rules]);

  useEffect(() => {
    if (!listId || !canReadContacts || !previewState.canPreview || !previewState.filter) {
      setPreviewContacts([]);
      setPreviewCountLabel("0");
      setPreviewError(null);
      setIsPreviewLoading(false);
      return;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(async () => {
      try {
        setIsPreviewLoading(true);
        setPreviewError(null);
        const res = await postApi(ApiUrl.hume.contactsPreview, {
          contactListId: listId,
          filter: previewState.filter,
        });
        if (cancelled) return;
        const previewData = unwrapApiData<SegmentPreviewResponse>(res);
        setPreviewContacts(previewData?.docs || []);
        setPreviewCountLabel(previewData?.totalLabel || "0");
      } catch (err: unknown) {
        if (cancelled) return;
        setPreviewContacts([]);
        setPreviewCountLabel("0");
        setPreviewError(err instanceof Error ? err.message : "Failed to load segment preview.");
      } finally {
        if (!cancelled) setIsPreviewLoading(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [canReadContacts, listId, previewState]);

  const onSave = async () => {
    try {
      if (!listId) return;
      if (!name.trim()) {
        setError("Segment name is required.");
        return;
      }
      if (!previewState.canPreview || !previewState.filter) {
        setError(previewState.message || "Rules must be syntactically correct before saving.");
        return;
      }
      setIsSaving(true);
      const res = await postApi(ApiUrl.hume.segments, {
        _id: segmentId,
        contactListId: listId,
        name: name.trim(),
        description: description.trim() || undefined,
        status: segment?.status || "active",
        query: { filter: previewState.filter },
      });
      const created = unwrapApiData<string | { _id?: string }>(res);
      const createdId = typeof created === "string" ? created : created?._id;
      navigate(
        createdId
          ? PageLinks.hume.contactListSegmentDetail(listId, createdId)
          : PageLinks.hume.contactListDetail(listId)
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create segment.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageTemplate
      title={segmentId ? "Edit Segment" : "Create Segment"}
      backLink={listId ? PageLinks.hume.contactListDetail(listId) : PageLinks.hume.contactLists}
      transparentPage
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        {error && <Alert type="error" message={error} showIcon />}
        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="flex flex-col gap-3">
            <div className="font-semibold text-base">{list?.name || "Contact List"}</div>
            <div className="text-sm text-gray-500">
              {list?.description || "Create a rule-based segment."}
            </div>
          </div>
        </Card>
        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="grid gap-3">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Segment name"
              size="large"
              maxLength={SEGMENT_NAME_MAX_LENGTH}
            />
            <div className="relative">
              <TextArea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Description"
                rows={3}
                autoSize={{ minRows: 2, maxRows: 2 }}
                maxLength={SEGMENT_DESCRIPTION_MAX_LENGTH}
                className="!pr-14 !pb-6"
              />
              <div className="pointer-events-none absolute bottom-1.5 right-2.5 text-[10px] leading-none text-ash-500">
                {descriptionLength}/{SEGMENT_DESCRIPTION_MAX_LENGTH}
              </div>
            </div>
          </div>
        </Card>
        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="font-semibold">Rules</div>
              <div className="text-sm text-gray-500">
                Operator options change by field type, and values follow that operator.
              </div>
            </div>
            <MyButton
              size="small"
              name={"Add Rule"}
              iconType={AppIconType.ADD}
              onClick={() =>
                setRules((prev) => [...prev, { field: "", operator: "equals", value: "" }])
              }
            />
          </div>
          <div className="flex flex-col">
            {rules.map((rule, index) => {
              const field = availableFields.find((item) => item.key === rule.field);
              const operators = field ? getAllowedSegmentOperators(field.type) : [];
              const valueType =
                rule.operator === "exists" || rule.operator === "not_exists"
                  ? "none"
                  : rule.operator === "between"
                    ? "range"
                    : rule.operator === "in" ||
                        rule.operator === "not_in" ||
                        rule.operator === "contains_any"
                      ? "list"
                      : rule.operator === "contains_all" || rule.operator === "not_contains_any"
                        ? "list"
                        : "text";
              return (
                <div
                  key={`${index}-${rule.field}`}
                  className="border-t border-gray-100 py-4 first:border-t-0 first:pt-0"
                >
                  <div className=" grid gap-3 lg:grid-cols-[2fr_1fr_2fr_auto]">
                    <Select
                      value={rule.field || undefined}
                      onChange={(value) => {
                        const nextField = availableFields.find((item) => item.key === value);
                        updateRule(index, {
                          field: value,
                          operator: nextField
                            ? getAllowedSegmentOperators(nextField.type)[0]
                            : "equals",
                          value: "",
                        });
                      }}
                      placeholder="Field"
                      options={availableFields.map((item) => ({
                        label: `${item.label} (${humanize(item.type)})`,
                        value: item.key,
                      }))}
                    />
                    <Select
                      value={rule.operator}
                      onChange={(value) => updateRule(index, { operator: value })}
                      options={(field ? operators : ["equals"]).map((operator) => ({
                        label: operator
                          .replace(/_/g, " ")
                          .replace(/\b\w/g, (char) => char.toUpperCase()),
                        value: operator,
                      }))}
                    />
                    {valueType === "none" ? (
                      <div className="rounded-xl bg-white px-3 py-2 text-sm text-gray-500 flex items-center">
                        No value required
                      </div>
                    ) : valueType === "range" ? (
                      <Input
                        value={rule.value}
                        onChange={(event) => updateRule(index, { value: event.target.value })}
                        placeholder={field?.type === "date" ? "Start date, End date" : "Min, Max"}
                      />
                    ) : valueType === "list" ? (
                      <Input.TextArea
                        value={rule.value}
                        onChange={(event) => updateRule(index, { value: event.target.value })}
                        placeholder="Comma separated values"
                        rows={1}
                      />
                    ) : field?.type === "number" ? (
                      <InputNumber
                        className="w-full"
                        value={rule.value ? Number(rule.value) : undefined}
                        onChange={(value) => updateRule(index, { value: String(value ?? "") })}
                        placeholder="Value"
                      />
                    ) : field?.type === "boolean" ? (
                      <Select
                        value={rule.value || undefined}
                        onChange={(value) => updateRule(index, { value })}
                        options={[
                          { label: "True", value: "true" },
                          { label: "False", value: "false" },
                        ]}
                      />
                    ) : (
                      <Input
                        value={rule.value}
                        onChange={(event) => updateRule(index, { value: event.target.value })}
                        placeholder="Value"
                      />
                    )}
                    <div className="flex items-center self-center">
                      <MyButton
                        size="small"
                        name={"Remove"}
                        variant={"outlined"}
                        disabled={rules.length === 1}
                        onClick={() =>
                          setRules((prev) => prev.filter((_, current) => current !== index))
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-semibold">Segment Preview</div>
              </div>
              {previewState.canPreview && !previewError && (
                <Tag color="blue">{previewCountLabel} matching contacts</Tag>
              )}
            </div>
            {!canReadContacts ? (
              <Alert
                type="info"
                showIcon
                message="You do not have permission to preview contacts for this segment."
              />
            ) : previewState.message ? (
              <Alert type="info" showIcon message={previewState.message} />
            ) : previewError ? (
              <Alert type="error" showIcon message={previewError} />
            ) : (
              <div className="flex flex-col gap-3">
                <div className="min-h-[240px]">
                  <ContactRecordsTable
                    contacts={previewContacts}
                    fields={list?.fields || []}
                    isLoading={isPreviewLoading}
                    isSeedList
                  />
                </div>
              </div>
            )}
          </div>
        </Card>
        <div className="flex justify-end pt-2">
          <MyButton name={"Save Segment"} onClick={() => void onSave()} loading={isSaving} />
        </div>
      </div>
    </PageTemplate>
  );
}

export default SegmentCreatePage;
