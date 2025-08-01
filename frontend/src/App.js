import './App.css';
import PerformanceForm from "./PerformanceForm";
import PerformanceLogs from './PerformanceLogs';

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Daily Performance Tracker</h1>
      <PerformanceForm />
      <hr />
      <PerformanceLogs />
    </div>
  );
}

export default App;
