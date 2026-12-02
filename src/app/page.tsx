import React from "react";
import { ElenaHeroCollage } from "@/components/ElenaHeroCollage";
import { MotionGraphicsFlow } from "@/components/MotionGraphicsFlow";
import { OriginalTravertineSplit } from "@/components/OriginalTravertineSplit";
import { OriginalClarityJourney } from "@/components/OriginalClarityJourney";

export default function HomePage() {
  return (
    <>
      <ElenaHeroCollage />
      <MotionGraphicsFlow />
      <OriginalTravertineSplit />
      <OriginalClarityJourney />
    </>
  );
}
