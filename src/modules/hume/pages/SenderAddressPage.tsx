import React, { useMemo, useState } from "react";
import { Alert, Card } from "antd";
import { MyButton, MyTable, PageTemplate } from "components";
import { SenderAddress } from "interfaces";

const mockSenders: SenderAddress[] = [
  {
    id: "email-default",
    channel: "email",
    address: "notifications@hyre.com",
    isDefault: true,
    verified: true,
  },
  {
    id: "email-secondary",
    channel: "email",
    address: "support@hyre.com",
    isDefault: false,
    verified: false,
  },
  {
    id: "sms-default",
    channel: "sms",
    address: "HYRE-SMS",
    isDefault: true,
    verified: true,
  },
];

function SenderAddressPage() {
  const [senders, setSenders] = useState<SenderAddress[]>(mockSenders);

  const setDefaultSender = (id: string, channel: SenderAddress["channel"]) => {
    setSenders((prev) =>
      prev.map((sender) =>
        sender.channel === channel ? { ...sender, isDefault: sender.id === id } : sender
      )
    );
  };

  const columns = useMemo(
    () => [
      { title: "Channel", dataIndex: "channel", render: (value: string) => value.toUpperCase() },
      { title: "Address", dataIndex: "address" },
      {
        title: "Default",
        render: (_: unknown, record: SenderAddress) => (
          <MyButton
            name={record.isDefault ? "Default" : "Set Default"}
            variant={record.isDefault ? "outlined" : "solid"}
            size={"middle"}
            onClick={() => setDefaultSender(record.id, record.channel)}
          />
        ),
      },
      {
        title: "Verified",
        render: (_: unknown, record: SenderAddress) =>
          record.verified ? "Verified" : "Pending Verification",
      },
    ],
    []
  );

  return (
    <PageTemplate title={"Sender Address"} transparentPage>
      <div className="flex flex-col gap-4">
        <Alert
          type="info"
          message="Sender identities are managed by your system administrator."
          showIcon
        />
        <Card className="rounded-2xl">
          <MyTable columns={columns} data={senders} />
        </Card>
        {senders.some((sender) => !sender.verified) && (
          <div className="text-sm text-gray-500">
            Some sender addresses are not verified and cannot be used for delivery yet.
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default SenderAddressPage;
