import { Composition } from "remotion";
import { DeniraAd } from "./DeniraAd";

export const Root: React.FC = () => {
  return (
    <Composition
      id="DeniraAd"
      component={DeniraAd}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
