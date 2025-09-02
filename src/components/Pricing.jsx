import React, { useState } from 'react';
import './Pricing.css';

function Pricing(props) {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <section className="pricing">
      <h2>Pricing Plans</h2>
      <div className="plans">
        {props.plans.map(plan => (
          <div
            key={plan.name}
            className={`plan ${selectedPlan === plan.name ? 'selected' : ''}`}
            onClick={() => setSelectedPlan(plan.name)}
          >
            <h3>{plan.name}</h3>
            <p>{plan.price}</p>
          </div>
        ))}
      </div>
      {selectedPlan && <p className="selected-plan-msg">You selected: {selectedPlan}</p>}
    </section>
  );
}

export default Pricing;
