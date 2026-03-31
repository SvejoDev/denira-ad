import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { Scene1_Landing } from "./scenes/Scene1_Landing";
import { Scene2_Widget } from "./scenes/Scene2_Widget";
import { Scene3_Invoice } from "./scenes/Scene3_Invoice";
import { Scene4_ExperienceBuilder } from "./scenes/Scene4_ExperienceBuilder";
import { Scene5_Branding } from "./scenes/Scene5_Branding";
import { Scene6_AdminOps } from "./scenes/Scene6_AdminOps";
import { Scene5_StaffScheduling } from "./scenes/Scene5_StaffScheduling";
import { Scene6_Calendar } from "./scenes/Scene6_Calendar";
import { Scene8_Reports } from "./scenes/Scene8_Reports";
import { Scene7_CTA } from "./scenes/Scene7_CTA";
import { theme } from "./theme";

const { fontFamily: interFamily } = loadInter();
const { fontFamily: playfairFamily } = loadPlayfair();

/**
 * ~60 second ad (1800 frames @ 30fps)
 *
 * Scene 1: Landing / Hook            0–150    (5s)
 * Scene 2: Website + Widget        150–390   (8s)
 * Scene 3: Faktura                 390–570   (6s)
 * Scene 4: Create Experience       570–840   (9s)
 * Scene 5: Branding                840–1020  (6s)
 * Scene 6: Admin Staff Assignment  1020–1260 (8s)
 * Scene 7: Staff Scheduling        1260–1410 (5s)
 * Scene 8: Reports                 1410–1590 (6s)
 * Scene 9: Calendar                1590–1710 (4s)
 * Scene 10: CTA                    1710–1800 (3s)
 */

export const DeniraAd: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        fontFamily: interFamily,
      }}
    >
      <Sequence from={0} durationInFrames={150} name="Landing">
        <Scene1_Landing fontSans={interFamily} fontSerif={playfairFamily} />
      </Sequence>

      <Sequence from={150} durationInFrames={240} name="Customer Booking">
        <Scene2_Widget fontSans={interFamily} />
      </Sequence>

      <Sequence from={390} durationInFrames={180} name="Invoice">
        <Scene3_Invoice fontSans={interFamily} />
      </Sequence>

      <Sequence from={570} durationInFrames={270} name="Experience Builder">
        <Scene4_ExperienceBuilder fontSans={interFamily} />
      </Sequence>

      <Sequence from={840} durationInFrames={180} name="Branding">
        <Scene5_Branding fontSans={interFamily} />
      </Sequence>

      <Sequence from={1020} durationInFrames={240} name="Admin Assignment">
        <Scene6_AdminOps fontSans={interFamily} />
      </Sequence>

      <Sequence from={1260} durationInFrames={150} name="Staff Scheduling">
        <Scene5_StaffScheduling fontSans={interFamily} />
      </Sequence>

      <Sequence from={1410} durationInFrames={180} name="Reports">
        <Scene8_Reports fontSans={interFamily} />
      </Sequence>

      <Sequence from={1590} durationInFrames={120} name="Calendar Month">
        <Scene6_Calendar fontSans={interFamily} />
      </Sequence>

      <Sequence from={1710} durationInFrames={90} name="CTA">
        <Scene7_CTA fontSans={interFamily} />
      </Sequence>
    </AbsoluteFill>
  );
};
