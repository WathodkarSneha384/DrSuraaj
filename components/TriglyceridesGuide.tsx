const ranges = [
  { value: "< 150", label: "Normal", tone: "ok" },
  { value: "150 – 199", label: "Borderline high", tone: "border" },
  { value: "200 – 499", label: "High", tone: "high" },
  { value: "500 – 999", label: "Severe (very high)", tone: "severe" },
  { value: "≥ 1,000", label: "Very severe (major risk)", tone: "critical" },
] as const;

export default function TriglyceridesGuide() {
  return (
    <figure className="tg" aria-label="Triglycerides at a glance">
      <figcaption className="tg-kicker">At a glance</figcaption>

      <div className="tg-top">
        <article className="tg-card">
          <h3>Where they come from</h3>
          <div className="tg-flow">
            <div className="tg-path">
              <div className="tg-node">
                <b>Dietary fat &amp; refined carbs</b>
                <span>e.g. sugar, white flour</span>
              </div>
              <span className="tg-arrow" aria-hidden="true" />
              <div className="tg-node accent">
                <b>Chylomicron</b>
                <span>Carries dietary triglycerides from the gut</span>
              </div>
            </div>
            <div className="tg-path">
              <div className="tg-node">
                <b>Liver</b>
                <span>Makes triglycerides, especially when carbs and sugar are high</span>
              </div>
              <span className="tg-arrow" aria-hidden="true" />
              <div className="tg-node accent">
                <b>VLDL</b>
                <span>Liver-made triglyceride-rich particle</span>
              </div>
            </div>
          </div>
          <div className="tg-stream">
            <b>Triglyceride-rich lipoproteins</b>
            <span>In the bloodstream</span>
          </div>
          <div className="tg-store">
            <b>Adipose (fat tissue)</b>
            <span>Stores excess triglycerides as body fat</span>
          </div>
        </article>

        <article className="tg-card tg-insulin">
          <h3>Insulin resistance</h3>
          <ol className="tg-chain">
            <li>
              <b>Adipose tissue</b>
              <span>Releases more free fatty acids to the liver</span>
            </li>
            <li>
              <b>Liver</b>
              <span>↑ VLDL — produces more triglycerides</span>
            </li>
          </ol>
          <ul className="tg-checks">
            <li>Common in abdominal obesity</li>
            <li>A key driver of high triglycerides</li>
          </ul>
        </article>
      </div>

      <div className="tg-mid">
        <article className="tg-card">
          <h3>Metabolic connections</h3>
          <ul className="tg-links">
            <li>
              <b>Abdominal obesity</b>
              <span>Higher triglycerides, higher metabolic risk</span>
            </li>
            <li>
              <b>Type 2 diabetes</b>
              <span>Often seen with high triglycerides and insulin resistance</span>
            </li>
            <li>
              <b>Fatty liver (MASLD)</b>
              <span>Excess fat in the liver is commonly linked with high triglycerides</span>
            </li>
          </ul>
        </article>

        <article className="tg-card tg-numbers">
          <h3>Know your numbers</h3>
          <div className="tg-table-wrap">
            <table>
              <caption>Fasting triglycerides</caption>
              <thead>
                <tr>
                  <th scope="col">mg/dL</th>
                  <th scope="col">Category</th>
                </tr>
              </thead>
              <tbody>
                {ranges.map((row) => (
                  <tr key={row.value} className={`tg-${row.tone}`}>
                    <td>{row.value}</td>
                    <td>{row.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="tg-card tg-risk">
          <h3>Why very high levels matter</h3>
          <div className="tg-warn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 2 20h20L12 3z" />
              <path d="M12 9v5" />
              <path d="M12 17h.01" />
            </svg>
            <b>Risk of acute pancreatitis</b>
            <p>The risk rises significantly when triglycerides are ≥ 1,000 mg/dL.</p>
          </div>
        </article>
      </div>

      <article className="tg-card tg-helps">
        <h3>What helps</h3>
        <ul>
          <li>
            <b>Less added sugar and refined carbohydrates</b>
            <span>Sweets, sugary drinks, maida, white rice</span>
          </li>
          <li>
            <b>Weight management</b>
            <span>Even a modest weight loss can help lower triglycerides</span>
          </li>
          <li>
            <b>Regular physical activity</b>
            <span>Brisk walking, running, cycling, or resistance training</span>
          </li>
          <li>
            <b>Avoid alcohol</b>
            <span>Especially when triglycerides are elevated or severely high</span>
          </li>
          <li>
            <b>Clinician-guided treatment</b>
            <span>If levels stay high, or you also have diabetes, fatty liver or heart disease</span>
          </li>
        </ul>
      </article>

      <aside className="tg-caution" role="note">
        <b>Caution.</b> Triglycerides ≥ 500 mg/dL need prompt medical assessment. Levels ≥ 1,000 mg/dL need urgent, intensive management.
      </aside>
    </figure>
  );
}
