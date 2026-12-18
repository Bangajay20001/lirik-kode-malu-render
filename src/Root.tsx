import React from 'react';
import {Composition} from 'remotion';
import {MaluMalu} from './MaluMalu';
import {MaluReff} from './MaluReff';
export const RemotionRoot: React.FC = () => (<>
  <Composition id="MaluMaluPreview30" component={MaluMalu} durationInFrames={1311} fps={30} width={1080} height={1920} />
  <Composition id="MaluMalu60" component={MaluMalu} durationInFrames={2622} fps={60} width={1080} height={1920} />
  <Composition id="MaluReffPreview30" component={MaluReff} durationInFrames={590} fps={30} width={1080} height={1920} />
</>);
