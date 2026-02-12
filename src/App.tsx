import "./App.css";
import Like from "./components/Like";
import ListGroup from "./ListGroup";

function App() {
  const items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];
  const handleSelectItem = (item: string) => console.log(item);
  return (
    <>
      {/* <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      /> */}
      <Like onClick={() => console.log("click me")} />
    </>
  );
}

export default App;
