import React, { createContext, useContext, useEffect, useState } from "react";
import Pusher, { Channel } from "pusher-js";
import { AppContext } from "context";
import secrets from "secrets";
interface PusherContextInterface {
  channel: Channel;
}
export const PusherContext = createContext<PusherContextInterface>({
  channel: undefined,
});

function Index({ children }) {
  const [channel, setChannel] = useState<Channel>();
  const {
    state: { profileDetails, isAuthenticated, isAuthLoading },
  } = useContext(AppContext);

  const getChannelName = (): string => {
    const userType = profileDetails?.type;
    const tenant_id = profileDetails?.tenant_id;
    let channelName = "";
    if (userType === "admin" || userType === "other_staff") {
      channelName = `${tenant_id}-all-non-teachers`;
    } else if (userType === "teacher") {
      channelName = `${tenant_id}-all-teachers`;
    } else if (userType === "student") {
      channelName = `${tenant_id}-students`; // TODO: Add grade_id, section_id, stream_id, level_id
    }
    return channelName;
  };

  useEffect(() => {
    const channelName = getChannelName();
    const pusher = new Pusher(secrets.PUSHER_API_KEY, {
      cluster: secrets.PUSHER_APP_CLUSTER,
    });
    if (!channelName) return;
    if (!isAuthLoading && isAuthenticated) {
      const channel = pusher?.subscribe(channelName);
      setChannel(channel);
    } else {
      if (pusher?.channel(channelName)) {
        pusher?.unsubscribe(channelName);
      }
    }
    return () => {
      if (pusher?.channel(channelName) && channelName) {
        pusher?.unsubscribe(channelName);
      }
    };
  }, [isAuthenticated, isAuthLoading]);

  return (
    <PusherContext.Provider
      value={{
        channel: channel,
      }}
    >
      {children}
    </PusherContext.Provider>
  );
}

export default Index;
