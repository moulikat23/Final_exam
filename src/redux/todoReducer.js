const initialState = {
  tasks: [],
  completed: []
};

export const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD":
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "DELETE":
      return { ...state, tasks: state.tasks.filter(t => t !== action.payload) };
    case "COMPLETE":
      return {
        tasks: state.tasks.filter(t => t !== action.payload),
        completed: [...state.completed, action.payload]
      };
    default:
      return state;
  }
};
