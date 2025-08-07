import "./App.css";
import { InboxProvider } from "./context/InboxContext";
import InboxLayout from "./components/InboxLayout";

function App() {
  return (
    <div className="App">
      <InboxProvider>
        <InboxLayout />
      </InboxProvider>
    </div>
  );
}

export default App;
