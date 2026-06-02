import React, { useEffect, useMemo, useRef, useState } from "react";
import { Alert, Card, DatePicker, Input, Radio, Select, Skeleton, Tag } from "antd";
import { MyButton, MySegmented, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { HumeCampaign, HumeTemplate, SenderAddress } from "interfaces";
import { useNavigate } from "react-router-dom";
import {
  HUME_CAMPAIGN_TYPE_OPTIONS,
  HUME_CHANNEL_OPTIONS,
  HUME_SCHEDULE_OPTIONS,
  HUME_SEND_TO_OPTIONS,
} from "../constants/humeOptions";
import { unwrapPaginatedApiData } from "../utils/contactList";
import { useHumeAccess } from "../access";

const { getApi, postApi } = Api();

type AudienceType = "segment" | "contactList" | "explicit";

type SectionKey = "typeChannel" | "content" | "template" | "audience" | "schedule" | "review";

type HumeActionMapping = {
  action?: string;
  channel?: HumeCampaign["channel"];
  templateCode?: string;
};

type AudienceRecord = {
  _id?: string;
  name?: string;
};

function unwrapList<T>(response: unknown): T[] {
  const payload =
    response && typeof response === "object" && "data" in response
      ? (response as { data?: unknown }).data
      : response;
  const nestedPayload =
    payload && typeof payload === "object" && "data" in payload
      ? (payload as { data?: unknown }).data
      : payload;

  if (Array.isArray(nestedPayload)) return nestedPayload as T[];
  if (
    nestedPayload &&
    typeof nestedPayload === "object" &&
    "docs" in nestedPayload &&
    Array.isArray((nestedPayload as { docs?: unknown }).docs)
  ) {
    return (nestedPayload as { docs: T[] }).docs;
  }
  return [];
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}

function isActionMapping(item: string | HumeActionMapping): item is HumeActionMapping {
  return typeof item === "object" && item !== null;
}

const sections: { key: SectionKey; title: string; description: string }[] = [
  {
    key: "typeChannel",
    title: "Type & Channel",
    description: "Choose campaign type, action, and channel.",
  },
  {
    key: "content",
    title: "Content Details",
    description: "Set title, subject, sender, and name your campaign.",
  },
  {
    key: "template",
    title: "Template",
    description: "Pick a template for the selected channel.",
  },
  {
    key: "audience",
    title: "Audience",
    description: "Choose exactly one audience source.",
  },
  {
    key: "schedule",
    title: "Schedule",
    description: "Send instantly or schedule a delivery time.",
  },
  {
    key: "review",
    title: "Review",
    description: "Check summary and submit.",
  },
];

function CampaignCreatePage() {
  const navigate = useNavigate();
  const {
    canReadActionMappings,
    canReadContactLists,
    canReadSegments,
    canReadSenderAddresses,
    canReadTemplates,
  } = useHumeAccess();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState("desktop");
  const sectionRefs = useRef<Record<SectionKey, HTMLDivElement | null>>({
    typeChannel: null,
    content: null,
    template: null,
    audience: null,
    schedule: null,
    review: null,
  });

  const [templates, setTemplates] = useState<HumeTemplate[]>([]);
  const [segments, setSegments] = useState<AudienceRecord[]>([]);
  const [contactLists, setContactLists] = useState<AudienceRecord[]>([]);
  const [actionMappings, setActionMappings] = useState<Array<string | HumeActionMapping>>([]);
  const [senderAddresses, setSenderAddresses] = useState<SenderAddress[]>([]);

  const [form, setForm] = useState({
    campaignType: "" as HumeCampaign["campaignType"] | "",
    action: "",
    channel: "" as HumeCampaign["channel"] | "",
    sendTo: "" as HumeCampaign["sendTo"] | "",
    campaignTitle: "",
    subject: "",
    senderFrom: "",
    templateCode: "",
    audienceType: "" as AudienceType | "",
    segmentId: "",
    contactListId: "",
    recipients: "",
    scheduleType: "instant" as HumeCampaign["scheduleType"],
    scheduledOn: "",
    timezone: "",
  });

  const fetchDependencies = async () => {
    try {
      setIsLoading(true);
      const [templateRes, segmentRes, contactRes, actionRes, senderRes] = await Promise.all([
        canReadTemplates ? getApi(ApiUrl.hume.templates) : Promise.resolve([]),
        canReadSegments ? getApi(ApiUrl.hume.segments) : Promise.resolve([]),
        canReadContactLists ? getApi(ApiUrl.hume.contactLists) : Promise.resolve([]),
        canReadActionMappings ? getApi(ApiUrl.hume.actionMappings) : Promise.resolve([]),
        canReadSenderAddresses
          ? getApi(ApiUrl.hume.senderAddresses, { activeOnly: true })
          : Promise.resolve({}),
      ]);
      const templateData = unwrapList<HumeTemplate>(templateRes);
      const segmentData = unwrapList<AudienceRecord>(segmentRes);
      const contactData = unwrapList<AudienceRecord>(contactRes);
      const actionData = unwrapList<string | HumeActionMapping>(actionRes);
      const senderAddressData = canReadSenderAddresses
        ? unwrapPaginatedApiData<SenderAddress>(senderRes)
        : { docs: [] as SenderAddress[] };
      setTemplates(templateData);
      setSegments(segmentData);
      setContactLists(contactData);
      setSenderAddresses(senderAddressData.docs);
      setActionMappings(actionData);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to load campaign builder data."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchDependencies();
  }, [
    canReadActionMappings,
    canReadContactLists,
    canReadSegments,
    canReadSenderAddresses,
    canReadTemplates,
  ]);

  const actionOptions = useMemo(() => {
    const actions = new Set<string>();
    actionMappings.forEach((item) => {
      if (typeof item === "string") actions.add(item);
      if (isActionMapping(item) && item.action) actions.add(String(item.action));
    });
    return Array.from(actions).sort();
  }, [actionMappings]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const channelMatch = form.channel ? template.channel === form.channel : true;
      return channelMatch;
    });
  }, [templates, form.channel]);

  const selectedTemplate = useMemo(() => {
    return templates.find((template) => template.templateCode === form.templateCode);
  }, [templates, form.templateCode]);

  const activeSenderOptions = useMemo(() => {
    return senderAddresses
      .filter((sender) => (form.channel ? sender.channel === form.channel : true))
      .map((sender) => ({
        label: sender.name ? `${sender.name} (${sender.address})` : sender.address,
        value: sender.address,
      }));
  }, [form.channel, senderAddresses]);

  const timezones = useMemo(() => {
    const intlWithSupportedValues = Intl as typeof Intl & {
      supportedValuesOf?: (key: "timeZone") => string[];
    };
    const list =
      typeof Intl !== "undefined" && intlWithSupportedValues.supportedValuesOf
        ? intlWithSupportedValues.supportedValuesOf("timeZone")
        : ["UTC"];
    return Array.isArray(list) && list.length > 0 ? list : ["UTC"];
  }, []);

  const conflictWarning = useMemo(() => {
    if (!form.action || !form.channel) return "";
    const actionable = actionMappings.some(
      (item) => isActionMapping(item) && ("action" in item || "channel" in item)
    );
    if (!actionable) return "";
    const hasMatch = actionMappings.some((item) => {
      if (!isActionMapping(item)) return false;
      const action = item?.action ? String(item.action) : "";
      const channel = item?.channel ? String(item.channel) : "";
      return (
        action.toLowerCase() === form.action.toLowerCase() &&
        channel.toLowerCase() === form.channel.toLowerCase()
      );
    });
    return hasMatch ? "" : "Selected action and channel do not align.";
  }, [actionMappings, form.action, form.channel]);

  const audienceError = useMemo(() => {
    if (!form.audienceType) return "Select one audience source.";
    if (form.audienceType === "segment" && !form.segmentId) return "Select a segment.";
    if (form.audienceType === "contactList" && !form.contactListId) return "Select a contact list.";
    if (form.audienceType === "explicit" && !form.recipients)
      return "Enter at least one recipient.";
    return "";
  }, [form.audienceType, form.segmentId, form.contactListId, form.recipients]);

  const submitHandler = async () => {
    if (!form.campaignType || !form.action || !form.channel || !form.sendTo || !form.templateCode) {
      setError("Complete type, action, channel, send-to, and template before submitting.");
      return;
    }
    try {
      setIsSubmitting(true);
      const explicitTo =
        form.audienceType === "explicit"
          ? form.recipients
              .split(",")
              .map((value) => value.trim())
              .filter(Boolean)
              .map((value) => (value.includes("@") ? { email: value } : { phone: value }))
          : undefined;
      const payload: Record<string, unknown> = {
        campaignType: form.campaignType,
        action: form.action,
        channel: form.channel,
        templateCode: form.templateCode,
        sendTo: form.sendTo,
        senderAddress: form.senderFrom || undefined,
        scheduleType: form.scheduleType,
        scheduledOn: form.scheduleType === "scheduled" ? form.scheduledOn : undefined,
        timezone: form.timezone || undefined,
        segmentId: form.audienceType === "segment" ? form.segmentId : undefined,
        contactListId: form.audienceType === "contactList" ? form.contactListId : undefined,
        explicitTo,
      };
      await postApi(ApiUrl.hume.campaigns, payload);
      navigate(PageLinks.hume.campaign);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to create campaign."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (key: SectionKey) => {
    const target = sectionRefs.current[key];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectedTemplateJson = selectedTemplate?.templateJson as
    | Record<string, unknown>
    | undefined;
  const selectedTemplateHtml =
    typeof selectedTemplateJson?.html === "string" ? selectedTemplateJson.html : "";

  return (
    <PageTemplate title={"Create Campaign"} backLink={PageLinks.hume.campaign} transparentPage>
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}

        {isLoading ? (
          <Card className="rounded-2xl">
            <Skeleton active paragraph={{ rows: 8 }} />
          </Card>
        ) : (
          <div className="grid lg:grid-cols-[280px_minmax(0,1fr)_360px] grid-cols-1 gap-4">
            <Card className="rounded-2xl h-max sticky top-6">
              <div className="flex flex-col gap-3">
                <div className="text-xs uppercase text-gray-400">Steps</div>
                {sections.map((section) => (
                  <button
                    key={section.key}
                    onClick={() => scrollToSection(section.key)}
                    className="text-left px-3 py-2 rounded-xl hover:bg-ash-100 transition-all"
                  >
                    <div className="text-sm font-semibold text-gray-700">{section.title}</div>
                    <div className="text-xs text-gray-400">{section.description}</div>
                  </button>
                ))}
              </div>
            </Card>

            <div className="flex flex-col gap-4">
              <Card
                className="rounded-2xl"
                ref={(node) => (sectionRefs.current.typeChannel = node)}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-base font-semibold text-gray-800">Type & Channel</div>
                      <div className="text-xs text-gray-400">
                        Select campaign type, action, and channel
                      </div>
                    </div>
                    {form.campaignType && <Tag color="blue">{form.campaignType}</Tag>}
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 grid-cols-1 gap-3">
                    <Select
                      size="large"
                      placeholder="Campaign type"
                      value={form.campaignType || undefined}
                      onChange={(value) => setForm((prev) => ({ ...prev, campaignType: value }))}
                      options={HUME_CAMPAIGN_TYPE_OPTIONS}
                    />
                    <Select
                      size="large"
                      placeholder={
                        canReadActionMappings ? "Action" : "No permission to read action mappings"
                      }
                      value={form.action || undefined}
                      onChange={(value) => {
                        const mapping = actionMappings.find(
                          (item): item is HumeActionMapping =>
                            isActionMapping(item) && item.action === value
                        );
                        setForm((prev) => ({
                          ...prev,
                          action: value,
                          channel: mapping?.channel || prev.channel,
                          templateCode: mapping?.templateCode || prev.templateCode,
                          senderFrom:
                            mapping?.channel && mapping.channel !== prev.channel
                              ? ""
                              : prev.senderFrom,
                        }));
                      }}
                      options={actionOptions.map((action) => ({ label: action, value: action }))}
                      disabled={!canReadActionMappings}
                    />
                    <Select
                      size="large"
                      placeholder="Channel"
                      value={form.channel || undefined}
                      onChange={(value) =>
                        setForm((prev) => ({ ...prev, channel: value, senderFrom: "" }))
                      }
                      options={HUME_CHANNEL_OPTIONS}
                    />
                    <Select
                      size="large"
                      placeholder="Send to"
                      value={form.sendTo || undefined}
                      onChange={(value) => setForm((prev) => ({ ...prev, sendTo: value }))}
                      options={HUME_SEND_TO_OPTIONS}
                    />
                  </div>
                  {conflictWarning && <Alert type="warning" message={conflictWarning} showIcon />}
                </div>
              </Card>

              <Card className="rounded-2xl" ref={(node) => (sectionRefs.current.content = node)}>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Content Details</div>
                    <div className="text-xs text-gray-400">
                      Name the campaign and define sender details
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
                    <Input
                      size="large"
                      placeholder="Campaign title"
                      value={form.campaignTitle}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, campaignTitle: event.target.value }))
                      }
                    />
                    <Input
                      size="large"
                      placeholder="Email subject"
                      value={form.subject}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, subject: event.target.value }))
                      }
                      disabled={form.channel === "sms"}
                    />
                    <Select
                      size="large"
                      placeholder={
                        canReadSenderAddresses
                          ? "Sender from"
                          : "No permission to read sender addresses"
                      }
                      value={form.senderFrom || undefined}
                      onChange={(value) => setForm((prev) => ({ ...prev, senderFrom: value }))}
                      options={activeSenderOptions}
                      disabled={!form.channel || !canReadSenderAddresses}
                      notFoundContent="No active sender addresses for this channel"
                      showSearch
                    />
                  </div>
                  {form.channel && activeSenderOptions.length === 0 && (
                    <Alert
                      type="warning"
                      message="No active sender addresses are available for this channel."
                      showIcon
                    />
                  )}
                </div>
              </Card>

              <Card className="rounded-2xl" ref={(node) => (sectionRefs.current.template = node)}>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Template</div>
                    <div className="text-xs text-gray-400">
                      Choose template based on action and channel
                    </div>
                  </div>
                  {!canReadTemplates ? (
                    <Alert
                      type="warning"
                      message="You do not have permission to read templates."
                      showIcon
                    />
                  ) : filteredTemplates.length === 0 ? (
                    <Alert
                      type="info"
                      message="No templates match this channel/action yet."
                      showIcon
                    />
                  ) : (
                    <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
                      {filteredTemplates.map((template) => (
                        <div
                          key={template.templateCode}
                          className={`border rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md ${
                            form.templateCode === template.templateCode
                              ? "border-gray-700 bg-gray-50"
                              : "border-gray-200 hover:border-gray-400"
                          }`}
                          onClick={() =>
                            setForm((prev) => ({ ...prev, templateCode: template.templateCode }))
                          }
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-800">
                                {template.templateCode}
                              </div>
                              <div className="text-xs text-gray-500">{template.channel}</div>
                            </div>
                            <Tag>{template.channel.toUpperCase()}</Tag>
                          </div>
                          <div className="mt-3 text-xs text-gray-500">
                            Dynamic fields: {template.dynamicFields?.length || 0}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>

              <Card className="rounded-2xl" ref={(node) => (sectionRefs.current.audience = node)}>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Target Audience</div>
                    <div className="text-xs text-gray-400">
                      Select exactly one delivery audience
                    </div>
                  </div>
                  <Radio.Group
                    value={form.audienceType}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        audienceType: e.target.value as AudienceType,
                      }))
                    }
                  >
                    <div className="flex flex-col gap-2">
                      <Radio value="segment">Segment</Radio>
                      <Radio value="contactList">Contact List</Radio>
                      <Radio value="explicit">Explicit Recipients</Radio>
                    </div>
                  </Radio.Group>
                  {form.audienceType === "segment" && (
                    <Select
                      size="large"
                      placeholder={
                        canReadSegments ? "Select segment" : "No permission to read segments"
                      }
                      value={form.segmentId || undefined}
                      onChange={(value) => setForm((prev) => ({ ...prev, segmentId: value }))}
                      options={segments.map((segment) => ({
                        label: segment?.name || segment?._id || "Segment",
                        value: segment?._id || segment?.name,
                      }))}
                      disabled={!canReadSegments}
                    />
                  )}
                  {form.audienceType === "contactList" && (
                    <Select
                      size="large"
                      placeholder={
                        canReadContactLists
                          ? "Select contact list"
                          : "No permission to read contact lists"
                      }
                      value={form.contactListId || undefined}
                      onChange={(value) => setForm((prev) => ({ ...prev, contactListId: value }))}
                      options={contactLists.map((list) => ({
                        label: list?.name || list?._id || "List",
                        value: list?._id || list?.name,
                      }))}
                      disabled={!canReadContactLists}
                    />
                  )}
                  {form.audienceType === "explicit" && (
                    <Input.TextArea
                      rows={4}
                      placeholder="Enter recipients separated by commas"
                      value={form.recipients}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, recipients: event.target.value }))
                      }
                    />
                  )}
                  {audienceError && <Alert type="warning" message={audienceError} showIcon />}
                </div>
              </Card>

              <Card className="rounded-2xl" ref={(node) => (sectionRefs.current.schedule = node)}>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Schedule</div>
                    <div className="text-xs text-gray-400">Choose send time for this campaign</div>
                  </div>
                  <Select
                    size="large"
                    value={form.scheduleType}
                    onChange={(value) => setForm((prev) => ({ ...prev, scheduleType: value }))}
                    options={HUME_SCHEDULE_OPTIONS}
                  />
                  {form.scheduleType === "scheduled" && (
                    <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
                      <DatePicker
                        showTime
                        size="large"
                        className="w-full"
                        onChange={(value) =>
                          setForm((prev) => ({
                            ...prev,
                            scheduledOn: value ? value.toISOString() : "",
                          }))
                        }
                      />
                      <Select
                        size="large"
                        placeholder="Timezone"
                        value={form.timezone || undefined}
                        onChange={(value) => setForm((prev) => ({ ...prev, timezone: value }))}
                        options={timezones.map((tz: string) => ({ label: tz, value: tz }))}
                        showSearch
                      />
                    </div>
                  )}
                </div>
              </Card>

              <Card className="rounded-2xl" ref={(node) => (sectionRefs.current.review = node)}>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-base font-semibold text-gray-800">Review</div>
                    <div className="text-xs text-gray-400">Confirm summary before submitting</div>
                  </div>
                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-3 text-sm">
                    <ReviewItem label="Title" value={form.campaignTitle || "—"} />
                    <ReviewItem label="Subject" value={form.subject || "—"} />
                    <ReviewItem label="Type" value={form.campaignType || "—"} />
                    <ReviewItem label="Channel" value={form.channel || "—"} />
                    <ReviewItem label="Action" value={form.action || "—"} />
                    <ReviewItem label="Send To" value={form.sendTo || "—"} />
                    <ReviewItem label="Sender" value={form.senderFrom || "—"} />
                    <ReviewItem label="Template" value={selectedTemplate?.templateCode || "—"} />
                    <ReviewItem
                      label="Audience"
                      value={
                        form.audienceType === "segment"
                          ? form.segmentId || "—"
                          : form.audienceType === "contactList"
                            ? form.contactListId || "—"
                            : form.recipients || "—"
                      }
                    />
                    <ReviewItem
                      label="Schedule"
                      value={
                        form.scheduleType === "scheduled"
                          ? `${form.scheduledOn || "—"} (${form.timezone || "—"})`
                          : "Instant"
                      }
                    />
                  </div>
                </div>
              </Card>
            </div>

            <Card className="rounded-2xl h-max sticky top-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">Preview</span>
                  <MySegmented
                    activeTab={previewMode}
                    setActiveTab={(value: string) => setPreviewMode(value)}
                    tabs={[
                      { label: "Desktop", key: "desktop" },
                      { label: "Mobile", key: "mobile" },
                    ]}
                  />
                </div>
                <div
                  className={`rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all ${
                    previewMode === "mobile" ? "max-w-[260px]" : "max-w-full"
                  }`}
                >
                  <div className="bg-ash-50 px-4 py-3 border-b border-gray-200">
                    <div className="text-xs text-gray-500">{form.senderFrom || "Hyre"}</div>
                    <div className="text-sm font-semibold text-gray-800">
                      {form.subject || "Campaign Subject"}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col gap-3 text-sm text-gray-600">
                    <div className="text-xs uppercase text-gray-400">{form.action || "Action"}</div>
                    <div className="font-semibold text-gray-800">
                      {form.campaignTitle || "Campaign title"}
                    </div>
                    <div>
                      This is a preview for a {form.campaignType || "custom"} campaign with{" "}
                      {form.channel ? form.channel.toUpperCase() : "EMAIL"} channel.
                    </div>
                    {selectedTemplateHtml ? (
                      <div
                        className="rounded-xl border border-ash-100 bg-white p-3 text-xs text-gray-600"
                        dangerouslySetInnerHTML={{ __html: selectedTemplateHtml }}
                      />
                    ) : (
                      <div className="bg-ash-50 rounded-xl p-3 text-xs text-gray-500">
                        Template: {selectedTemplate?.templateCode || "Select a template"}
                        <br />
                        Fields:{" "}
                        {selectedTemplate?.dynamicFields?.map((f) => f.key).join(", ") || "—"}
                      </div>
                    )}
                  </div>
                </div>
                <MyButton
                  name={isSubmitting ? "Submitting..." : "Submit Campaign"}
                  onClick={() => void submitHandler()}
                  disabled={isSubmitting}
                />
              </div>
            </Card>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="font-medium text-gray-800">{value}</div>
    </div>
  );
}

export default CampaignCreatePage;
