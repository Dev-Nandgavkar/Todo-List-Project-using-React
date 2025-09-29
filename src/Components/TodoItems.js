import React from "react";

const Todo = ({ todo, onDelete }) => {
  return (
    <>
      <div>
        <h4 className="">{todo.title}</h4>
        <p>{todo.desc}</p>
        <button
          className="btn btn-sm btn-danger my-2"
          onClick={() => {
            onDelete(todo);
          }}
        >
          Delete
        </button>
      </div>
      <hr />
    </>
  );
};

export default Todo;
