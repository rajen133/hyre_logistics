import React, { useContext, useEffect, useMemo, useRef } from "react";
import { AppIconType, ISupportChat, QueryNames, UserType } from "interfaces";
import { getIconsHandler } from "utils";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";

import { PageLinks } from "constant";
import { SupportContext } from "../context";
import moment from "moment";
import { Form, Formik, FormikHelpers } from "formik";
import { MyButton, MyInput } from "components";

function SupportChatPage() {
  const [query] = useSearchParams();

  const navigate = useNavigate();
  const RefreshIcon = getIconsHandler(AppIconType.REFRESH);
  const BackIcon = getIconsHandler(AppIconType.BACK);
  const OrderIcon = getIconsHandler(AppIconType.PARCEL);
  const { getDetailsHandler, isDetailsLoading, details } =
    useContext(SupportContext);

  const { isSmScreen } = useScreenSize();

  const activityId = query.get(QueryNames.ACTIVITY_ID);
  const threadId = query.get(QueryNames.THREAD_ID);
  const orderId = query.get(QueryNames.ORDER_ID);
  const fetchAPIHandler = async () => {
    await getDetailsHandler({
      ...(activityId && { activityID: activityId }),
      ...(orderId && { orderID: orderId }),
      ...(threadId && { threadID: threadId }),
    });
  };
  useEffect(() => {
    (async () => {
      if (!(threadId || activityId || orderId)) return;
      await fetchAPIHandler();
    })();
  }, [activityId, orderId, threadId]);
  const { goToActivityDetails } = useQueryParams();
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  return (
    <div className={"border rounded-md h-full flex flex-col overflow-y-scroll"}>
      <div
        className={
          "bg-white flex items-center justify-between p-5 border-b font-medium text-gray-800"
        }
      >
        <div className={"flex items-center gap-2"}>
          {isSmScreen && (
            <BackIcon
              onClick={() => navigate(PageLinks.support.list)}
              className={"text-[24px]"}
            />
          )}
          <span>{details?.thread?.activity?.activityID || "Support Chat"}</span>
        </div>
        <div className={"flex items-center gap-2"}>
          {details && (
            <div
              onClick={() =>
                goToActivityDetails(
                  isUser
                    ? details?.thread?.activity?._id
                    : details?.thread?.activity?.courier?.order?._id,
                )
              }
              className={"hover:bg-gray-100 rounded-full cursor-pointer p-2"}
            >
              <OrderIcon />
            </div>
          )}
          <div
            onClick={() => fetchAPIHandler()}
            className={"hover:bg-gray-100 rounded-full cursor-pointer p-2"}
          >
            <RefreshIcon />
          </div>
        </div>
      </div>

      <div className={"bg-bgSecondary h-full overflow-y-scroll"}>
        {isDetailsLoading ? (
          <div className={"text-center pt-2 "}>Loading...</div>
        ) : !details ? (
          <div className={"text-center pt-2"}>Something went wrong.</div>
        ) : (
          <>
            <ChatComponent details={details} />
          </>
        )}
      </div>
    </div>
  );
}

const ChatComponent = ({ details }: { details: ISupportChat }) => {
  const { currentUserId } = useAuthorization();
  const { editHandler, deleteHandler } = useContext(SupportContext);
  const lastMessageRef = useRef(null);

  const onDeleteHandler = async (id: string) => {
    await deleteHandler(id);
  };

  const onSendMessageHandler = async (
    values: any,
    helpers: FormikHelpers<any>,
  ) => {
    if (!values?.message) return;
    await editHandler(values, {
      onSuccess: async () => {
        helpers?.resetForm({
          values: {
            threadID: details?.thread?._id,
            message: "",
          },
        });
      },
    });
  };
  const messages = useMemo(() => {
    return details?.messages?.docs.reverse();
  }, [details?.messages?.docs]);

  useEffect(() => {
    // Scroll to the last message on component mount
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages]); // Trigger when messages update
  return (
    <div className="grid grid-rows-[auto_80px] gap-2 w-full h-full ">
      {/* Chat Box */}
      <div className="w-full flex flex-col gap-5 sm:p-4 p-2 h-full overflow-y-scroll">
        {messages.map((msg, index) => {
          const isMyMessage = msg?.sender?._id === currentUserId;
          const isLastMessage = index === messages.length - 1;
          return msg.systemGenerated ? (
            // System-generated message (centered)
            <div key={msg._id} className="text-center text-xs text-gray-500">
              {msg.message}
            </div>
          ) : (
            // User message
            <div
              ref={isLastMessage ? lastMessageRef : null} // Attach ref to last message
              key={msg._id}
              className={`flex flex-col gap-1 ${isMyMessage ? "items-end" : "items-start"}`}
            >
              <div className={"flex items-center gap-2"}>
                {!isMyMessage && (
                  <div className={"text-xs text-[#9ca3af]"}>
                    {msg?.sender?.name?.first} {msg?.sender?.name?.last}
                  </div>
                )}
              </div>
              <div
                className={`text-sm ${isMyMessage ? "bg-[#1f2937] text-white" : "bg-white text-black"}   p-2 px-4 max-w-[400px] rounded-xl`}
              >
                {msg.message}
              </div>
              <div className={"flex items-center gap-2"}>
                <div className="text-xs text-[#6b7280]">
                  {moment(msg.createdAt).format("DD MMMM    hh:mm A")}
                </div>
                {isMyMessage && (
                  <div
                    onClick={() => onDeleteHandler(msg?._id)}
                    className={"cursor-pointer text-xs text-gray-500"}
                  >
                    Delete
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Input Box */}
      <Formik
        initialValues={{ threadID: details?.thread?._id, message: "" }}
        onSubmit={onSendMessageHandler}
      >
        <Form
          className={
            "px-4 py-2 w-full grid items-center gap-2 sm:grid-cols-[auto_80px] grid-cols-[auto_40px] border-b bg-white border-t"
          }
        >
          <MyInput
            inputType={"text-area"}
            name={"message"}
            placeholder={"Enter your message"}
          />
          <div className={"flex items-center justify-center"}>
            <MyButton
              htmlType={"submit"}
              iconType={AppIconType.SEND}
              variant={"filled"}
              color={"blue"}
            />
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default SupportChatPage;
