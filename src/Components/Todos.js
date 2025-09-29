import React from "react";
import TodoItems from "./TodoItems";

const Todos = (props) => {
  let TodoStyles = {
    minHeight: "70vh",
    margin: "40px auto",
  };
  return (
    <>
      <div className="container" style={TodoStyles}>
        <hr />
        <div
          className="my-3 p-3 rounded shadow-sm"
          style={{ backgroundColor: "grey" }}
        >
          <h3 className="text-center my-3">Pending Todos</h3>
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

export default Todos;
