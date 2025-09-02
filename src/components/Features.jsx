import React from 'react';
import './Features.css';    
function Features(props) {
  return (
    <section className="features">
      <h2>Features</h2>
      <ul>
        {props.features.map(feature => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </section>
  );
}
export default Features;