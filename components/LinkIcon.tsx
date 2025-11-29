import { FC } from "react"

interface LinkIconProps {
  icon: FC<{ className?: string }>;
  className?: string;
}

export const LinkIcon: FC<LinkIconProps> = ({ icon: Icon, className }) => {
  return <Icon className={className} />;
};