import { NativeTabs } from "expo-router/unstable-native-tabs";
import React from "react";
import { useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "unspecified" ? "light" : scheme];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}
    >
      {/* Convert currencies */}
      <NativeTabs.Trigger name="(tabs)/convert/index">
        <NativeTabs.Trigger.Label>Convert</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="house"
          md="home"
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* Usage */}
      <NativeTabs.Trigger name="(tabs)/usage/index">
        <NativeTabs.Trigger.Label>Usage</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require("../../assets/icons/tabs/line-chart.png")}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* Settings */}
      <NativeTabs.Trigger name="(tabs)/settings/index">
        <NativeTabs.Trigger.Label>settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="person"
          md="person"
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
