import { HumeContact, HumeContactFieldType, HumeContactListField, IPaginateData } from "interfaces";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+()\- \s]{6,20}$/;
const BOOLEAN_VALUES = new Set(["true", "false", "yes", "no", "1", "0"]);
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}(?:[tT ][\d:.+-zZ]+)?$/;

export const HUME_SEGMENT_OPERATORS = {
  text: [
    "equals",
    "not_equals",
    "contains",
    "starts_with",
    "ends_with",
    "in",
    "not_in",
    "exists",
    "not_exists",
  ],
  email: [
    "equals",
    "not_equals",
    "contains",
    "starts_with",
    "ends_with",
    "in",
    "not_in",
    "exists",
    "not_exists",
  ],
  phone: [
    "equals",
    "not_equals",
    "contains",
    "starts_with",
    "ends_with",
    "in",
    "not_in",
    "exists",
    "not_exists",
  ],
  number: [
    "equals",
    "not_equals",
    "gt",
    "gte",
    "lt",
    "lte",
    "between",
    "in",
    "not_in",
    "exists",
    "not_exists",
  ],
  boolean: ["equals", "not_equals", "exists", "not_exists"],
  date: ["equals", "not_equals", "before", "after", "between", "exists", "not_exists"],
  single_option: ["equals", "not_equals", "in", "not_in", "exists", "not_exists"],
  multi_option: ["contains_any", "contains_all", "not_contains_any", "exists", "not_exists"],
} as const;

export type HumeSegmentOperator =
  | "equals"
  | "not_equals"
  | "contains"
  | "starts_with"
  | "ends_with"
  | "in"
  | "not_in"
  | "exists"
  | "not_exists"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "between"
  | "before"
  | "after"
  | "contains_any"
  | "contains_all"
  | "not_contains_any";

export type HumeSegmentRuleValueType =
  | "text"
  | "boolean"
  | "number"
  | "date"
  | "list"
  | "range"
  | "none";

export function humanize(value: string): string {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function normalizeFieldKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_{2,}/g, "_");
}

export function formatFieldTypeLabel(type: HumeContactFieldType): string {
  return type
    .replace(/_/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function parseCsvText(text: string): string[][] {
  const rows: string[][] = [];
  let current: string[] = [];
  let cell = "";
  let inQuotes = false;

  const pushCell = () => {
    current.push(cell);
    cell = "";
  };

  const pushRow = () => {
    if (current.length > 0 || cell.length > 0) {
      pushCell();
      rows.push(current);
      current = [];
    }
  };

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (!inQuotes && char === ",") {
      pushCell();
      continue;
    }
    if (!inQuotes && (char === "\n" || char === "\r")) {
      if (char === "\r" && next === "\n") {
        index += 1;
      }
      pushRow();
      continue;
    }
    cell += char;
  }

  pushRow();
  if (rows.length === 0) return [];
  return rows
    .map((row) => row.map((item) => item.trim()))
    .filter((row) => row.some((item) => item !== ""));
}

function inferFieldType(samples: string[]): HumeContactFieldType {
  const values = samples.map((item) => item.trim()).filter(Boolean);
  if (values.length === 0) return "text";

  if (values.every((value) => EMAIL_REGEX.test(value))) return "email";
  if (values.every((value) => PHONE_REGEX.test(value))) return "phone";
  if (values.every((value) => BOOLEAN_VALUES.has(value.toLowerCase()))) return "boolean";
  if (values.every((value) => !Number.isNaN(Number(value)))) return "number";
  if (values.every((value) => DATE_REGEX.test(value) || !Number.isNaN(Date.parse(value)))) {
    return "date";
  }

  const uniqueValues = Array.from(new Set(values));
  if (uniqueValues.length > 0 && uniqueValues.length <= 8) return "single_option";
  return "text";
}

function ensureUniqueKey(key: string, usedKeys: Set<string>): string {
  let nextKey = key || "field";
  let counter = 1;
  while (usedKeys.has(nextKey)) {
    counter += 1;
    nextKey = `${key || "field"}_${counter}`;
  }
  usedKeys.add(nextKey);
  return nextKey;
}

export function inferContactListFieldsFromCsv(text: string): HumeContactListField[] {
  const rows = parseCsvText(text);
  if (rows.length === 0) return [];

  const [headers, ...records] = rows;
  const usedKeys = new Set<string>();
  let primaryEmailAssigned = false;
  let primaryPhoneAssigned = false;

  return headers.map((header, headerIndex) => {
    const headerSamples = records
      .map((row) => row[headerIndex] ?? "")
      .filter((value) => value !== "")
      .slice(0, 20);
    const inferredType = inferFieldType(headerSamples);
    const key = ensureUniqueKey(normalizeFieldKey(header), usedKeys);
    const options =
      inferredType === "single_option"
        ? Array.from(new Set(headerSamples.map((item) => item.trim()).filter(Boolean)))
        : undefined;

    const isEmail = inferredType === "email" && !primaryEmailAssigned;
    const isPhone = inferredType === "phone" && !primaryPhoneAssigned;
    primaryEmailAssigned ||= isEmail;
    primaryPhoneAssigned ||= isPhone;

    return {
      key,
      label: header?.trim() ? humanize(header) : humanize(key),
      type: inferredType,
      primaryEmail: isEmail,
      primaryPhone: isPhone,
      options,
    };
  });
}

export function getContactValue(contact: HumeContact, key: string): unknown {
  if (key in contact && contact[key as keyof HumeContact] !== undefined) {
    return contact[key as keyof HumeContact];
  }
  return contact.values?.[key];
}

export function getContactFieldValue(
  contact: HumeContact | null | undefined,
  field: HumeContactListField
): unknown {
  if (!contact) return undefined;
  const fieldValue = contact.values?.[field.key];
  if (fieldValue !== undefined) return fieldValue;
  if (field.primaryEmail && contact.email !== undefined) return contact.email;
  if (field.primaryPhone && contact.phone !== undefined) return contact.phone;
  if (field.key in contact && contact[field.key as keyof HumeContact] !== undefined) {
    return contact[field.key as keyof HumeContact];
  }
  return undefined;
}

export function formatContactValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (Array.isArray(value)) return value.join(", ");
  if (value instanceof Date) return value.toLocaleString();
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function getAllowedSegmentOperators(type: HumeContactFieldType): HumeSegmentOperator[] {
  return [
    ...HUME_SEGMENT_OPERATORS[type as keyof typeof HUME_SEGMENT_OPERATORS],
  ] as HumeSegmentOperator[];
}

export function getSegmentOperatorValueType(
  operator: HumeSegmentOperator
): HumeSegmentRuleValueType {
  switch (operator) {
    case "exists":
    case "not_exists":
      return "none";
    case "between":
      return "range";
    case "in":
    case "not_in":
    case "contains_any":
    case "contains_all":
    case "not_contains_any":
      return "list";
    case "gt":
    case "gte":
    case "lt":
    case "lte":
      return "number";
    case "before":
    case "after":
      return "date";
    case "equals":
    case "not_equals":
    case "contains":
    case "starts_with":
    case "ends_with":
    default:
      return "text";
  }
}

export function parseBooleanValue(value: string): boolean {
  return ["true", "yes", "1"].includes(value.trim().toLowerCase());
}

export function parseNumberList(value: string): number[] {
  return value
    .split(",")
    .map((item) => Number(item.trim()))
    .filter((item) => !Number.isNaN(item));
}

export function parseDateValue(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const date = new Date(trimmed);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function validateContactField(field: HumeContactListField): string | null {
  if (!field.label?.trim()) return "Label is required";
  if (!field.type) return "Field type is required";
  if (field.type === "single_option" || field.type === "multi_option") {
    if (!field.options?.length) return `${field.label || field.key} requires options`;
  }
  if (field.type === "text" || field.type === "email" || field.type === "phone") {
    if (field.maxLen !== undefined && field.minLen !== undefined && field.minLen > field.maxLen) {
      return `${field.label || field.key} min length cannot exceed max length`;
    }
  }
  if (field.type === "number") {
    if (field.max !== undefined && field.min !== undefined && field.min > field.max) {
      return `${field.label || field.key} min value cannot exceed max value`;
    }
  }
  return null;
}

export function validateContactListFieldSet(fields: HumeContactListField[]): string | null {
  if (fields.length > 15) return "Contact list cannot have more than 15 fields";
  if (!fields.some((field) => field.type === "email" || field.type === "phone")) {
    return "Contact list must contain at least one email or phone field";
  }
  const primaryEmailCount = fields.filter((field) => field.primaryEmail).length;
  const primaryPhoneCount = fields.filter((field) => field.primaryPhone).length;
  const uniqueCount = fields.filter((field) => field.isUnique).length;
  if (primaryEmailCount > 1) return "Only one primary email field is allowed";
  if (primaryPhoneCount > 1) return "Only one primary phone field is allowed";
  if (uniqueCount > 1) return "Only one unique field is allowed";
  const keySet = new Set<string>();
  for (const field of fields) {
    if (!field.key) return "Field key is required";
    if (keySet.has(field.key)) return `Duplicate field key: ${field.key}`;
    keySet.add(field.key);
    const validation = validateContactField(field);
    if (validation) return validation;
  }
  return null;
}

export type SegmentRuleDraft = {
  field: string;
  operator: HumeSegmentOperator;
  value: string;
};

type SegmentFilterObject = Record<string, unknown>;

export function buildSegmentFilter(fields: HumeContactListField[], rules: SegmentRuleDraft[]) {
  const fieldMap = new Map(fields.map((field) => [field.key, field]));
  const filters = rules
    .filter((rule) => rule.field)
    .map((rule) => {
      const field = fieldMap.get(rule.field);
      if (!field) return null;
      const valueType = getSegmentOperatorValueType(rule.operator);
      const raw = rule.value.trim();
      if (valueType === "none") {
        return { [rule.field]: { $exists: rule.operator === "exists" } };
      }
      if (!raw) return null;
      if (valueType === "range") {
        const [start, end] = raw.split(",").map((item) => item.trim());
        if (!start || !end) return null;
        return {
          [rule.field]: {
            $gte: coerceSegmentValue(field, start),
            $lte: coerceSegmentValue(field, end),
          },
        };
      }
      if (valueType === "list") {
        const values = raw
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .map((item) => coerceSegmentValue(field, item));
        if (rule.operator === "contains_all") return { [rule.field]: { $all: values } };
        if (rule.operator === "not_contains_any") return { [rule.field]: { $nin: values } };
        return { [rule.field]: { $in: values } };
      }
      const value = coerceSegmentValue(field, raw);
      switch (rule.operator) {
        case "equals":
          return { [rule.field]: value };
        case "not_equals":
          return { [rule.field]: { $ne: value } };
        case "contains":
          return { [rule.field]: { $regex: raw, $options: "i" } };
        case "starts_with":
          return { [rule.field]: { $regex: `^${escapeRegExp(raw)}`, $options: "i" } };
        case "ends_with":
          return { [rule.field]: { $regex: `${escapeRegExp(raw)}$`, $options: "i" } };
        case "gt":
          return { [rule.field]: { $gt: value } };
        case "gte":
          return { [rule.field]: { $gte: value } };
        case "lt":
          return { [rule.field]: { $lt: value } };
        case "lte":
          return { [rule.field]: { $lte: value } };
        case "before":
          return { [rule.field]: { $lt: value } };
        case "after":
          return { [rule.field]: { $gt: value } };
        case "contains_any":
          return { [rule.field]: { $in: [value] } };
        default:
          return { [rule.field]: value };
      }
    })
    .filter(Boolean);

  if (filters.length === 0) return {};
  if (filters.length === 1) return filters[0];
  return { $and: filters };
}

export function parseSegmentFilter(
  fields: HumeContactListField[],
  filter: unknown
): SegmentRuleDraft[] {
  if (!filter || typeof filter !== "object") return [];
  const fieldMap = new Map(fields.map((field) => [field.key, field]));
  const output: SegmentRuleDraft[] = [];

  const pushFromClause = (clause: SegmentFilterObject) => {
    Object.entries(clause).forEach(([fieldKey, value]) => {
      if (fieldKey === "$and" && Array.isArray(value)) {
        value.forEach((item) => {
          if (item && typeof item === "object") pushFromClause(item as SegmentFilterObject);
        });
        return;
      }
      const field = fieldMap.get(fieldKey);
      if (!field) return;
      output.push(clauseToRule(fieldKey, field, value));
    });
  };

  pushFromClause(filter as SegmentFilterObject);
  return output.filter((rule) => Boolean(rule.field));
}

function clauseToRule(
  fieldKey: string,
  field: HumeContactListField,
  value: unknown
): SegmentRuleDraft {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const clause = value as Record<string, unknown>;
    if (clause.$exists === true) return { field: fieldKey, operator: "exists", value: "" };
    if (clause.$exists === false) return { field: fieldKey, operator: "not_exists", value: "" };
    if (clause.$all)
      return { field: fieldKey, operator: "contains_all", value: stringifyList(clause.$all) };
    if (clause.$nin)
      return { field: fieldKey, operator: "not_in", value: stringifyList(clause.$nin) };
    if (clause.$in) return { field: fieldKey, operator: "in", value: stringifyList(clause.$in) };
    if (clause.$gte !== undefined && clause.$lte !== undefined) {
      return {
        field: fieldKey,
        operator: "between",
        value: `${stringifySegmentValue(field, clause.$gte)}, ${stringifySegmentValue(
          field,
          clause.$lte
        )}`,
      };
    }
    if (clause.$gt !== undefined)
      return { field: fieldKey, operator: "gt", value: stringifySegmentValue(field, clause.$gt) };
    if (clause.$gte !== undefined)
      return { field: fieldKey, operator: "gte", value: stringifySegmentValue(field, clause.$gte) };
    if (clause.$lt !== undefined)
      return { field: fieldKey, operator: "lt", value: stringifySegmentValue(field, clause.$lt) };
    if (clause.$lte !== undefined)
      return { field: fieldKey, operator: "lte", value: stringifySegmentValue(field, clause.$lte) };
    if (clause.$regex !== undefined) {
      const regex = String(clause.$regex);
      if (regex.startsWith("^") && regex.endsWith("$")) {
        return {
          field: fieldKey,
          operator: "equals",
          value: regex.slice(1, -1).replace(/\\([.*+?^${}()|[\]\\])/g, "$1"),
        };
      }
      if (regex.startsWith("^")) {
        return { field: fieldKey, operator: "starts_with", value: regex.slice(1) };
      }
      if (regex.endsWith("$")) {
        return { field: fieldKey, operator: "ends_with", value: regex.slice(0, -1) };
      }
      return { field: fieldKey, operator: "contains", value: regex };
    }
    if (clause.$ne !== undefined)
      return {
        field: fieldKey,
        operator: "not_equals",
        value: stringifySegmentValue(field, clause.$ne),
      };
  }

  return {
    field: fieldKey,
    operator: "equals",
    value: stringifySegmentValue(field, value),
  };
}

function stringifyList(value: unknown): string {
  if (!Array.isArray(value)) return String(value ?? "");
  return value.map((item) => String(item)).join(", ");
}

function stringifySegmentValue(field: HumeContactListField, value: unknown): string {
  if (value === null || value === undefined) return "";
  if (field.type === "date") {
    const date = new Date(String(value));
    if (!Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10);
  }
  if (Array.isArray(value)) return stringifyList(value);
  return String(value);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function coerceSegmentValue(field: HumeContactListField, value: string) {
  switch (field.type) {
    case "number":
      return Number(value);
    case "boolean":
      return parseBooleanValue(value);
    case "date":
      return parseDateValue(value);
    default:
      return value;
  }
}

export function unwrapApiData<T>(response: unknown): T | null {
  if (response && typeof response === "object" && "data" in response) {
    const payload = (response as { data?: unknown }).data;
    if (payload && typeof payload === "object" && "data" in payload) {
      const nestedPayload = payload as { data?: T };
      return nestedPayload.data ?? null;
    }
    return (payload ?? null) as T | null;
  }
  return (response ?? null) as T | null;
}

export function unwrapPaginatedApiData<T>(response: unknown): {
  docs: T[];
  totalDocs: number;
  raw?: IPaginateData<T>;
} {
  const data = unwrapApiData<IPaginateData<T>>(response);
  const docs = Array.isArray(data?.docs) ? data.docs : [];
  const totalDocs = Number(data?.totalDocs || 0);
  return { docs, totalDocs, raw: data || undefined };
}
