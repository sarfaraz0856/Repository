import React from 'react';
import {Composition} from 'remotion';
import {GoogleLensDemo} from './GoogleLensDemo';
import {LongVideo} from './long/LongVideo';
import {TL} from './long/timeline';
import {Thumbnail} from './thumbnail/Thumbnail';
import {ThumbB, ThumbC} from './thumbnail/Variants';
import {UPISample} from './upi/UPISample';
import {UPIFull} from './upi/full/UPIFull';
import {FT} from './upi/full/tl';
import {FastagSample} from './fastag/FastagSample';
import {OtpSample} from './otp/OtpSample';
import {OtpFull} from './otp/full/OtpFull';
import {OtpShort} from './otp/short/OtpShort';
import OST from './otp/short/timeline.json';
import {MapsSample} from './maps/MapsSample';
import MST from './maps/timeline.json';
import {MapsFull} from './maps/full/MapsFull';
import MFT from './maps/full_timeline.json';
import {WifiSample} from './wifi/WifiSample';
import {WifiUISample} from './wifi/WifiUISample';
import {WifiPCSample} from './wifi/WifiPCSample';
import {WifiLensSample} from './wifi/WifiLensSample';
import {WifiFull} from './wifi/full/WifiFull';
import {FT as WFT} from './wifi/full/tl';
import {WifiLensFullSample, WifiLensPCSample} from './wifi/WifiLensPCSample';
import WST from './wifi/timeline.json';
import {AtmSample} from './atm/AtmSample';
import ATMT from './atm/timeline.json';
import {OtpThumbA, OtpThumbB, OtpThumbC, OtpThumbEN} from './otp/thumb/OtpThumb';
import {FT as OFT} from './otp/full/tl';
import {FastagFull} from './fastag/full/FastagFull';
import {FastagThumbA, FastagThumbB, FastagThumbC, FastagThumbEN} from './fastag/thumb/FastagThumb';
import {FT as FFT} from './fastag/full/tl';
import {WifiThumbA, WifiThumbB, WifiThumbC} from './wifi/thumb/WifiThumb';
import {UPIThumbA, UPIThumbB, UPIThumbC, UPIThumbEN} from './upi/thumb/UPIThumb';
import {FPS, DURATION, WIDTH, HEIGHT} from './theme';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="GoogleLensDemo"
    component={GoogleLensDemo}
    durationInFrames={DURATION}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
  <Composition id="GoogleLensExplainer6min" component={LongVideo} durationInFrames={TL.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="Thumbnail" component={Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="ThumbnailB" component={ThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="ThumbnailC" component={ThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="UPISample" component={UPISample} durationInFrames={900} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="UPIFull" component={UPIFull} durationInFrames={FT.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="FastagFull" component={FastagFull} durationInFrames={FFT.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="AtmSample" component={AtmSample} durationInFrames={ATMT.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="WifiThumbA" component={WifiThumbA} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="WifiThumbB" component={WifiThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="WifiThumbC" component={WifiThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="FastagThumbA" component={FastagThumbA} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="FastagThumbB" component={FastagThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="FastagThumbC" component={FastagThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="FastagThumbEN" component={FastagThumbEN} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="OtpFull" component={OtpFull} durationInFrames={OFT.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="OtpThumbA" component={OtpThumbA} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="OtpThumbB" component={OtpThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="OtpThumbC" component={OtpThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="OtpThumbEN" component={OtpThumbEN} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="OtpSample" component={OtpSample} durationInFrames={900} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="OtpShort" component={OtpShort} durationInFrames={OST.durationInFrames} fps={FPS} width={1080} height={1920} />
  <Composition id="WifiFull" component={WifiFull} durationInFrames={WFT.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{withAudio: true}} />
  <Composition id="WifiLensFullSample" component={WifiLensFullSample} durationInFrames={WST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="WifiLensPCSample" component={WifiLensPCSample} durationInFrames={WST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="WifiLensSample" component={WifiLensSample} durationInFrames={WST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="WifiPCSample" component={WifiPCSample} durationInFrames={WST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="WifiUISample" component={WifiUISample} durationInFrames={WST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="WifiSample" component={WifiSample} durationInFrames={WST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="MapsSample" component={MapsSample} durationInFrames={MST.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="MapsFull" component={MapsFull} durationInFrames={MFT.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="FastagSample" component={FastagSample} durationInFrames={900} fps={FPS} width={WIDTH} height={HEIGHT} />
  <Composition id="UPIThumbA" component={UPIThumbA} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="UPIThumbB" component={UPIThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="UPIThumbC" component={UPIThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
  <Composition id="UPIThumbEN" component={UPIThumbEN} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
