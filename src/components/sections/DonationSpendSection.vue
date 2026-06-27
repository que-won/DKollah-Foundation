<template>
  <section class="spend-section" aria-labelledby="spend-title">
    <div class="container spend-section__inner">
      <div class="spend-section__rule" aria-hidden="true"></div>
      <h2 id="spend-title">For every $1 you donate we spend</h2>

      <div class="spend-panel">
        <div class="spend-panel__chart">
          <div class="donut-chart" aria-label="96 percent programmes, 4 percent fundraising and supporting costs">
            <span class="donut-chart__minor">4%</span>
            <span class="donut-chart__major">96%</span>
          </div>

          <div class="spend-legend" aria-hidden="true">
            <p>
              <span class="spend-legend__swatch spend-legend__swatch--red"></span>
              <strong>96%</strong> Programmes
            </p>
            <p>
              <span class="spend-legend__swatch spend-legend__swatch--gold"></span>
              <strong>4%</strong> Fundraising and supporting costs
            </p>
          </div>
        </div>

        <div class="spend-panel__cta">
          <p>
            The DKollah Foundation stands side by side with children and
            families facing the toughest moments. Your donations make this
            support possible.
          </p>
          <a href="#donation-form">Donate now <span aria-hidden="true">›</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.spend-section {
  padding: clamp(2rem, 5vw, 4rem) 0;
  background: #ffffff;
  color: #262626;
}

.spend-section__inner {
  width: min(1180px, calc(100% - 2rem));
  margin-right: auto;
  margin-left: auto;
}

.spend-section__rule {
  width: 47px;
  height: 4px;
  margin-bottom: 0.55rem;
  background: #e12a20;
}

.spend-section h2 {
  margin: 0 0 1.15rem;
  color: #262626;
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 950;
  line-height: 1.05;
  text-transform: uppercase;
}

.spend-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(340px, 1fr);
  min-height: 364px;
}

.spend-panel__chart {
  display: grid;
  grid-template-columns: minmax(230px, 300px) minmax(160px, 1fr);
  gap: 1.2rem;
  align-items: center;
  justify-content: center;
  padding: clamp(1.4rem, 4vw, 2rem);
  background: #f0efec;
}

.donut-chart {
  position: relative;
  width: min(260px, 68vw);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle at center, #f0efec 0 31%, transparent 32%),
    conic-gradient(from -17deg, #f4ae00 0deg 14.4deg, transparent 14.4deg 18deg, #e12a20 18deg 360deg);
  box-shadow: inset 0 0 0 3px #ffffff;
}

.donut-chart::before {
  position: absolute;
  inset: 29%;
  border-radius: 50%;
  background: #f0efec;
  content: "";
  box-shadow: 0 0 0 2px #ffffff;
}

.donut-chart::after {
  position: absolute;
  top: 0;
  left: 28%;
  width: 16%;
  height: 36%;
  border: 3px solid #ffffff;
  border-radius: 8px;
  background: #f4ae00;
  content: "";
  transform: rotate(-14deg);
  transform-origin: bottom center;
}

.donut-chart__minor,
.donut-chart__major {
  position: absolute;
  z-index: 1;
  color: #ffffff;
  font-weight: 950;
  line-height: 1;
}

.donut-chart__minor {
  top: 28%;
  left: 30%;
  font-size: 0.95rem;
  transform: rotate(-14deg);
}

.donut-chart__major {
  bottom: 12%;
  left: 50%;
  font-size: 1.1rem;
  transform: translateX(-50%);
}

.spend-legend {
  display: grid;
  gap: 0.6rem;
  justify-self: start;
  max-width: 230px;
}

.spend-legend p {
  display: grid;
  grid-template-columns: 16px 1fr;
  gap: 0.45rem;
  align-items: start;
  margin: 0;
  color: #262626;
  font-size: 0.98rem;
  font-weight: 950;
  line-height: 1.1;
  text-transform: uppercase;
}

.spend-legend strong {
  margin-right: 0.2rem;
}

.spend-legend__swatch {
  width: 16px;
  height: 16px;
  border-radius: 3px;
}

.spend-legend__swatch--red {
  background: #e12a20;
}

.spend-legend__swatch--gold {
  background: #f4ae00;
}

.spend-panel__cta {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 1.3rem;
  padding: clamp(2rem, 5vw, 3.5rem);
  background: #e12a20;
  color: #ffffff;
  text-align: center;
}

.spend-panel__cta p {
  max-width: 500px;
  margin: 0;
  font-size: clamp(1.15rem, 2.5vw, 1.55rem);
  font-weight: 750;
  line-height: 1.4;
}

.spend-panel__cta a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 41px;
  padding: 0 1.25rem;
  border: 1px solid #ffffff;
  border-radius: 4px;
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 950;
  text-decoration: none;
  text-transform: uppercase;
}

.spend-panel__cta a:hover {
  background: #ffffff;
  color: #e12a20;
}

.spend-panel__cta span {
  margin-left: 0.65rem;
  font-size: 1.9rem;
  line-height: 0;
}

@media (max-width: 900px) {
  .spend-panel {
    grid-template-columns: 1fr;
  }

  .spend-panel__chart {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .spend-legend {
    justify-self: center;
  }
}

@media (max-width: 440px) {
  .spend-panel__chart {
    padding-right: 1rem;
    padding-left: 1rem;
  }

  .donut-chart {
    width: min(230px, 76vw);
  }
}
</style>
