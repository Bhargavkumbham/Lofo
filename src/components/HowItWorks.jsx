import React from 'react';
import './HowItWorks.css';  
function HowItWorks(props) {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <ol>
        {props.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
export default HowItWorks;