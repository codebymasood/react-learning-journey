import { useState } from "react";

interface Props {
  children: string;
  maxChars?: number;
}

const ExpandableText = ({ children, maxChars = 100 }: Props) => {
  const [expanded, setExpanded] = useState(false);

  if (children.length <= maxChars) return <p>{children}</p>;

  const displayedText = expanded
    ? children
    : children.slice(0, maxChars) + "...";

  return (
    <div>
      {displayedText}
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="text-blue-500 ml-2"
      >
        {expanded ? "Show Less" : "Show More"}
      </button>
    </div>
  );
};

export default ExpandableText;
