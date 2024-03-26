import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  NoteInterface,
  NotePublishedEnum,
  RoleTypeEnum,
  StatusColorEnum,
} from "interfaces";
import { DocumentViewCard, MyMoreOptionButton, StatusButton } from "components";
import { PageLinks } from "routes";
import { useAuthorizationHook } from "hooks";
import { useNavigate } from "react-router-dom";
import { NotesContext } from "../context";
import Skeleton from "react-loading-skeleton";

interface PropsInterface {
  note: NoteInterface;
  query?: any;
  isLoading?: boolean;
  isForDetailsPage?: boolean;
}
function NoteDetailsCard({
  note,
  query,
  isForDetailsPage,
  isLoading,
}: PropsInterface) {
  const {
    handlers: {
      deleteHandler,
      editDetailsHandler,
      getListsHandler,
      getDetailsHandler,
    },
  } = useContext(NotesContext);
  const navigate = useNavigate();
  const { checkHaveAccess, checkRoleType } = useAuthorizationHook();
  const canEdit = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_UPDATE);
  const canDelete = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_DELETE);
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  if (isLoading) {
    return (
      <div>
        <Skeleton width={200} />
        <Skeleton height={150} />
      </div>
    );
  }
  return (
    <div
      onClick={() =>
        navigate(PageLinks.notes.details(note?.note_id || note?.id))
      }
      className={`flex flex-col gap-3 ${
        !isForDetailsPage &&
        "border-[1px] rounded-md hover:bg-gray-50 cursor-pointer p-3 px-4 "
      }  `}
    >
      <div className={"flex flex-col gap-1"}>
        <div className={"flex justify-between items-center gap-2"}>
          <span className={"font-displaySemiBold text-[16px]"}>
            {note?.name}
          </span>
          {!isStudent && (
            <div className={"flex items-center gap-2"}>
              <StatusButton
                status={[
                  {
                    color: StatusColorEnum.YELLOW,
                    value: NotePublishedEnum.PUBLISHED,
                    label: "Published",
                  },
                  {
                    color: StatusColorEnum.BLUE,
                    value: NotePublishedEnum.UNPUBLISHED,
                    label: "Unpublished",
                  },
                ]}
                active={note?.is_published}
                onChangeHandler={(active) => {
                  editDetailsHandler(
                    {
                      ...note,
                      is_published: active,
                    },
                    null,
                    {
                      onSuccess(payload) {
                        isForDetailsPage
                          ? getDetailsHandler(note?.note_id || note?.id)
                          : getListsHandler(query);
                      },
                    },
                  );
                }}
              />
              <MyMoreOptionButton
                options={[
                  canEdit && {
                    name: "Edit",
                    handler() {
                      navigate(PageLinks.notes.edit(note?.id));
                    },
                  },
                  !isForDetailsPage &&
                    canDelete && {
                      name: "Delete",
                      handler() {
                        deleteHandler(note?.id, {
                          onSuccess(payload?: any): any {
                            getListsHandler(query);
                          },
                        });
                      },
                    },
                ]}
              />
            </div>
          )}
        </div>
        <p className={"text-gray-500 text-[14px]"}>{note?.description}</p>
      </div>

      <div className={"grid grid-cols-3 gap-2"}>
        {note?.file?.map((file, key) => {
          return <DocumentViewCard filePath={file} key={key} />;
        })}
      </div>
    </div>
  );
}

export default NoteDetailsCard;
