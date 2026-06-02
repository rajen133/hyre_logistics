import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Card, Tag } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MyConfirm,
  MyMoreOption,
  MyTable,
  MyTab,
  PageTemplate,
} from "components";
import { ApiUrl, PageLinks } from "constant";
import {
  AppIconType,
  HumeContact,
  HumeContactList,
  HumeContactListField,
  HumeSegment,
} from "interfaces";
import Api from "services/Api";
import { useNavigate, useParams } from "react-router-dom";
import {
  formatFieldTypeLabel,
  humanize,
  unwrapApiData,
  unwrapPaginatedApiData,
} from "../utils/contactList";
import ContactRecordsTable from "../components/contact-lists/ContactRecordsTable";
import ContactFormModal from "../components/contact-lists/ContactFormModal";
import { useHumeAccess } from "../access";

const { getApi, postApi, deleteApi } = Api();

function ContactListDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    canManageContactLists,
    canManageContacts,
    canManageSegments,
    canReadContacts,
    canReadSegments,
  } = useHumeAccess();
  const [list, setList] = useState<HumeContactList | null>(null);
  const [contacts, setContacts] = useState<HumeContact[]>([]);
  const [segments, setSegments] = useState<HumeSegment[]>([]);
  const [contactsTotal, setContactsTotal] = useState(0);
  const [segmentsTotal, setSegmentsTotal] = useState(0);
  const [contactPage, setContactPage] = useState(1);
  const [segmentPage, setSegmentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"contacts" | "segments">("contacts");
  const [error, setError] = useState<string | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<HumeContact | null>(null);
  const pageSize = 10;

  const fetchList = useCallback(async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      const [listRes, contactsRes, segmentsRes] = await Promise.all([
        getApi(ApiUrl.hume.contactListDetails(id)),
        canReadContacts
          ? getApi(ApiUrl.hume.contacts, { contactListId: id, page: contactPage, pageSize })
          : Promise.resolve(null),
        canReadSegments
          ? getApi(ApiUrl.hume.segments, { contactListId: id, page: segmentPage, pageSize })
          : Promise.resolve(null),
      ]);
      setList(unwrapApiData<HumeContactList>(listRes));
      if (canReadContacts && contactsRes) {
        const contactsData = unwrapPaginatedApiData<HumeContact>(contactsRes);
        setContacts(contactsData.docs);
        setContactsTotal(contactsData.totalDocs);
      } else {
        setContacts([]);
        setContactsTotal(0);
      }
      if (canReadSegments && segmentsRes) {
        const segmentsData = unwrapPaginatedApiData<HumeSegment>(segmentsRes);
        setSegments(segmentsData.docs);
        setSegmentsTotal(segmentsData.totalDocs);
      } else {
        setSegments([]);
        setSegmentsTotal(0);
      }
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load contact list.");
    } finally {
      setIsLoading(false);
    }
  }, [canReadContacts, canReadSegments, contactPage, id, pageSize, segmentPage]);

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const dynamicFields = useMemo(() => list?.fields || [], [list]);

  const openCreateContact = () => {
    setEditingContact(null);
    setContactModalOpen(true);
  };

  const openEditContact = (contact: HumeContact) => {
    setEditingContact(contact);
    setContactModalOpen(true);
  };

  const saveContact = async (payload: Partial<HumeContact>) => {
    await postApi(ApiUrl.hume.contacts, payload);
    await fetchList();
  };

  const deleteContact = (contact: HumeContact) => {
    MyConfirm({
      title: "Delete contact",
      content: "This will delete the contact from this list.",
      okText: "Delete",
      onOk: async () => {
        await deleteApi(ApiUrl.hume.contactDelete(contact._id));
        await fetchList();
      },
    });
  };

  const toggleContactStatus = async (contact: HumeContact) => {
    await postApi(ApiUrl.hume.contacts, {
      ...contact,
      status: contact.status === "active" ? "suppressed" : "active",
    });
    await fetchList();
  };

  const toggleSegmentStatus = async (segment: HumeSegment) => {
    await postApi(ApiUrl.hume.segments, {
      ...segment,
      status: segment.status === "active" ? "inactive" : "active",
    });
    await fetchList();
  };

  const deleteSegment = (segment: HumeSegment) => {
    MyConfirm({
      title: "Delete segment",
      content: "This will delete the segment.",
      okText: "Delete",
      onOk: async () => {
        await deleteApi(ApiUrl.hume.segmentDelete(segment._id));
        await fetchList();
      },
    });
  };

  const segmentColumns = [
    { title: "Name", dataIndex: "name" },
    {
      title: "Status",
      dataIndex: "status",
      render: (value: string) => humanize(value || "active"),
    },
    {
      title: "Filter",
      render: (_: unknown, record: HumeSegment) =>
        record.query?.filter ? JSON.stringify(record.query.filter) : "—",
    },
    {
      title: "Actions",
      render: (_: unknown, record: HumeSegment) => (
        <MyMoreOption
          items={[
            {
              label: "View Detail",
              onClick: () =>
                navigate(PageLinks.hume.contactListSegmentDetail(id || "", record._id)),
            },
            ...(canManageSegments
              ? [
                  {
                    label: "Edit",
                    onClick: () =>
                      navigate(PageLinks.hume.contactListSegmentEdit(id || "", record._id)),
                  },
                  {
                    label: record.status === "active" ? "Mark Inactive" : "Mark Active",
                    onClick: () => void toggleSegmentStatus(record),
                  },
                  {
                    label: "Delete",
                    onClick: () => void deleteSegment(record),
                  },
                ]
              : []),
          ]}
        />
      ),
    },
  ];

  const fieldPreview = (field: HumeContactListField) => (
    <Tag key={field.key} className="rounded-full">
      {field.label} · {formatFieldTypeLabel(field.type)}
      {field.primaryEmail ? " · primary email" : ""}
      {field.primaryPhone ? " · primary phone" : ""}
    </Tag>
  );

  const contactActions = (contact: HumeContact) =>
    list?.isSeed ? (
      <Tag>Live</Tag>
    ) : !canManageContacts ? null : (
      <MyMoreOption
        items={[
          { label: "Edit", onClick: () => openEditContact(contact) },
          {
            label: contact.status === "active" ? "Mark Inactive" : "Mark Active",
            onClick: () => void toggleContactStatus(contact),
          },
          {
            label: "Delete",
            onClick: () => void deleteContact(contact),
          },
        ]}
      />
    );

  return (
    <PageTemplate
      title={list?.name || "Contact List"}
      backLink={PageLinks.hume.contactLists}
      titleRightChildren={
        !list?.isSeed && canManageContactLists ? (
          <MyButton
            name="Edit List"
            variant="outlined"
            onClick={() => navigate(PageLinks.hume.contactListEdit(id || ""))}
          />
        ) : undefined
      }
      titleExtra={
        <MyTab
          activeTab={activeTab}
          setActiveTab={(value) => setActiveTab(value as "contacts" | "segments")}
          tabs={[
            ...(canReadContacts ? [{ key: "contacts", label: "Contacts" }] : []),
            ...(canReadSegments ? [{ key: "segments", label: "Segments" }] : []),
          ]}
        />
      }
      transparentPage
    >
      <div className="flex flex-col gap-4 h-full min-h-0">
        {error && <Alert type="error" message={error} showIcon />}

        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="flex flex-wrap items-center gap-3">
            <Tag color={list?.isActive === false ? "default" : "blue"}>
              {list?.isActive === false ? "Inactive" : "Active"}
            </Tag>
            <div className="text-sm text-gray-500">{dynamicFields.length} fields</div>
          </div>
          {list?.description && (
            <div className="mt-3 text-sm text-gray-600">{list.description}</div>
          )}
        </Card>

        <Card
          className="rounded-xl border border-gray-200 shadow-none flex-1 min-h-0"
          bodyStyle={{ height: "100%" }}
        >
          {isLoading ? (
            <div className="p-4">Loading...</div>
          ) : activeTab === "contacts" && canReadContacts ? (
            <div className="flex flex-col gap-4">
              {!list?.isSeed && canManageContacts && (
                <div className="flex justify-end">
                  <MyButton
                    name="Add Contact"
                    iconType={AppIconType.ADD}
                    onClick={openCreateContact}
                  />
                </div>
              )}
              {contacts.length === 0 ? (
                <div className="py-6">
                  <EmptyMessageComponent
                    message={list?.isSeed ? "No live contacts found." : "No contacts found."}
                  />
                  {!list?.isSeed && canManageContacts && (
                    <div className="mt-4 flex justify-center">
                      <MyButton
                        name="Add Contact"
                        iconType={AppIconType.ADD}
                        onClick={openCreateContact}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <ContactRecordsTable
                  contacts={contacts}
                  fields={dynamicFields}
                  isSeedList={Boolean(list?.isSeed)}
                  rowActions={contactActions}
                  pagination={{
                    currentPage: contactPage,
                    totalDocs: contactsTotal,
                    pageSize,
                    onChange: (page) => setContactPage(page),
                  }}
                />
              )}
            </div>
          ) : canReadSegments ? (
            <div className="flex flex-col gap-4">
              {canManageSegments && (
                <div className="flex justify-end">
                  <MyButton
                    name="Create Segment"
                    variant="outlined"
                    onClick={() => navigate(PageLinks.hume.contactListSegmentCreate(id || ""))}
                  />
                </div>
              )}
              {segments.length === 0 ? (
                <div className="py-6">
                  <EmptyMessageComponent message="No segments found." />
                </div>
              ) : (
                <MyTable
                  showSerialNumber
                  columns={segmentColumns}
                  data={segments}
                  pagination={{
                    currentPage: segmentPage,
                    totalDocs: segmentsTotal,
                    pageSize,
                    onChange: (page) => setSegmentPage(page),
                  }}
                />
              )}
            </div>
          ) : (
            <EmptyMessageComponent message="You do not have permission to view this Hume data." />
          )}
        </Card>
      </div>

      {list && contactModalOpen && !list.isSeed && canManageContacts && (
        <ContactFormModal
          open={contactModalOpen}
          title={editingContact ? "Edit Contact" : "Create Contact"}
          list={list}
          contact={editingContact}
          onCancel={() => {
            setContactModalOpen(false);
            setEditingContact(null);
          }}
          onSave={saveContact}
        />
      )}
    </PageTemplate>
  );
}

export default ContactListDetailPage;
