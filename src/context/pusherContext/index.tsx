import React, { createContext, useContext, useEffect, useState } from "react";
import Pusher, { Channel } from "pusher-js";
import { AppContext, OptionContext } from "context";
import secrets from "secrets";
interface PusherContextInterface {
  general_channel: Channel;
  user_specific_channel: Channel;
}
export const PusherContext = createContext<PusherContextInterface>({
  general_channel: undefined,
  user_specific_channel: undefined,
});

function Index({ children }) {
  const [general_channel, setGeneralChannel] = useState<Channel>();
  const [user_specific_channel, setUserSpecificChannel] = useState<Channel>();
  const {
    state: { profileDetails, isAuthenticated, isAuthLoading },
  } = useContext(AppContext);
  const {
    optionObjects: { gradeOptionsObject },
  } = useContext(OptionContext);

  const getChannelName = (): {
    general_channel: string;
    specific_channel: string;
  } => {
    const userType = profileDetails?.type;
    const tenant_id = profileDetails?.tenant_id;
    let general_channel = "",
      specific_channel = profileDetails?.id;
    if (userType === "admin" || userType === "other_staff") {
      general_channel = `${tenant_id}-all-non-teachers`;
    } else if (userType === "teacher") {
      general_channel = `${tenant_id}-all-teachers`;
    } else if (userType === "student") {
      const currentGradeDetails = profileDetails?.entity?.current_grade_details;
      const grade_id = currentGradeDetails?.grade_id;
      const section_id = currentGradeDetails?.section_id;
      const stream_id = currentGradeDetails?.stream_id;
      const level_id = currentGradeDetails?.level_id;
      const gradeDetails = gradeOptionsObject?.[grade_id];
      if (gradeDetails?.show_levels && gradeDetails?.show_streams) {
        general_channel = `${tenant_id}-${grade_id}-${level_id}-${stream_id}-${section_id}-students`;
      } else if (gradeDetails?.show_levels) {
        general_channel = `${tenant_id}-${grade_id}-${level_id}-${section_id}-students`;
      } else if (gradeDetails?.show_streams) {
        general_channel = `${tenant_id}-${grade_id}-${stream_id}-${section_id}-students`;
      } else {
        general_channel = `${tenant_id}-${grade_id}-${section_id}-students`;
      }
      general_channel = null;
    }
    return {
      general_channel,
      specific_channel,
    };
  };

  useEffect(() => {
    const { general_channel, specific_channel } = getChannelName();
    const pusher = new Pusher(secrets.PUSHER_API_KEY, {
      cluster: secrets.PUSHER_APP_CLUSTER,
    });
    pusher.connection.bind("error", function (err) {
      console.error("Pusher connection error:", err);
    });
    if (!isAuthLoading && isAuthenticated) {
      if (general_channel) {
        setGeneralChannel(pusher?.subscribe(general_channel));
      }
      if (specific_channel) {
        setUserSpecificChannel(pusher?.subscribe(specific_channel));
      }
    } else {
      if (general_channel && pusher?.channel(general_channel)) {
        pusher?.unsubscribe(general_channel);
      }
      if (specific_channel && pusher?.channel(specific_channel)) {
        pusher?.unsubscribe(specific_channel);
      }
    }
    return () => {
      if (pusher?.channel(general_channel) && general_channel) {
        pusher?.unsubscribe(general_channel);
      }
      if (pusher?.channel(specific_channel) && specific_channel) {
        pusher?.unsubscribe(specific_channel);
      }
    };
  }, [isAuthenticated, isAuthLoading]);

  return (
    <PusherContext.Provider
      value={{
        general_channel,
        user_specific_channel,
      }}
    >
      {children}
    </PusherContext.Provider>
  );
}

export default Index;
