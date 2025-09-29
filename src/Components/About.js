import React from "react";

const About = () => {
  let AboutStyles = {
    minHeight: "80vh",
    margin: "40px auto",
    // paddingTop: "2rem",
    paddingTop: "3rem",
    paddingBottom: "1.5rem",
  };

  return (
    <div className="container" style={AboutStyles}>
      <div
        className="my-3 p-3 rounded shadow-sm text-center"
        style={{ backgroundColor: "#DCDCDC" }}
      >
        <p className="pt-2">
          This website is created by Dev Nandgavkar as a test website for
          practice of React Development.
        </p>
      </div>
    </div>
  );
};

export default About;
