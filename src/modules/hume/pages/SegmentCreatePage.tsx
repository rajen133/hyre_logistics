import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Card, Input, InputNumber, Select } from "antd";
import { MyButton, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import {
  AppIconType,
  HumeContactFieldType,
  HumeContactList,
  HumeContactListField,
  HumeSegment,
} from "interfaces";
import Api from "services/Api";
import { useNavigate, useParams } from "react-router-dom";
import {
  buildSegmentFilter,
  getAllowedSegmentOperators,
  humanize,
  normalizeFieldKey,
  unwrapApiData,
  type SegmentRuleDraft,
} from "../utils/contactList";

const { TextArea } = Input;
const { getApi, postApi } = Api();

function SegmentCreatePage() {
  const navigate = useNavigate();
  const { listId, segmentId } = useParams();
  const [list, setList] = useState<HumeContactList | null>(null);
  const [segment, setSegment] = useState<HumeSegment | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [rules, setRules] = useState<SegmentRuleDraft[]>([
    { field: "", operator: "equals", value: "" },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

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
        setSegment(segmentData);
        setName(segmentData?.name || "");
        setDescription(segmentData?.description || "");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load contact list.");
    }
  }, [listId, segmentId]);

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const availableFields = useMemo(() => {
    const fromList = list?.fields || [];
    const fallbackFields: HumeContactListField[] = [
      "name",
      "email",
      "phone",
      "status",
      "source",
    ].map((key) => ({
      key: normalizeFieldKey(key),
      label: humanize(key),
      type: key === "status" || key === "source" ? "text" : ("text" as HumeContactFieldType),
    }));
    return [
      ...fromList,
      ...fallbackFields.filter((field) => !fromList.some((item) => item.key === field.key)),
    ];
  }, [list]);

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

  const onSave = async () => {
    try {
      if (!listId) return;
      if (!name.trim()) {
        setError("Segment name is required.");
        return;
      }
      setIsSaving(true);
      const filter = buildSegmentFilter(availableFields, rules);
      const res = await postApi(ApiUrl.hume.segments, {
        _id: segmentId,
        contactListId: listId,
        name: name.trim(),
        description: description.trim() || undefined,
        status: segment?.status || "active",
        query: { filter },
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
      <div className="flex flex-col gap-4">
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
            />
            <TextArea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Description"
              rows={3}
            />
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
                  <div className="grid gap-3 lg:grid-cols-[2fr_1fr_2fr_auto]">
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
                    <MyButton
                      name={"Remove"}
                      variant={"outlined"}
                      onClick={() =>
                        setRules((prev) => prev.filter((_, current) => current !== index))
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <div className="flex justify-end">
          <MyButton name={"Save Segment"} onClick={() => void onSave()} loading={isSaving} />
        </div>
      </div>
    </PageTemplate>
  );
}

export default SegmentCreatePage;
