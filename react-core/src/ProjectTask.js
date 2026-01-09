import { useReducer } from "react";
function reducer(state, action) {
  switch (action.type) {
    case "name_change": {
      return { ...state, name: action.payload };
    }
    case "startDate_change": {
      return { ...state, startDate: action.payload };
    }
    case "add_task": {
      return {
        ...state,
        tasks: [...state.tasks, { id: Date.now(), title: "" }],
      };
    }
    case "title_change": {
      return {
        ...state,
        tasks: state.tasks.map((task) => {
          if (task.id == action.payload.id) {
            return { ...task, title: action.payload.value };
          } else {
            return task;
          }
        }),
      };
    }
    case "remove_task": {
      return {
        ...state,
        tasks: state.tasks.filter((ele) => ele.id != action.payload),
      };
    }
    default: {
      return { ...state };
    }
  }
}
const initialState = {
  name: "",
  startDate: "",
  tasks: [],
};
export default function ProjectTask() {
  const [project, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted");
  };

  const handleAdd = () => {
    console.log("handle add");
  };

  return (
    <div>
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Enter title :</label>
          <input
            type="text"
            value={project.name}
            name="name"
            onChange={(e) => {
              dispatch({ type: "name_change", payload: e.target.value });
            }}
          />
        </div>
        <div>
          <label>Enter Start Date:</label>
          <input
            type="date"
            value={project.startDate}
            name="startDate"
            onChange={(e) => {
              dispatch({ type: "startDate_change", payload: e.target.value });
            }}
          />
        </div>
        <div>
          <h3> Tasks - {project.tasks.length} </h3>
          {project.tasks.map((task) => {
            return (
              <div key={task.id}>
                <label>Enter title</label>
                <input
                  type="text"
                  value={task.title}
                  onChange={(e) => {
                    dispatch({
                      type: "title_change",
                      payload: { id: task.id, value: e.target.value },
                    });
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: "remove_task", payload: task.id });
                  }}
                >
                  remove
                </button>
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => {
              dispatch({ type: "add_task" });
            }}
          >
            add task
          </button>
        </div>
        <button type="submit">create project</button>
      </form>
    </div>
  );
}
