import React from 'react';
import {Composition} from 'remotion';
import {MaluMalu} from './MaluMalu';
export const RemotionRoot: React.FC = () => (<>
  <Composition id="MaluMaluPreview30" component={MaluMalu} durationInFrames={1311} fps={30} width={1080} height={1920} />
  <Composition id="MaluMalu60" component={MaluMalu} durationInFrames={2622} fps={60} width={1080} height={1920} />
</>);
