import React, { useMemo } from "react";
import { MyTable } from "components";
import { HumeContact, HumeContactListField } from "interfaces";
import {
  CONTACT_LIST_SYSTEM_FIELDS,
  formatContactValue,
  getContactValue,
  humanize,
} from "../../utils/contactList";

interface Props {
  contacts: HumeContact[];
  fields?: HumeContactListField[];
  isLoading?: boolean;
  isSeedList?: boolean;
  rowActions?: (contact: HumeContact) => React.ReactNode;
  pagination?: {
    currentPage: number;
    totalDocs: number;
    pageSize?: number;
    onChange: (page: number, pageSize: number) => void;
  };
}

function ContactRecordsTable({
  contacts,
  fields = [],
  isLoading,
  isSeedList,
  pagination,
  rowActions,
}: Props) {
  const columns = useMemo(() => {
    const baseColumns = CONTACT_LIST_SYSTEM_FIELDS.map((key) => ({
      title: humanize(key),
      dataIndex: key,
      render: (_value: unknown, record: HumeContact) =>
        formatContactValue(getContactValue(record, key)),
    }));

    const templateColumns = fields
      .filter((field) => !CONTACT_LIST_SYSTEM_FIELDS.includes(field.key))
      .slice(0, 4)
      .map((field) => ({
        title: field.label,
        dataIndex: field.key,
        render: (_value: unknown, record: HumeContact) =>
          formatContactValue(getContactValue(record, field.key)),
      }));

    return [
      ...baseColumns,
      ...templateColumns,
      ...(isSeedList
        ? []
        : [
            {
              title: "More",
              render: (_value: unknown, record: HumeContact) =>
                rowActions ? rowActions(record) : "—",
            },
          ]),
    ];
  }, [fields, isSeedList, rowActions]);

  return (
    <MyTable
      isLoading={isLoading}
      showSerialNumber
      columns={columns}
      data={contacts}
      pagination={pagination}
    />
  );
}

export default ContactRecordsTable;
