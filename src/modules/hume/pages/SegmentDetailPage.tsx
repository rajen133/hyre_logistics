import React, { useCallback, useEffect, useState } from "react";
import { Alert, Card, Tag } from "antd";
import { EmptyMessageComponent, MyButton, MyConfirm, MyMoreOption, PageTemplate } from "components";
import { AppIconType } from "interfaces";
import { ApiUrl, PageLinks } from "constant";
import { HumeContact, HumeContactList, HumeSegment } from "interfaces";
import Api from "services/Api";
import { useNavigate, useParams } from "react-router-dom";
import { humanize, unwrapApiData, unwrapPaginatedApiData } from "../utils/contactList";
import ContactRecordsTable from "../components/contact-lists/ContactRecordsTable";
import { useHumeAccess } from "../access";

const { getApi, postApi, deleteApi } = Api();

function SegmentDetailPage() {
  const navigate = useNavigate();
  const { listId, segmentId } = useParams();
  const { canManageSegments, canReadContacts } = useHumeAccess();
  const [list, setList] = useState<HumeContactList | null>(null);
  const [segment, setSegment] = useState<HumeSegment | null>(null);
  const [contacts, setContacts] = useState<HumeContact[]>([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pageSize = 10;

  const fetchSegment = useCallback(async () => {
    if (!listId || !segmentId) return;
    try {
      setIsLoading(true);
      const [listRes, segmentRes, contactsRes] = await Promise.all([
        getApi(ApiUrl.hume.contactListDetails(listId)),
        getApi(ApiUrl.hume.segmentDetails(segmentId)),
        canReadContacts
          ? getApi(ApiUrl.hume.contacts, { segmentId, page, pageSize })
          : Promise.resolve(null),
      ]);
      setList(unwrapApiData<HumeContactList>(listRes));
      setSegment(unwrapApiData<HumeSegment>(segmentRes));
      if (canReadContacts && contactsRes) {
        const contactsData = unwrapPaginatedApiData<HumeContact>(contactsRes);
        setContacts(contactsData.docs);
        setTotalDocs(contactsData.totalDocs);
      } else {
        setContacts([]);
        setTotalDocs(0);
      }
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load segment.");
    } finally {
      setIsLoading(false);
    }
  }, [canReadContacts, listId, page, pageSize, segmentId]);

  useEffect(() => {
    void fetchSegment();
  }, [fetchSegment]);

  const toggleSegmentStatus = async () => {
    if (!segment) return;
    await postApi(ApiUrl.hume.segments, {
      ...segment,
      status: segment.status === "active" ? "inactive" : "active",
    });
    await fetchSegment();
  };

  const deleteSegment = () => {
    if (!segment) return;
    MyConfirm({
      title: "Delete segment",
      content: "This will delete the segment.",
      okText: "Delete",
      onOk: async () => {
        await deleteApi(ApiUrl.hume.segmentDelete(segment._id));
        navigate(listId ? PageLinks.hume.contactListDetail(listId) : PageLinks.hume.contactLists);
      },
    });
  };

  return (
    <PageTemplate
      title={segment?.name || "Segment"}
      backLink={listId ? PageLinks.hume.contactListDetail(listId) : PageLinks.hume.contactLists}
      titleRightChildren={
        segment && listId ? (
          <MyMoreOption
            items={
              canManageSegments
                ? [
                    {
                      label: "Edit",
                      onClick: () =>
                        navigate(PageLinks.hume.contactListSegmentEdit(listId, segment._id)),
                    },
                    {
                      label: segment.status === "active" ? "Mark Inactive" : "Mark Active",
                      onClick: () => void toggleSegmentStatus(),
                    },
                    { label: "Delete", onClick: () => void deleteSegment() },
                  ]
                : []
            }
          />
        ) : undefined
      }
      transparentPage
    >
      <div className="flex flex-col gap-4 h-full min-h-0">
        {error && <Alert type="error" message={error} showIcon />}
        <Card className="rounded-xl border border-gray-200 shadow-none">
          <div className="flex flex-wrap items-center gap-3">
            <Tag color="blue">{humanize(segment?.status || "active")}</Tag>
            <Tag>{list?.name || "Contact List"}</Tag>
          </div>
          {segment?.description && (
            <div className="mt-3 text-sm text-gray-600">{segment.description}</div>
          )}
          <pre className="mt-3 rounded-xl bg-gray-50 p-3 text-xs overflow-auto">
            {JSON.stringify(segment?.query?.filter || {}, null, 2)}
          </pre>
        </Card>
        <Card
          className="rounded-xl border border-gray-200 shadow-none flex-1 min-h-0"
          bodyStyle={{ height: "100%" }}
        >
          {isLoading ? (
            <div className="p-4">Loading...</div>
          ) : !canReadContacts ? (
            <div className="py-6">
              <EmptyMessageComponent message="You do not have permission to view contacts in this segment." />
            </div>
          ) : contacts.length === 0 ? (
            <div className="py-6">
              <EmptyMessageComponent message="No contacts match this segment." />
              {listId && canManageSegments && (
                <div className="mt-4 flex justify-center">
                  <MyButton
                    name="Create Another Segment"
                    variant="outlined"
                    iconType={AppIconType.ADD}
                    onClick={() => navigate(PageLinks.hume.contactListSegmentCreate(listId))}
                  />
                </div>
              )}
            </div>
          ) : (
            <ContactRecordsTable
              contacts={contacts}
              fields={list?.fields || []}
              pagination={{
                currentPage: page,
                totalDocs,
                pageSize,
                onChange: (nextPage) => setPage(nextPage),
              }}
            />
          )}
        </Card>
      </div>
    </PageTemplate>
  );
}

export default SegmentDetailPage;
