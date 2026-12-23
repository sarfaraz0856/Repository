import { MyComposition } from "./Composition";
import { FullComposition } from "./full/FullVideo";
import { Sample30Composition } from "./real/Sample30";
import { RealComposition } from "./real/RealVideo";
import { DubComposition } from "./dub/DubVideo";
import { CreditCardComposition } from "./cc/CreditCard";
import { CcFullComposition } from "./ccfull/CcFullVideo";
import { ShortComposition } from "./ccshort/ShortVideo";
import { MistakesShortComposition } from "./ccshort2/MistakesShort";
import { CibilComposition } from "./cibil/CibilVideo";
import { UpiComposition } from "./upi/UpiVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <FullComposition />
      <Sample30Composition />
      <RealComposition />
      <DubComposition />
      <CreditCardComposition />
      <CcFullComposition />
      <ShortComposition />
      <MistakesShortComposition />
      <CibilComposition />
      <UpiComposition />
    </>
  );
};
