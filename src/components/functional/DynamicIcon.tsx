import React from "react";
import * as Fa6Icons from "react-icons/fa6";

interface Props {
  icon: string;
  className?: string;
}

const DynamicIcon: React.FC<Props> = ({ icon, className }) => {
  const IconComponent = (
    Fa6Icons as Record<string, React.ComponentType<{ className?: string }>>
  )[icon];

  if (!IconComponent) {
    return null;
  }

  return <IconComponent className={className} />;
};

export default DynamicIcon;
