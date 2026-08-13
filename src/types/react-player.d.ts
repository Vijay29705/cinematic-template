declare module "react-player" {
  import type { Component, CSSProperties } from "react";

  export interface ReactPlayerProps {
    url?: string;
    playing?: boolean;
    muted?: boolean;
    loop?: boolean;
    controls?: boolean;
    width?: string | number;
    height?: string | number;
    playsinline?: boolean;
    poster?: string;
    light?: boolean | string;
    pip?: boolean;
    volume?: number;
    style?: CSSProperties;
    onPlay?: () => void;
    onReady?: () => void;
    onStart?: () => void;
    onEnded?: () => void;
    onError?: (error: unknown) => void;
  }

  export default class ReactPlayer extends Component<ReactPlayerProps> {}
}