// import defaultConfig from '@tamagui/config/v5'
// import { animations as animationsCSS } from '@tamagui/config/v5-css'
// import { animations as animationsReanimated } from '@tamagui/config/v5-reanimated'
// import { createTamagui } from 'tamagui'
// import isWeb from '@tamagui/constants'
//
// export const config = createTamagui({
//   ...defaultConfig,
//   animations: isWeb ? animationsCSS : animationsReanimated,
//   media: {
//     // add your own media queries here, if wanted
//   },
// })
//
// type OurConfig = typeof config
//
// declare module '@tamagui/core' {
//   interface TamaguiCustomConfig extends OurConfig {}
// }

import { defaultConfig } from "@tamagui/config/v5";
import { createTamagui } from "tamagui";

export const config = createTamagui({
  ...defaultConfig,
  media: {
    // add your own media queries here, if wanted
  },
});

type OurConfig = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends OurConfig {}
}
