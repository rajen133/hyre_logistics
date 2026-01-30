import React, { useEffect, useMemo, useState } from "react";
import { Alert, Card, DatePicker, Input, Radio, Select, Skeleton, Steps, Tag } from "antd";
import { MyButton, PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import Api from "services/Api";
import { HumpCampaign, HumpTemplate } from "interfaces";
import { useNavigate } from "react-router-dom";

const { getApi, postApi } = Api();

type AudienceType = "segment" | "contactList" | "explicit";

const steps = ["Campaign Type", "Action & Channel", "Template", "Audience", "Schedule", "Review"];

function CampaignCreatePage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [templates, setTemplates] = useState<HumpTemplate[]>([]);
  const [segments, setSegments] = useState<any[]>([]);
  const [contactLists, setContactLists] = useState<any[]>([]);
  const [actionMappings, setActionMappings] = useState<any[]>([]);

  const [form, setForm] = useState({
    campaignType: "" as HumpCampaign["campaignType"] | "",
    action: "",
    channel: "" as HumpCampaign["channel"] | "",
    sendTo: "",
    templateId: "",
    audienceType: "" as AudienceType | "",
    segmentId: "",
    contactListId: "",
    recipients: "",
    scheduleType: "instant" as "instant" | "scheduled",
    scheduledOn: "",
    timezone: "",
  });

  const fetchDependencies = async () => {
    try {
      setIsLoading(true);
      const [templateRes, segmentRes, contactRes, actionRes] = await Promise.all([
        getApi(ApiUrl.hump.templates),
        getApi(ApiUrl.hump.segments),
        getApi(ApiUrl.hump.contactLists),
        getApi(ApiUrl.hump.actionMappings),
      ]);
      const templateData = Array.isArray(templateRes)
        ? templateRes
        : Array.isArray(templateRes?.data)
          ? templateRes?.data
          : templateRes?.data?.docs || templateRes?.docs || templateRes?.data || [];
      const segmentData = Array.isArray(segmentRes)
        ? segmentRes
        : Array.isArray(segmentRes?.data)
          ? segmentRes?.data
          : segmentRes?.data || [];
      const contactData = Array.isArray(contactRes)
        ? contactRes
        : Array.isArray(contactRes?.data)
          ? contactRes?.data
          : contactRes?.data || [];
      const actionData = Array.isArray(actionRes)
        ? actionRes
        : Array.isArray(actionRes?.data)
          ? actionRes?.data
          : actionRes?.data || [];
      setTemplates(Array.isArray(templateData) ? templateData : []);
      setSegments(Array.isArray(segmentData) ? segmentData : []);
      setContactLists(Array.isArray(contactData) ? contactData : []);
      setActionMappings(Array.isArray(actionData) ? actionData : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load campaign builder data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDependencies();
  }, []);

  const actionOptions = useMemo(() => {
    const actions = new Set<string>();
    actionMappings.forEach((item) => {
      if (typeof item === "string") actions.add(item);
      if (typeof item === "object" && item?.action) actions.add(String(item.action));
    });
    return Array.from(actions).sort();
  }, [actionMappings]);

  const sendToOptions = useMemo(() => {
    const targets = new Set<string>();
    actionMappings.forEach((item) => {
      if (typeof item === "object" && item?.sendTo) targets.add(String(item.sendTo));
    });
    return Array.from(targets).sort();
  }, [actionMappings]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const channelMatch = form.channel ? template.channel === form.channel : true;
      const actionMatch = (template as any)?.action
        ? String((template as any).action) === form.action
        : true;
      return channelMatch && actionMatch;
    });
  }, [templates, form.channel, form.action]);

  const conflictWarning = useMemo(() => {
    if (!form.action || !form.channel || !form.sendTo) return "";
    const actionable = actionMappings.some(
      (item) => typeof item === "object" && ("action" in item || "channel" in item)
    );
    if (!actionable) return "";
    const hasMatch = actionMappings.some((item) => {
      if (typeof item !== "object") return false;
      const action = item?.action ? String(item.action) : "";
      const channel = item?.channel ? String(item.channel) : "";
      const sendTo = item?.sendTo ? String(item.sendTo) : "";
      return (
        action.toLowerCase() === form.action.toLowerCase() &&
        channel.toLowerCase() === form.channel.toLowerCase() &&
        sendTo.toLowerCase() === form.sendTo.toLowerCase()
      );
    });
    return hasMatch ? "" : "Selected action, channel, and audience target do not align.";
  }, [actionMappings, form.action, form.channel, form.sendTo]);

  const timezones = useMemo(() => {
    const list =
      typeof Intl !== "undefined" && "supportedValuesOf" in Intl
        ? (Intl as any).supportedValuesOf("timeZone")
        : ["UTC"];
    return Array.isArray(list) && list.length > 0 ? list : ["UTC"];
  }, []);

  const audienceError = useMemo(() => {
    if (!form.audienceType) return "Select one audience source.";
    if (form.audienceType === "segment" && !form.segmentId) return "Select a segment.";
    if (form.audienceType === "contactList" && !form.contactListId) return "Select a contact list.";
    if (form.audienceType === "explicit" && !form.recipients)
      return "Enter at least one recipient.";
    return "";
  }, [form.audienceType, form.segmentId, form.contactListId, form.recipients]);

  const stepHasError = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return !form.campaignType;
      case 1:
        return !form.action || !form.channel || !form.sendTo;
      case 2:
        return !form.templateId;
      case 3:
        return Boolean(audienceError);
      case 4:
        return form.scheduleType === "scheduled" && (!form.scheduledOn || !form.timezone);
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (stepHasError(currentStep)) return;
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const submitHandler = async () => {
    if (stepHasError(5)) return;
    try {
      setIsSubmitting(true);
      const payload: Record<string, unknown> = {
        campaignType: form.campaignType,
        action: form.action,
        channel: form.channel,
        status: form.scheduleType === "scheduled" ? "scheduled" : "instant",
        scheduledOn: form.scheduleType === "scheduled" ? form.scheduledOn : undefined,
      };
      await postApi(ApiUrl.hump.campaigns, payload);
      navigate(PageLinks.hump.campaign);
    } catch (err: any) {
      setError(err?.message || "Failed to create campaign.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTemplate title={"Create Campaign"} backLink={PageLinks.hump.campaign} transparentPage>
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
        )}
        <Card className="rounded-2xl">
          <Steps current={currentStep} items={steps.map((title) => ({ title }))} />
        </Card>

        {isLoading ? (
          <Card className="rounded-2xl">
            <Skeleton active paragraph={{ rows: 6 }} />
          </Card>
        ) : (
          <Card className="rounded-2xl">
            {currentStep === 0 && (
              <div className="flex flex-col gap-4">
                <span className="text-sm text-gray-500">Select campaign type</span>
                <Radio.Group
                  value={form.campaignType}
                  onChange={(e) => setForm((prev) => ({ ...prev, campaignType: e.target.value }))}
                >
                  <div className="flex flex-col gap-2">
                    <Radio value="shipment">Shipment</Radio>
                    <Radio value="coupon">Coupon</Radio>
                    <Radio value="custom">Custom</Radio>
                  </div>
                </Radio.Group>
              </div>
            )}

            {currentStep === 1 && (
              <div className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
                  <Select
                    size="large"
                    placeholder="Select action"
                    value={form.action || undefined}
                    onChange={(value) => setForm((prev) => ({ ...prev, action: value }))}
                    options={actionOptions.map((action) => ({ label: action, value: action }))}
                  />
                  <Select
                    size="large"
                    placeholder="Channel"
                    value={form.channel || undefined}
                    onChange={(value) => setForm((prev) => ({ ...prev, channel: value }))}
                    options={[
                      { label: "Email", value: "email" },
                      { label: "SMS", value: "sms" },
                    ]}
                  />
                  {sendToOptions.length > 0 ? (
                    <Select
                      size="large"
                      placeholder="Send To"
                      value={form.sendTo || undefined}
                      onChange={(value) => setForm((prev) => ({ ...prev, sendTo: value }))}
                      options={sendToOptions.map((target) => ({ label: target, value: target }))}
                    />
                  ) : (
                    <Input
                      size="large"
                      placeholder="Send To"
                      value={form.sendTo}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, sendTo: event.target.value }))
                      }
                    />
                  )}
                </div>
                {conflictWarning && <Alert type="warning" message={conflictWarning} showIcon />}
              </div>
            )}

            {currentStep === 2 && (
              <div className="flex flex-col gap-4">
                <span className="text-sm text-gray-500">Select a template</span>
                {filteredTemplates.length === 0 ? (
                  <Alert
                    type="info"
                    message="No templates match this channel/action yet."
                    showIcon
                  />
                ) : (
                  <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
                    {filteredTemplates.map((template) => (
                      <div
                        key={template.id}
                        className={`border rounded-xl p-4 cursor-pointer transition-all ${
                          form.templateId === template.id
                            ? "border-gray-700 bg-gray-50"
                            : "border-gray-200 hover:border-gray-400"
                        }`}
                        onClick={() => setForm((prev) => ({ ...prev, templateId: template.id }))}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-800">{template.name}</div>
                            <div className="text-xs text-gray-500">{template.templateCode}</div>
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
                {form.templateId && (
                  <div className="bg-gray-50 rounded-xl p-3 text-sm text-gray-600">
                    Dynamic fields preview:{" "}
                    {templates
                      .find((template) => template.id === form.templateId)
                      ?.dynamicFields?.map((field) => field.name)
                      .join(", ") || "None"}
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="flex flex-col gap-4">
                <span className="text-sm text-gray-500">Choose exactly one audience source</span>
                <Radio.Group
                  value={form.audienceType}
                  onChange={(e) => setForm((prev) => ({ ...prev, audienceType: e.target.value }))}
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
                    placeholder="Select segment"
                    value={form.segmentId || undefined}
                    onChange={(value) => setForm((prev) => ({ ...prev, segmentId: value }))}
                    options={segments.map((segment) => ({
                      label: segment?.name || segment?.id || "Segment",
                      value: segment?.id || segment?.name,
                    }))}
                  />
                )}
                {form.audienceType === "contactList" && (
                  <Select
                    size="large"
                    placeholder="Select contact list"
                    value={form.contactListId || undefined}
                    onChange={(value) => setForm((prev) => ({ ...prev, contactListId: value }))}
                    options={contactLists.map((list) => ({
                      label: list?.name || list?.id || "List",
                      value: list?.id || list?.name,
                    }))}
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
            )}

            {currentStep === 4 && (
              <div className="flex flex-col gap-4">
                <Radio.Group
                  value={form.scheduleType}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, scheduleType: event.target.value }))
                  }
                >
                  <div className="flex flex-col gap-2">
                    <Radio value="instant">Send instantly</Radio>
                    <Radio value="scheduled">Schedule for later</Radio>
                  </div>
                </Radio.Group>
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
            )}

            {currentStep === 5 && (
              <div className="flex flex-col gap-4">
                <span className="text-sm text-gray-500">Review your campaign</span>
                <div className="grid sm:grid-cols-2 grid-cols-1 gap-3 text-sm">
                  <ReviewItem label="Type" value={form.campaignType || "—"} />
                  <ReviewItem label="Action" value={form.action || "—"} />
                  <ReviewItem label="Channel" value={form.channel || "—"} />
                  <ReviewItem label="Send To" value={form.sendTo || "—"} />
                  <ReviewItem label="Template" value={form.templateId || "—"} />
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
            )}
          </Card>
        )}

        <div className="flex items-center justify-between">
          <MyButton
            name={"Back"}
            variant={"outlined"}
            onClick={prevStep}
            disabled={currentStep === 0}
          />
          {currentStep < steps.length - 1 ? (
            <MyButton name={"Continue"} onClick={nextStep} disabled={stepHasError(currentStep)} />
          ) : (
            <MyButton
              name={isSubmitting ? "Submitting..." : "Submit Campaign"}
              onClick={submitHandler}
              disabled={isSubmitting || stepHasError(currentStep)}
            />
          )}
        </div>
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
