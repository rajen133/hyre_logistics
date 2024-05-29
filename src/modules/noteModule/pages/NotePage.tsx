import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TabComponent,
} from "components";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { useAuthorizationHook, usePageQueryHook } from "hooks";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  NotePublishedEnum,
  RoleTypeEnum,
} from "interfaces";

import { NotesContext } from "../context";
import { NoteDetailsCard } from "../components";

function NotePage() {
  const [activeTab, setActiveTab] = useState(NotePublishedEnum.PUBLISHED);
  const navigate = useNavigate();
  const { grade_id, section_id, date, subject_id, level_id, stream_id } =
    usePageQueryHook();
  const { checkRoleType } = useAuthorizationHook();
  const isStudentRole = checkRoleType(RoleTypeEnum.STUDENT);
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(NotesContext);
  const pageQuery = {
    grade_id,
    subject_id,
    section_id,
    level_id,
    stream_id,
  };

  useEffect(() => {
    getListsHandler(pageQuery);
  }, [grade_id, section_id, subject_id, level_id, stream_id, date]);
  const filterNotes = useMemo(() => {
    return lists?.filter((e) => e?.is_published === activeTab);
  }, [activeTab, lists]);
  return (
    <PageTemplate title={"Notes"}>
      <div className={"flex flex-col gap-2"}>
        <FilterComponent
          inputFields={{
            haveGradeGroupFilter: true,
            haveSubjectFilter: true,
            hideSectionFilter: true,
          }}
          configuration={{
            showInLineFilterButton: true,
            hideSubmitValuesInQuery: false,
            inputNumberColumns: 4,
            doSubmitOnChange: true,
            filterRightChildren: (
              <>
                <AuthWrapper
                  hideChild
                  business_permission={BusinessPermissionEnum.NOTES_CREATE}
                >
                  <MyButton
                    size={"sm"}
                    colorType={"dark_blue"}
                    name={"Add"}
                    iconType={IconTypeEnum.ADD}
                    onClick={() => navigate(PageLinks.notes.create)}
                  />
                </AuthWrapper>
              </>
            ),
          }}
        />
        {!isStudentRole && (
          <TabComponent
            tabs={[
              {
                title: "Published",
                pathName: NotePublishedEnum?.PUBLISHED,
              },
              {
                title: "Unpublished",
                pathName: NotePublishedEnum?.UNPUBLISHED,
              },
            ]}
            control={"state"}
            stateControl={{
              activeTab: activeTab,
              setActiveTabHandler(name: any) {
                setActiveTab(name);
              },
            }}
          />
        )}
        {(filterNotes?.length < 1 || isLoading) && (
          <div className={"text-center text-gray-500 text-[14px] mt-5"}>
            {isLoading ? "Loading..." : "No notes"}
          </div>
        )}
        <div className={"flex flex-col gap-2 px-5 mt-5 "}>
          {filterNotes?.map((note, key) => {
            return <NoteDetailsCard query={pageQuery} note={note} key={key} />;
          })}
        </div>
      </div>
    </PageTemplate>
  );
}

export default NotePage;
