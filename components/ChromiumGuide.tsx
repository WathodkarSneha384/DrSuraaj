const foods = ["Broccoli", "Whole grains", "Eggs", "Fish", "Lean meat", "Nuts"] as const;

export default function ChromiumGuide() {
  return (
    <figure className="cr" aria-label="Chromium picolinate at a glance">
      <figcaption className="cr-kicker">At a glance</figcaption>

      <div className="cr-card">
        <h3>Insulin signaling</h3>
        <ul className="cr-checks">
          <li>May support insulin action and glucose uptake into cells</li>
          <li>Proposed to enhance insulin signaling. The mechanism is not fully understood</li>
        </ul>
      </div>

      <div className="cr-path" aria-label="How insulin moves glucose into a cell">
        <div className="cr-step">
          <b>Insulin</b>
          <span>Binds the insulin receptor</span>
        </div>
        <span className="cr-arrow" aria-hidden="true" />
        <div className="cr-step">
          <b>Glucose from the blood</b>
          <span>Moves into the cell for energy</span>
        </div>
        <div className="cr-form">
          <b>Chromium picolinate</b>
          <span>A supplemental form of chromium, absorbed better than standard chromium</span>
        </div>
      </div>

      <div className="cr-pair">
        <div className="cr-card">
          <h3>Type 2 diabetes</h3>
          <ul className="cr-checks">
            <li>Research shows inconsistent and modest improvements in blood sugar control, such as fasting glucose and HbA1c</li>
            <li>Not a replacement for diabetes medicines or a healthy lifestyle</li>
          </ul>
        </div>
        <div className="cr-card">
          <h3>PCOS</h3>
          <ul className="cr-checks">
            <li>Some studies show improvements in insulin resistance and metabolic markers in PCOS</li>
            <li>The evidence is promising, and still uncertain</li>
          </ul>
        </div>
      </div>

      <div className="cr-card">
        <h3>Weight and cravings</h3>
        <ul className="cr-checks">
          <li>May help reduce cravings in some people, for example sweets or refined carbohydrates</li>
          <li>Any weight-loss effect is very small</li>
          <li>Not a fat burner</li>
        </ul>
      </div>

      <div className="cr-card">
        <h3>Dietary sources of chromium</h3>
        <ul className="cr-foods">
          {foods.map((food) => (
            <li key={food}>{food}</li>
          ))}
        </ul>
      </div>

      <div className="cr-card">
        <h3>Key takeaways</h3>
        <ul className="cr-checks">
          <li>May support metabolic health, especially when insulin resistance is present</li>
          <li>Results vary. Benefits, if any, are usually modest</li>
        </ul>
      </div>

      <aside className="cr-caution" role="note">
        <b>Caution.</b> May interact with diabetes medicines and levothyroxine. Take extra care if you have kidney or liver disease.
      </aside>
    </figure>
  );
}
