export interface SceneProps {
  isVertical?: boolean;
}

export interface PlatformInfo {
  id: string;
  name: string;
  color: string;
  icon: string;
  category: "CP" | "Dev" | "Content" | "DS/ML";
}
