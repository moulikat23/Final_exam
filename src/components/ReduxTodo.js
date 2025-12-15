import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

export default function ReduxTodo() {
  const [task, setTask] = useState("");
  const { tasks, completed } = useSelector(state => state);
  const dispatch = useDispatch();

  return (
    <div className="container mt-4">
      <input className="form-control"
        onChange={e => setTask(e.target.value)} />
      <button className="btn btn-primary mt-2"
        onClick={() => dispatch({ type: "ADD", payload: task })}>
        Add Task
      </button>

      <h4>Tasks</h4>
      {tasks.map(t => (
        <div key={t}>
          {t}
          <button className="btn btn-success btn-sm m-1"
            onClick={() => dispatch({ type: "COMPLETE", payload: t })}>
            Complete
          </button>
          <button className="btn btn-danger btn-sm"
            onClick={() => dispatch({ type: "DELETE", payload: t })}>
            Delete
          </button>
        </div>
      ))}

      <h4>Completed</h4>
      {completed.map(c => <div key={c}>{c}</div>)}
    </div>
  );
}
