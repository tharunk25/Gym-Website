import React from "react";
import "./Trainers.css";
import { trainerData } from "../../Data/Data";

const Trainers = () => {
  return (
    <section className="trainers-section reveal" id="trainer">
      <h2 className="title-section">Meet Our Trainers</h2>
      <div className="trainers-grid">
        {trainerData.map((trainer) => {
          return (
            <div className="trainer-card" key={trainer.id}>
              <img src={trainer.img} alt="trainer-images" />
              <h3>{trainer.name}</h3>
              <p>{trainer.role}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Trainers;
