import { useReducer, useState } from "react";
import "./index.css";
import { GrCheckmark, GrClose } from "react-icons/gr";

function ActivitiesReducer(state, action) {
  switch (action.type) {
    case "edit":
      console.log("edited");
      break;

    case "add":
      state.push({
        activityName: "Do Something",
        complete: false,
      });
      return state;

    case "delete":
      console.log("deleted");
      break;

    case "mark-complete":
      console.log("marked complete");
      break;

    case "mark-incomplete":
      console.log("marked incomplete");
      break;
  }
}
function App() {
  const initialActivities = [
    {
      activityName: "Do laundry",
      complete: false,
    },
    {
      activityName: "Wash dishes",
      complete: true,
    },
  ];
  const [activities, dispatch] = useReducer(
    ActivitiesReducer,
    initialActivities
  );

  const [resetPage, setResetPage] = useState(false);

  return (
    <div className="h-full w-full bg-amber-200">
      <h1 className="text-center text-4xl">To Do List</h1>
      <div className="bg-amber-500 w-3/4 h-3/4 rounded-2xl shadow-2xl shadow-amber-950 place-self-center p-6 mt-10">
        <h1 className="text-center text-3xl">Activities</h1>
        <div className="bg-amber-100 w-7/8 h-3/4 rounded-2xl shadow-2xl shadow-amber-950 place-self-center p-12 mt-10">
          <div className="flex flex-row justify-evenly mb-10">
            {/* <h1 className=" text-2xl">Activity</h1>
            <h1 className=" text-2xl">Complete</h1> */}
          </div>
          {activities.map((activity) => (
            <div
              key={activity.activityName}
              className="flex flex-row justify-evenly m-2"
            >
              <h1 className="self-center"> {activity.activityName}</h1>
              <div className="self-center">
              {activity.complete ? <GrCheckmark /> : <GrClose />}
              </div>
              <button className=" bg-amber-600 rounded-2xl shadow-xl shadow-amber-950 text-md p-1">
                {activity.complete ? "Mark Incomplete" : "Mark Complete"}
              </button>
            </div>
          ))}
          <button
            className="p-2 bg-amber-600 rounded-2xl shadow-xl shadow-amber-950"
            onClick={() => {
              dispatch({ type: "add" });
              setResetPage(!resetPage);
              // page doesnt reset if we dont manually reset it
            }}
          >
            Add A New Activity
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
