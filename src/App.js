
import { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";


function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  let screen = (
    <div>
      <h1>Daily Activities</h1>
      <p>Select an Exercise:</p>

      <button onClick={() =>
        setSelectedExercise({ name: "Bicep Workouts", type: "repetition" })
      }>
        Bicep Workouts
      </button>

      <button onClick={() =>
        setSelectedExercise({ name: "Shoulder Workouts", type: "repetition" })
      }>
        Shoulder Workouts
      </button>

      <button onClick={() =>
        setSelectedExercise({ name: "Wall Sits", type: "duration" })
      }>
        Wall Sits
      </button>
    </div>
  );

  // SECOND SCREEN
  if (selectedExercise) {
    if (selectedExercise.type === "repetition") {
      screen = (
        <RepetitionExercise name={selectedExercise.name} 
        goBack={() => setSelectedExercise(null)}/> 
      );
    }
    if (selectedExercise.type === "duration") {
      screen = (
        <DurationExercise name={selectedExercise.name} />
      );
    }
  }
  return <div className="App">{screen}</div>;
}

export default App;
