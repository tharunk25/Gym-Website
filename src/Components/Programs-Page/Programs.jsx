import React from "react";
import "./Programs.css";
import { programData } from "../../Data/Data";

const Programs = () => {
  return (
    <section className="programs-section reveal" id="program">
      <h2 className="title">Our Trainings Programs</h2>
      <div className="program-grid">
        {programData.map((program) => {
          return (
            <div className="card" key={program.id}>
              <img src={program.img} alt="images" />
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Programs;
