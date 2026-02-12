import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";

interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  //   const handleClick = (event: MouseEvent) => console.log(event);
  let [selectedItem, setSelectedItem] = useState(-1);
  let [showAlerts, setShowAlerts] = useState(false);

  heading = "masood";
  return (
    <>
      <h1 className="text-3xl font-bold underline justify-center w-full flex-center">
        {heading}
      </h1>

      <ul className="w-full text-center text-sm font-medium text-heading bg-neutral-primary-soft border border-default rounded-lg">
        {items.length === 0 ? (
          <h2 className="card flex-center">no item found</h2>
        ) : (
          items.map((x, index) => (
            <li
              key={index}
              className={
                selectedItem === index
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 text-black"
              }
              onClick={() => {
                setSelectedItem(index);
                onSelectItem(x);
              }}
            >
              {x}
            </li>
          ))
        )}
      </ul>
      {showAlerts && (
        <Alert
          massage="این یک پیام موفقیت است!"
          massageType="success"
          onClose={() => setShowAlerts(false)}
        />
      )}
      <Button
        variant="primary"
        children="arimaasdasry asdasdasdasdasdasdasd"
        onClick={() => {
          setShowAlerts(true);
        }}
      />
      {showAlerts && (
        <Alert
          massage="این یک پیام موفقیت است!"
          massageType="error"
          onClose={() => setShowAlerts(false)}
        />
      )}
      <Button
        variant="danger"
        children="arimaasdasry asdasdasdasdasdasdasd"
        onClick={() => {
          setShowAlerts(true);
        }}
      />
    </>
  );
}

export default ListGroup;
