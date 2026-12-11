import React, { Component } from "react";
import { Button } from "primereact/button";
import "./Home.css";

const PROJECT_TYPE_CARDS = [
  {
    key: "opex",
    title: "OPEX",
    description: "",
  },
  {
    key: "projects",
    title: "Capex",
    description: "",
  },
];

class Home extends Component {
  componentDidMount() {
    const contentEl = document.querySelector(".Content");

    if (contentEl) {
      contentEl.classList.add("gap-fix-52");
    }
  }

  componentWillUnmount() {
    const contentEl = document.querySelector(".Content");

    if (contentEl) {
      contentEl.classList.remove("gap-fix-52");
    }
  }

  openProjects = () => {
    if (localStorage.role2 === "Admin") {
      this.props.history.push("/admin");
    } else if (localStorage.role2 === "Khidmatguzar") {
      this.props.history.push("/khidmatguzar");
    }
  };

  render() {
    return (
      <div className="home-page section">
        <div className="section-header">
          <div />
        </div>

        <div className="role-card-grid">
          {PROJECT_TYPE_CARDS.map((projectCard) => (
            <div className="role-card" key={projectCard.key}>
              <h2>{projectCard.title}</h2>
              <p>{projectCard.description}</p>

              <Button
                label="Open Projects"
                icon="pi pi-arrow-right"
                onClick={
                  projectCard.key === "projects"
                    ? this.openProjects
                    : undefined
                }
                disabled={projectCard.key !== "projects"}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Home;