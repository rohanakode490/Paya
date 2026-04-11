"use client";

import { TamaguiProvider as TamaguiProviderInternal } from "tamagui";
import { config } from "../tamagui.config";

export const TamaguiProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <TamaguiProviderInternal config={config} defaultTheme="light">
      {children}
    </TamaguiProviderInternal>
  );
};
