const foods = ["Fish", "Chicken", "Peanuts", "Mushrooms", "Whole grains"] as const;

const lipids = [
  { name: "HDL", change: "Increases" },
  { name: "LDL", change: "Decreases" },
  { name: "Triglycerides", change: "Decreases" },
] as const;

const related = [
  ["Pellagra", "A deficiency illness"],
  ["Hartnup disease", "Can contribute to deficiency"],
  ["Carcinoid syndrome", "Can contribute to deficiency"],
  ["NAXE / NAXD", "Nicotinamide is explored in these rare metabolic disorders"],
] as const;

export default function NiacinGuide() {
  return (
    <figure className="ni" aria-label="Niacin, vitamin B3, at a glance">
      <figcaption className="ni-kicker">At a glance</figcaption>

      <div className="ni-card ni-nad">
        <b>NAD / NADP</b>
        <span>The forms of vitamin B3 that cells use for energy and repair</span>
      </div>

      <div className="ni-pair">
        <div className="ni-card">
          <h3>Cellular energy</h3>
          <ul className="ni-checks">
            <li>Energy production</li>
            <li>Metabolic reactions</li>
            <li>Antioxidant defence</li>
          </ul>
        </div>
        <div className="ni-card">
          <h3>DNA repair</h3>
          <ul className="ni-checks">
            <li>Supports DNA repair</li>
            <li>Maintains cell health</li>
          </ul>
        </div>
      </div>

      <div className="ni-card">
        <h3>Lipid metabolism</h3>
        <ul className="ni-lipids">
          {lipids.map((item) => (
            <li key={item.name}>
              <b>{item.name}</b>
              <span>{item.change}</span>
            </li>
          ))}
        </ul>
        <p>These shifts still need a physician’s judgement. They are not a reason to self-treat cholesterol.</p>
      </div>

      <div className="ni-card">
        <h3>Food sources</h3>
        <ul className="ni-foods">
          {foods.map((food) => (
            <li key={food}>{food}</li>
          ))}
        </ul>
      </div>

      <div className="ni-card">
        <h3>When niacin metabolism is disturbed</h3>
        <ul className="ni-related">
          {related.map(([name, note]) => (
            <li key={name}>
              <b>{name}</b>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>

      <aside className="ni-supervised" role="note">
        <b>Physician-supervised use.</b> High-dose niacin and NAD precursors are medical decisions, not a supplement to start on your own.
      </aside>
    </figure>
  );
}
