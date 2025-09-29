import React, { useState } from "react";

export const AddTodo = ({ addTodo }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      alert("Title or Description cannot be blank!");
    } else {
      addTodo(title, desc);
      setTitle("");
      setDesc("");
    }
  };

  return (
    <div className="container" style={{ paddingTop: "5rem" }}>
      <>
        <div
          className="my-3 p-3 rounded shadow-sm"
          style={{ backgroundColor: "grey" }}
        >
          <h3>Add Your Todo</h3>
        </div>
        <div
          className="my-3 p-3 rounded shadow-sm"
          style={{ backgroundColor: "#DCDCDC" }}
        >
          <form onSubmit={submit}>
            <div className="mb-3">
              <label htmlFor="title" className="form-label">
                Todo Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
                className="form-control"
                id="title"
                placeholder="Enter Title for Todo"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="desc" className="form-label">
                Todo Description
              </label>
              <input
                type="text"
                value={desc}
                onChange={(e) => {
                  setDesc(e.target.value);
                }}
                className="form-control"
                id="desc"
                placeholder="Enter Description for Todo"
              />
            </div>

            <button type="submit" className="btn btn-success">
              Add Todo
            </button>
          </form>
        </div>
        {/* <hr /> */}
      </>
    </div>
  );
};
