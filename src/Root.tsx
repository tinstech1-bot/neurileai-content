import React from "react";
import { Composition } from "remotion";
import { Film } from "./Film";
import { FPS, TL } from "./tl";
import { RTL, ReelCover, ReelFilm } from "./Reel";
import { AppIcon, OgImage } from "./Brand";
import { CASE, CaseStudy, META_NO, MetaNo, MeetNeuri, QUESTIONS, Questions } from "./ig/Carousels";
import { LEAKS_DUR, LEARN_DUR, LUNCH_DUR, PARTY_DUR, ReelLeaks, ReelLearn, ReelLunch, ReelParty } from "./ig/Reels";
import { IgAuto, SAMPLE, igAutoMetadata } from "./ig/templates";

export const Root: React.FC = () => (
  <>
    <Composition id="NeurileFilm" component={Film} durationInFrames={Math.ceil(TL.duration * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="OgImage" component={OgImage} durationInFrames={1} fps={FPS} width={1200} height={630} />
    <Composition id="AppIcon" component={AppIcon} durationInFrames={1} fps={FPS} width={512} height={512} />
    <Composition id="NeurileReelCover" component={ReelCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="NeurileReel" component={ReelFilm} durationInFrames={Math.ceil(RTL.duration * FPS)} fps={FPS} width={1080} height={1920} />
    {/* Instagram posts (src/ig). Carousels: frame N = slide N. */}
    <Composition id="IgMetaNo" component={MetaNo} durationInFrames={META_NO.length} fps={FPS} width={1080} height={1350} />
    <Composition id="IgCaseStudy" component={CaseStudy} durationInFrames={CASE.length} fps={FPS} width={1080} height={1350} />
    <Composition id="IgQuestions" component={Questions} durationInFrames={QUESTIONS.length} fps={FPS} width={1080} height={1350} />
    <Composition id="IgMeetNeuri" component={MeetNeuri} durationInFrames={1} fps={FPS} width={1080} height={1350} />
    <Composition id="IgReelParty" component={ReelParty} durationInFrames={PARTY_DUR * FPS} fps={FPS} width={1080} height={1920} />
    <Composition id="IgReelLeaks" component={ReelLeaks} durationInFrames={LEAKS_DUR * FPS} fps={FPS} width={1080} height={1920} />
    <Composition id="IgReelLunch" component={ReelLunch} durationInFrames={LUNCH_DUR * FPS} fps={FPS} width={1080} height={1920} />
    {/* Autopilot: any post from JSON props (see src/ig/templates.tsx) */}
    <Composition id="IgAuto" component={IgAuto as never} defaultProps={SAMPLE as never} calculateMetadata={igAutoMetadata as never} durationInFrames={480} fps={FPS} width={1080} height={1920} />
    <Composition id="IgReelLearn" component={ReelLearn} durationInFrames={LEARN_DUR * FPS} fps={FPS} width={1080} height={1920} />
  </>
);
