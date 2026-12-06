"use client";

import { ClientOnly } from "@/components/site/client-only";
import { GradientWaves } from "@/components/site/home/animated";

/** Gelombang ladang (ReactBits) — dimuat setelah hydrate, di luar bundle initial. */
export function HeroWaves() {
  return (
    <ClientOnly>
      <GradientWaves
        horizonColor="#A6E38E"
        waveColor="#5CC46A"
        crestColor="#FFF8CC"
        backgroundColor="transparent"
        lightMode={false}
        speed={0.3}
        amplitude={2.1}
        swell={28}
        brightness={1}
        opacity={0.9}
        quality="medium"
        dpr={2}
        mouseInteraction
        swellOnClick
        className="h-full w-full"
      />
    </ClientOnly>
  );
}
