function Statistiques({ etudiants }) {
  const total = etudiants.length;

  const ages = etudiants.map((e) => e.age);
  const ageMoyen =
    total > 0
      ? (etudiants.reduce((somme, e) => somme + e.age, 0) / total)
          .toFixed(1)
          .replace(".", ",")
      : "0";
  const ageMax = total > 0 ? Math.max(...ages) : 0;
  const ageMin = total > 0 ? Math.min(...ages) : 0;

  const nbDAI = etudiants.filter((e) => e.filiere === "DAI").length;
  const nbDS = etudiants.filter((e) => e.filiere === "DS").length;

  const pctDAI = total > 0 ? (nbDAI / total) * 100 : 0;
  const pctDS = total > 0 ? (nbDS / total) * 100 : 0;

  const formatPct = (val) => val.toFixed(1).replace(".", ",");

  const agesUniques = [...new Set(ages)].sort((a, b) => a - b);
  const repartitionAges = agesUniques.map((age) => ({
    age,
    effectif: etudiants.filter((e) => e.age === age).length,
  }));
  const maxEffectifAge =
    repartitionAges.length > 0
      ? Math.max(...repartitionAges.map((item) => item.effectif))
      : 1;

  const donutBackground =
    total > 0
      ? `conic-gradient(#2563eb 0% ${pctDAI}%, #7c3aed ${pctDAI}% 100%)`
      : "#e2e8f0";

  return (
    <div className="stats-page">
      <section className="cards-grid">
        <div className="stat-card">
          <div className="stat-icon icon-blue">👥</div>
          <div>
            <div className="stat-value">{total}</div>
            <div className="stat-label">Total</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon icon-orange">🎂</div>
          <div>
            <div className="stat-value">{ageMoyen}</div>
            <div className="stat-label">Âge moyen</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon icon-green">⬆️</div>
          <div>
            <div className="stat-value">{ageMax}</div>
            <div className="stat-label">Âge maximum</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon icon-purple">⬇️</div>
          <div>
            <div className="stat-value">{ageMin}</div>
            <div className="stat-label">Âge minimum</div>
          </div>
        </div>
      </section>

      <section className="stats-middle-grid">
        <div className="panel">
          <div className="panel-header">
            <h3>📊 Répartition par filière</h3>
          </div>

          <div className="donut-wrapper">
            <div
              className="donut-chart"
              style={{ background: donutBackground }}
            >
              <div className="donut-center">{total}</div>
            </div>

            <div className="donut-legend">
              <div className="legend-item">
                <span className="legend-dot dot-dai"></span>
                <span>
                  DAI — {nbDAI} ({formatPct(pctDAI)} %)
                </span>
              </div>
              <div className="legend-item">
                <span className="legend-dot dot-ds"></span>
                <span>
                  DS — {nbDS} ({formatPct(pctDS)} %)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>📈 Nombre d'étudiants par filière</h3>
          </div>

          <div className="filiere-bars">
            <div className="filiere-bar-row">
              <span className="filiere-name">DAI</span>
              <div className="progress-track">
                <div
                  className="progress-fill fill-dai"
                  style={{ width: `${pctDAI}%` }}
                >
                  {nbDAI > 0 && <span>{nbDAI}</span>}
                </div>
              </div>
            </div>

            <div className="filiere-bar-row">
              <span className="filiere-name">DS</span>
              <div className="progress-track">
                <div
                  className="progress-fill fill-ds"
                  style={{ width: `${pctDS}%` }}
                >
                  {nbDS > 0 && <span>{nbDS}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h3>🎂 Répartition par âge</h3>
        </div>

        {repartitionAges.length === 0 ? (
          <p className="empty-text">Aucune donnée d'âge disponible.</p>
        ) : (
          <div className="histogram">
            {repartitionAges.map((item) => {
              const hauteurPct = (item.effectif / maxEffectifAge) * 100;
              return (
                <div key={item.age} className="histogram-col">
                  <div className="histogram-bar-area">
                    <div
                      className="histogram-bar"
                      style={{ height: `${hauteurPct}%` }}
                    ></div>
                  </div>
                  <div className="histogram-label">
                    {item.age} ans ({item.effectif})
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Statistiques;
