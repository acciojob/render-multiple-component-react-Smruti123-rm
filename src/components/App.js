import React from "react";
import '../styles/App.css';

const App = () => {
  const projects = [
    {
      name: "E-Commerce Website",
      description:
        "An online shopping platform where users can browse products, add items to their cart, and purchase products."
    },
    {
      name: "Student Management System",
      description:
        "A web application to manage student records, attendance, marks, and academic information."
    },
    {
      name: "Weather Application",
      description:
        "An application that displays current weather conditions and forecasts for different cities."
    }
  ];

  return (
    <div className="ns-wrapper">
      {projects.map((project, index) => (
        <div key={index}>
          <h1 data-ns-test="project-name">
            {project.name}
          </h1>

          <h6 data-ns-test="project-description">
            {project.description}
          </h6>
        </div>
      ))}
    </div>
  );
};


export default App;
