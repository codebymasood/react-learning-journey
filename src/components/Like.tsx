import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";

interface Props {
  onClick?: () => void;
}

function Like({ onClick }: Props) {
  const [colorLike, setColorLike] = useState(false);

  const handleClick = () => {
    setColorLike(!colorLike);
    onClick?.();
  };

  return (
    <div className="flex-center size-full">
      <button onClick={handleClick} style={{ background: "none", border: "none", cursor: "pointer" }}>
        <FaHeart 
          className="size-52" 
          color={colorLike ? "red" : "black"}
        />
      </button>
    </div>
  );
}

export default Like;
