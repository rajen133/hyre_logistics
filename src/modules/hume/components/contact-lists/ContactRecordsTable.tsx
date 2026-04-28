import React, { useMemo } from "react";
import { MyTable } from "components";
import { HumeContact, HumeContactListField } from "interfaces";
import { formatContactValue, getContactFieldValue } from "../../utils/contactList";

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
    const fieldColumns = fields.map((field) => ({
      title: field.label,
      dataIndex: field.key,
      minWidth: 180,
      render: (_value: unknown, record: HumeContact) =>
        formatContactValue(getContactFieldValue(record, field)),
    }));

    return [
      ...fieldColumns,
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
      virtual={columns.length > 8}
      columns={columns}
      data={contacts}
      pagination={pagination}
    />
  );
}

export default ContactRecordsTable;
