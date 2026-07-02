export interface ToolCardProps {
  title: string;
  description: string;
  emoji: string;
  accentColor: string;
  onPress?: () => void;
  disabled?: boolean;
  index?: number;
}
