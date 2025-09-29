import React from "react";
import TodoItems from "./TodoItems";

const YourTodo = (props) => {
  let TodoStyles = {
    minHeight: "80vh",
    margin: "40px auto",
    paddingTop: "2rem",
  };
  return (
    <>
      <div className="container" style={TodoStyles}>
        <div
          className="my-3 p-3 rounded shadow-sm"
          style={{ backgroundColor: "grey" }}
        >
          <h3 className="text-center my-3">Your Todos</h3>
        </div>
        <div
          className="my-3 p-3 rounded shadow-sm"
          style={{ backgroundColor: "#DCDCDC" }}
        >
          {props.todos.length === 0
            ? "No Todos Yet!"
            : props.todos.map((todo) => {
                return (
                  <TodoItems
                    todo={todo}
                    key={todo.sno}
                    onDelete={props.onDelete}
                  />
                );
              })}
        </div>
      </div>
    </>
  );
};

export default YourTodo;
