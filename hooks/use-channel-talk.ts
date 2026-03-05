"use client";

import ChannelService from "@/lib/channel-talk";
import { useEffect } from "react";
import { useAuthUser } from "@/hooks/user-hook";

export default function useChannelTalk() {
  const { user } = useAuthUser();

  useEffect(() => {
    if (!window.ChannelIO) {
      ChannelService.loadScript();
    }
  }, []);

  useEffect(() => {
    const bootChannelTalk = () => {
      const commonConfig = {
        pluginKey: process.env.NEXT_PUBLIC_CHANNEL_TALK_KEY!,
        customLauncherSelector: ".contact-button",
      };

      if (user) {
        ChannelService.boot({
          ...commonConfig,
          memberId: user.id,
          profile: {
            name: user.user_metadata?.name,
            email: user.email,
          },
        });
      } else {
        ChannelService.boot(commonConfig);
      }
    };

    bootChannelTalk();
  }, [user]);

  useEffect(() => {
    return () => {
      ChannelService.shutdown();
    };
  }, []);
}
