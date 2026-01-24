import React from "react";
import MacWindow from "./MacWindow";
import githubData from "../../assets/projects.json";
import "./github.scss";

const GitCard = ({ data }) => {
  return (
    <div className="card">
      <img src={data.image} alt={data.title} />
      <h1>{data.title}</h1>
      <p className="desc">{data.descriptions}</p>

      <div className="tags">
        {data.tags?.map((tag) => (
          <p key={tag} className="tag">
            {tag}
          </p>
        ))}
      </div>

      <div className="urls">
        <a href={data.repoLink} target="_blank" rel="noreferrer">
          Repository
        </a>
        {data.demoLink && (
          <a href={data.demoLink} target="_blank" rel="noreferrer">
            Demo Link
          </a>
        )}
      </div>
    </div>
  );
};

const Github = () => {
  return (
    <MacWindow>
      <div className="cards">
        {githubData.map((project) => (
          <GitCard key={project.id} data={project} />
        ))}
      </div>
    </MacWindow>
  );
};

export default Github;
