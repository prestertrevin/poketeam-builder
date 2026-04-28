import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getPokemon } from "../api/client";
import { generateWeeklyTeam, GEN_RANGES } from "../utils/challengeGenerator";

const GENS = [1,2,3,4,5,6,7,8,9];
const CHALLENGE_GEN = "gen3";

export default function Home() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    async function loadTeam() {
      const ids = generateWeeklyTeam(GEN_RANGES[CHALLENGE_GEN]);
      const results = await Promise.all(ids.map(id => getPokemon(id)));
      setTeam(results);
    }
    loadTeam();
  }, []);

  return (
    <>
      <div className="challenge-section">
        <div className="challenge-header-box">
          <h2>Challenge of the Week</h2>
          <p className="challenge-subheader">Generation: {CHALLENGE_GEN.replace("gen", "Gen ")}</p>
        </div>
        <div className="challenge-cards">
          {team.length === 0
            ? Array(6).fill(null).map((_, i) => (
                <div key={i} className="pokemon-card-placeholder" />
              ))
            : team.map(p => (
                <div key={p.id} className="pokemon-card">
                  <div className="pokemon-card-image">
                    <img src={p.sprite} alt={p.name} />
                  </div>
                  <div className="pokemon-card-info">
                    <p className="pokemon-card-id">#{String(p.id).padStart(4, "0")}</p>
                    <h2 className="pokemon-card-name">{p.name}</h2>
                    <div className="pokemon-card-types">
                      {p.types.map(type => (
                        <span key={type} className={`type-badge type-${type}`}>{type}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
          }
        </div>
      </div>

      <div className="random-team-section">
        <div className="random-team-button">
          <button>Generate a Random Team</button>
        </div>
      </div>
    </>
  );
}