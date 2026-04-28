import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Generation() {

  return (
    <>
    <div className="team-section">
      <div className="team-header">Placeholder's Team</div>
      <div className="team-pokemon">
        {/* Include placeholder cards the user can populate */}
      </div>
      <div className="team-sw">
        {/* call a util function to determine strength/weakness */}
      </div>
    </div>
    <div className="gym-section">
      <div className="gym-header">
        {/* Include a funtion that ref generation and then uses buttons to determine which gym leader */}
      </div>
      <div className="gym-pokemon">
        {/* Call on current-gym to populate pokemon */}
      </div>
      <div className="gym-sw">
        {/* use a function to determine strengths of current-gym.pokemon */}
      </div>
    </div>
    <div className="pokedex-section">
      <div className="pokedex-header">

      </div>
      <div className="pokedex-cards">

      </div>
    </div>
    </>
  );
}