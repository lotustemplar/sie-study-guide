const outline = [
  ["Knowledge of Capital Markets", "16%", "12", "Markets, issuers, regulators, economic basics"],
  ["Products and Their Risks", "44%", "33", "Stocks, bonds, funds, options, annuities, risks"],
  [
    "Trading, Customer Accounts and Prohibited Activities",
    "31%",
    "23",
    "Orders, settlement, account types, conduct rules",
  ],
  ["Regulatory Framework", "9%", "7", "SEC, FINRA, MSRB, SIPC, FDIC, records"],
];

const modules = [
  {
    id: "01",
    title: "Market Basics",
    weight: "MUST KNOW",
    focus: "Primary vs. secondary markets, broker vs. dealer, bid/ask/spread, issuers and investors.",
    trick: "Primary = company gets paid. Secondary = investors trade with each other.",
  },
  {
    id: "02",
    title: "Products & Risks",
    weight: "MUST KNOW",
    focus: "Common/preferred stock, funds, ETFs, REITs, DPPs, annuities, suitability-style product clues.",
    trick: "Product questions usually ask: income, growth, safety, liquidity, tax treatment, risk.",
  },
  {
    id: "03",
    title: "Bonds",
    weight: "MUST KNOW",
    focus: "Par, coupon, premium/discount, yields, duration, call risk, Treasury/muni/corporate bonds.",
    trick: "Rates UP = bond prices DOWN. Think seesaw.",
  },
  {
    id: "04",
    title: "Investment Companies",
    weight: "MUST KNOW",
    focus: "Mutual funds, ETFs, open-end vs. closed-end, NAV, sales charges, breakpoints.",
    trick: "Open-end fund shares are created/redeemed by the fund; closed-end shares trade like stocks.",
  },
  {
    id: "05",
    title: "Options",
    weight: "SHOULD KNOW",
    focus: "Calls, puts, rights, obligations, premium, strike, breakeven, max gain/loss.",
    trick: "Call UP. Put DOWN. Buyers have rights; sellers have obligations.",
  },
  {
    id: "06",
    title: "Trading & Orders",
    weight: "MUST KNOW",
    focus: "Market, limit, stop, stop-limit, long/short, settlement, clearing, margin basics.",
    trick: "Limit controls price. Stop triggers an order.",
  },
  {
    id: "07",
    title: "Customer Accounts",
    weight: "MUST KNOW",
    focus: "Cash, margin, joint, custodial, trust, retirement, discretionary authorization.",
    trick: "Control asks: who owns it, who can trade it, who must approve it?",
  },
  {
    id: "08",
    title: "Regulation & Conduct",
    weight: "MUST KNOW",
    focus: "SEC, FINRA, Fed, MSRB, SIPC, FDIC, AML, U4, gifts, outside business, prohibited practices.",
    trick: "SEC = law/regulator. FINRA = broker-dealer SRO. SIPC = brokerage insolvency protection.",
  },
];

const traps = [
  ["Broker vs. dealer", "Broker acts as agent. Dealer acts as principal."],
  ["Bid vs. ask", "Bid is what buyers bid. Ask is what sellers ask."],
  ["Market vs. limit", "Market seeks execution. Limit controls price."],
  ["Stop vs. stop-limit", "Stop becomes market. Stop-limit becomes limit."],
  ["Current yield vs. YTM", "Current yield uses annual interest/current price; YTM includes total return to maturity."],
  ["SIPC vs. FDIC", "SIPC protects brokerage customers if firm fails; FDIC protects bank deposits."],
  ["Mutual fund vs. ETF", "Mutual fund priced once at NAV; ETF trades intraday."],
  ["Buyer vs. writer", "Option buyers have rights; writers have obligations."],
];

const formulaCards = [
  ["Current Yield", "Annual interest ÷ current market price", "$50 interest ÷ $1,000 price = 5%"],
  ["Stock dividend value", "Shares owned × dividend per share", "100 shares × $2 = $200"],
  ["Options breakeven", "Call: strike + premium. Put: strike − premium.", "50 call + 3 premium = 53 breakeven"],
  ["Bond interest", "Par value × coupon rate", "$1,000 × 6% = $60/year"],
];

const weeks = [
  ["Week 1", "Market structure, capital markets, regulators, basic product map", "25–40/day"],
  ["Week 2", "Stocks, bonds, yields, risk language, product comparisons", "35–50/day"],
  ["Week 3", "Funds, ETFs, options framework, accounts", "40–60/day"],
  ["Week 4", "Trading, orders, prohibited practices, AML, numbers/timelines", "50–75/day"],
  ["Week 5", "Mixed quizzes, final cram sheets, weak-area repair, mock exams", "75+ mixed/day"],
];

const flashcards = [
  ["What is the most heavily tested SIE section?", "Products and Their Risks: 44%, or 33 scored questions."],
  ["When rates rise, what usually happens to existing bond prices?", "They fall. Rates up = bonds down."],
  ["Who receives money in a primary market transaction?", "The issuer/company."],
  ["What does a call buyer want?", "The stock to rise above strike plus premium."],
  ["What is a fiduciary-like red flag on SIE conduct questions?", "Unauthorized trading, churning, unsuitable activity, or conflicts not disclosed."],
  ["Does guessing hurt you on the SIE?", "No. There is no penalty for guessing, so answer every question."],
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="eyebrow">FINRA SIE • dark-mode study system</div>
        <h1>Pass-first SIE study guide, built for recall under test pressure.</h1>
        <p>
          A high-contrast, low-glare study hub organized around the current FINRA SIE outline:
          heavier practice on products, risks, trading, accounts, and prohibited activities.
        </p>
        <div className="heroActions">
          <a href="#study-plan">Start the 5-week plan</a>
          <a href="#quick-cards" className="secondary">
            Drill flashcards
          </a>
        </div>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <span>Current exam map</span>
          <h2>Study time should follow the scored-question weights.</h2>
        </div>
        <div className="outlineGrid">
          {outline.map(([name, pct, items, note]) => (
            <article className="outlineCard" key={name}>
              <div className="big">{pct}</div>
              <h3>{name}</h3>
              <p>{items} scored questions • {note}</p>
            </article>
          ))}
        </div>
        <p className="source">
          Source checked: FINRA SIE exam page and FINRA SIE Content Outline, © 2024. The live FINRA page lists
          75 scored multiple-choice questions, 10 unscored pretest questions, 1 hour 45 minutes, and a 70 passing score.
        </p>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <span>Modules</span>
          <h2>Dark, scannable modules with “what FINRA wants” front and center.</h2>
        </div>
        <div className="moduleGrid">
          {modules.map((module) => (
            <article className="module" key={module.id}>
              <div className="moduleTop">
                <span>{module.id}</span>
                <strong>{module.weight}</strong>
              </div>
              <h3>{module.title}</h3>
              <p>{module.focus}</p>
              <div className="memory">Memory hook: {module.trick}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="split">
        <article className="panel">
          <div className="sectionTitle">
            <span>Bonds</span>
            <h2>The bond seesaw</h2>
          </div>
          <div className="seesaw">
            <div>Rates ↑</div>
            <div className="bar" />
            <div>Prices ↓</div>
          </div>
          <p>
            Simple version: if new bonds pay more interest, older lower-coupon bonds become less attractive,
            so their prices usually fall. Reverse it when rates fall.
          </p>
          <div className="examTrap">EXAM TRAP: Don’t confuse coupon rate with current yield. Coupon uses par; current yield uses market price.</div>
        </article>

        <article className="panel">
          <div className="sectionTitle">
            <span>Options</span>
            <h2>Four-position master framework</h2>
          </div>
          <table>
            <thead>
              <tr><th>Position</th><th>Bias</th><th>Investor has</th><th>Breakeven</th></tr>
            </thead>
            <tbody>
              <tr><td>Buy call</td><td>Bullish</td><td>Right to buy</td><td>Strike + premium</td></tr>
              <tr><td>Sell call</td><td>Bearish/neutral</td><td>Obligation to sell</td><td>Strike + premium</td></tr>
              <tr><td>Buy put</td><td>Bearish</td><td>Right to sell</td><td>Strike − premium</td></tr>
              <tr><td>Sell put</td><td>Bullish/neutral</td><td>Obligation to buy</td><td>Strike − premium</td></tr>
            </tbody>
          </table>
        </article>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <span>Formulas</span>
          <h2>SIE formulas you actually need to recognize quickly.</h2>
        </div>
        <div className="formulaGrid">
          {formulaCards.map(([name, formula, example]) => (
            <article className="formula" key={name}>
              <h3>{name}</h3>
              <code>{formula}</code>
              <p>{example}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <span>Exam traps</span>
          <h2>High-yield confusions FINRA likes to test.</h2>
        </div>
        <div className="trapList">
          {traps.map(([trap, fix]) => (
            <div className="trap" key={trap}>
              <strong>{trap}</strong>
              <span>{fix}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel" id="study-plan">
        <div className="sectionTitle">
          <span>5-week schedule</span>
          <h2>1.5–2 hours per day, with spaced repetition baked in.</h2>
        </div>
        <div className="timeline">
          {weeks.map(([week, learn, questions]) => (
            <article key={week}>
              <h3>{week}</h3>
              <p><b>Learn:</b> {learn}</p>
              <p><b>Questions:</b> {questions}</p>
              <p><b>Review:</b> Re-drill missed flashcards from all earlier weeks.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel" id="quick-cards">
        <div className="sectionTitle">
          <span>Stop — answer without looking</span>
          <h2>Quick active-recall cards</h2>
        </div>
        <div className="cards">
          {flashcards.map(([front, back]) => (
            <details key={front}>
              <summary>{front}</summary>
              <p>{back}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
