import React, { useEffect } from "react";

interface Props {
  id: string;
  title: string;
}

const Youtube: React.FC<Props> = ({ id, title }) => {
  useEffect(() => {
    import("@justinribeiro/lite-youtube");
  }, []);

  return React.createElement("lite-youtube", {
    videoid: id,
    videotitle: title,
    class: "rounded-lg",
  });
};

export default Youtube;
