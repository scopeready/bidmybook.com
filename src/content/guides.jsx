import React from 'react'
import { Link } from 'react-router-dom'

// Long-form guides. Each one leads with a direct answer, cites its sources and
// carries a review date. Keep claims conservative: these get quoted.

const SRC = {
  newHorizons: ['New Horizons Marketing, "It\'s Time to Sell Your Insurance Business. What\'s It Worth?" (2020)', 'https://blog.newhorizonsmktg.com/its-time-to-sell-your-insurance-business-whats-it-worth3519'],
  spark: ['Spark Advisors, "Purchasing or Selling a Book of Business" (December 2025)', 'https://help.sparkadvisors.com/en/articles/12012298-purchasing-or-selling-a-book-of-business'],
  calbroker: ['California Broker Magazine, "What Is My Book of Business Worth?" (2023)', 'https://www.calbrokermag.com/more/what-is-my-book-of-business-worth/'],
  gordon: ['Gordon Marketing, "How Do You Sell Your Medicare Block of Business?" (2018)', 'https://www.gordonmarketing.com/how-do-you-sell-your-medicare-block-of-business/'],
  tma: ['The Marketing Alliance, "Life Insurance Agency Valuation"', 'https://themarketingallianceinc.com/life-insurance-agency-valuation.php'],
  ij: ['Insurance Journal, agency valuation feature (July 21, 2025)', 'https://www.insurancejournal.com/magazines/mag-features/2025/07/21/832139.htm'],
  cfr2274: ['42 CFR 422.2274, agent, broker and other third-party requirements (eCFR)', 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-V/section-422.2274'],
  cfr2264: ['42 CFR 422.2264, beneficiary contact (eCFR)', 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-V/section-422.2264'],
  hipaa: ['45 CFR 164.502, uses and disclosures of protected health information (eCFR)', 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502'],
  cms2027: ['CMS memo, "Contract Year 2027 Agent and Broker Compensation Rates" (June 1, 2026; copy hosted by NAIFA)', 'https://advocacy.naifa.org/hubfs/CMS%20memo.6.5.pdf'],
  ritter: ['Ritter Insurance Marketing, 2027 maximum broker commissions for Medicare Advantage and Part D', 'https://medicareful.ritterim.com/blog/2027-maximum-broker-commissions-for-medicare-advantage-and-medicare-part-d'],
  fr2028: ['CMS, Contract Year 2028 proposed rule, CMS-4214-P2, 91 FR 76314 (November 25, 2026)', 'https://www.govinfo.gov/content/pkg/FR-2026-11-25/html/2026-23960.htm'],
  fr2027: ['CMS, Contract Year 2027 final rule, 91 FR 17384 (April 6, 2026)', 'https://www.govinfo.gov/content/pkg/FR-2026-04-06/html/2026-06600.htm'],
  aetna2027: ['Medical Daily, "Aetna Will Not Pay Brokers on 123 Medicare Advantage Plans in 33 States for Next Year" (August 19, 2026)', 'https://www.medicaldaily.com/aetna-medicare-advantage-broker-commission-freeze-2027-477523'],
  milly: ['Milly Books, fees for sellers and buyers (read December 2026)', 'https://www.millybooks.com/about'],
  mbe: ['Medicare Book Exchange, pricing (read December 2026)', 'https://www.medicarebookexchange.com/pricing'],
  ijads: ['Insurance Journal, Agencies for Sale classifieds (read December 2026)', 'https://www.insurancejournal.com/agencies-for-sale/'],
  bbsFees: ['BizBuySell, "Business Broker Fees"', 'https://www.bizbuysell.com/learning-center/article/business-broker-fees/'],
  nhBuy: ['New Horizons Marketing, "Sell Your Book of Business"', 'https://www.newhorizonsmktg.com/sell-your-book-of-business'],
  ib2028: ['Insurance Business, "CMS moves to drop Medicare Advantage broker pay caps for 2028" (November 2026)', 'https://www.insurancebusinessmag.com/us/news/benefits/cms-moves-to-drop-medicare-advantage-broker-pay-caps-for-2028-599238.aspx'],
}

const A = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>

export const GUIDES = [
  // ───────────────────────────────────────────────────────────────
  {
    slug: 'medicare-book-of-business-valuation',
    title: 'What Is a Medicare Book of Business Worth?',
    short: 'Valuation multiples',
    description: 'Medicare books of business are usually priced at 1.5 to 2.5 times annual renewals. See published ranges by product line and what moves the multiple.',
    updated: '2026-12-31',
    answer: 'Most Medicare books of business sell for between 1.5 and 2.5 times annual renewal commissions. A book that earns $100,000 a year in renewals would typically be priced between $150,000 and $250,000. All-cash offers tend to land at the low end of that range, and offers paid over several years or tied to retention at the high end.',
    sources: ['newHorizons', 'spark', 'calbroker', 'gordon', 'tma', 'ij', 'cfr2274', 'cms2027', 'ritter', 'fr2028', 'ib2028', 'aetna2027'],
    faqs: [
      { q: 'What multiple do Medicare books of business sell for?', a: 'Published estimates from FMOs and advisors mostly fall between 1.5 and 2.5 times annual renewal commissions. Older sources quote 1 to 1.5 times, and deals paid over five years have been reported at 2.5 times or more.' },
      { q: 'Is the multiple applied to revenue or to renewals?', a: 'For Medicare and life books it is normally applied to annual renewal commissions, because first-year commissions and bonuses do not repeat. P&C agencies are usually quoted as a multiple of total annual commission revenue. Always confirm which figure a buyer is using.' },
      { q: 'Are Medicare Supplement books worth more than Medicare Advantage books?', a: 'Not consistently. Supplement clients switch less, but many carriers reduce the commission after year six to ten. Medicare Advantage renewals last as long as the member stays enrolled, but members can switch every year. Buyers look at each book\'s own retention record.' },
    ],
    body: () => (
      <>
        <h2>Published multiples by product line</h2>
        <p>Private sale prices are almost never disclosed, so nobody has a complete record of what books sell for. What exists are ranges published by FMOs, advisors and trade magazines.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns">
          <table className="val-table">
            <thead><tr><th>Product line</th><th>Typical multiple</th><th>Applied to</th><th>Source</th></tr></thead>
            <tbody>
              <tr><td>Medicare (MA and Supplement)</td><td className="highlight">1.5× to 2.5×</td><td>Annual commissions</td><td><A href={SRC.newHorizons[1]}>New Horizons</A>: 1.5 to 2× for a lump sum, 2.5× or more when paid as earned</td></tr>
              <tr><td>Medicare, recurring revenue</td><td className="highlight">2× to 2.5×</td><td>Recurring revenue</td><td><A href={SRC.spark[1]}>Spark Advisors</A>: books heavy in dual-eligible members nearer 1.5 to 2×</td></tr>
              <tr><td>Medicare, paid over five years</td><td className="highlight">About 2.5×</td><td>Annual commissions</td><td><A href={SRC.calbroker[1]}>California Broker</A>: 3× described as above the usual upper end</td></tr>
              <tr><td>Life insurance</td><td className="highlight">1× to 2.5×</td><td>Trailing renewals</td><td><A href={SRC.tma[1]}>The Marketing Alliance</A></td></tr>
              <tr><td>P&amp;C agency</td><td className="highlight">1.5× to 3×</td><td>Annual commission revenue</td><td><A href={SRC.ij[1]}>Insurance Journal</A>: two times commission is usually a minimum</td></tr>
            </tbody>
          </table>
        </div>
        <p>An older estimate from <A href={SRC.gordon[1]}>Gordon Marketing</A> (2018) put Medicare blocks at 1 to 1.5 times. Treat that as the floor for a book with problems, not the norm.</p>

        <h2>A worked example</h2>
        <p>Take a Medicare Advantage book with $120,000 in annual renewals, 91% retention, an average client age of 70 and three carriers.</p>
        <ul>
          <li>At 1.5×, an all-cash offer would be about <strong>$180,000</strong>.</li>
          <li>At 2×, a typical blended offer would be about <strong>$240,000</strong>.</li>
          <li>At 2.5×, an offer paid over several years with an earn-out could total about <strong>$300,000</strong>.</li>
        </ul>
        <p>The same book produces three different headline prices depending on how and when the money is paid. That is why the structure matters as much as the multiple. See <Link to="/guides/lump-sum-vs-earn-out">lump sum compared with earn-out</Link>.</p>

        <h2>What moves the multiple</h2>
        <ul>
          <li><strong>Retention.</strong> The single biggest factor. Show it year by year from carrier reports. A book that keeps 92% of clients is worth much more than one that keeps 82%, because the income lasts longer.</li>
          <li><strong>Client age.</strong> A block with an average age of 68 has more years of renewals ahead than one averaging 78.</li>
          <li><strong>Carrier concentration.</strong> If one carrier is most of the book, one contract change or plan exit can hurt it badly. Three or more carriers with none above half is healthier.</li>
          <li><strong>Product mix.</strong> Medicare Advantage renewals continue while the member stays enrolled. Many Medicare Supplement contracts pay level commission for six to ten years and then drop. Books heavy in dual-eligible (D-SNP) members usually price lower because those members can change plans more often.</li>
          <li><strong>Transferability.</strong> A book is only worth what can be moved. If a carrier won't process an agent-of-record change, that block may have to be excluded or discounted.</li>
          <li><strong>Trend.</strong> Three years of flat or rising renewals supports a higher multiple than a declining line.</li>
          <li><strong>Seller transition.</strong> A seller who stays 60 to 90 days to introduce the buyer improves retention, and buyers pay for that.</li>
        </ul>

        <h2>Headline price and cash are different numbers</h2>
        <p>Every figure above is a published estimate or an asking price. There is no public record of closed sales, so nobody can say what books "sell for" with certainty. Two things follow.</p>
        <ul>
          <li><strong>The top of the range is usually paid over time.</strong> Offers of 2.5 times are typically paid out of the book's renewals over three to five years, and they shrink if clients leave. Cash at closing in the same sources runs closer to 1 to 2 times.</li>
          <li><strong>Supplement-only and dual-eligible books often price lower.</strong> Fewer figures are published for them, and <A href={SRC.spark[1]}>Spark Advisors</A> values dual-eligible books at 1.5 to 2 times.</li>
        </ul>
        <p>When you compare offers, compare what you will actually receive and when.</p>

        <h2>Why renewals are the right base</h2>
        <p>Buyers pay for income that repeats. For Medicare Advantage, CMS sets a maximum for agent compensation each year and renewal compensation is capped at half the initial amount. For 2027 the national maximum is $725 for an initial enrollment and $363 for a renewal, up from $694 and $347 in 2026, according to <A href={SRC.cms2027[1]}>the CMS rate memo</A> (<A href={SRC.ritter[1]}>Ritter's summary</A>). A book's renewal stream is therefore fairly predictable from its enrollment count and retention.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns"><table className="val-table">
          <thead><tr><th>2027 CMS maximums</th><th>Initial year</th><th>Renewal year</th></tr></thead>
          <tbody>
            <tr><td>Medicare Advantage, most states</td><td>$725</td><td>$363</td></tr>
            <tr><td>Connecticut, Pennsylvania, District of Columbia</td><td>$816</td><td>$408</td></tr>
            <tr><td>California, New Jersey</td><td>$902</td><td>$451</td></tr>
            <tr><td>Puerto Rico, U.S. Virgin Islands</td><td>$495</td><td>$248</td></tr>
            <tr><td>Stand-alone Part D (PDP)</td><td>$130</td><td>$65</td></tr>
          </tbody>
        </table></div>
        <p>These are ceilings, not what every plan pays. Carriers can pay less, and some now pay nothing on new enrollments in certain plans (see below).</p>
        <p>Carriers pay renewals only to an agent who is licensed, appointed and has completed the annual training and testing (<A href={SRC.cfr2274[1]}>42 CFR 422.2274</A>). A buyer who lets certifications lapse loses the income they bought.</p>

        <h2>The regulatory risk to price in</h2>
        <p>Medicare Advantage compensation rules are not settled, and two things are moving at once.</p>
        <p><strong>The caps may go.</strong> CMS's 2024 changes to agent compensation were vacated by a federal court in Texas on August 18, 2025, and the government did not appeal, so the older rules apply for 2027. Then on November 25, 2026 CMS <A href={SRC.fr2028[1]}>proposed</A> that, from the 2028 plan year, it would stop setting maximum initial and renewal compensation. Carriers would set their own rates, and CMS would deny only amounts well above what other plans report. Comments are due January 19, 2027 and the proposal is not final (<A href={SRC.ib2028[1]}>Insurance Business coverage</A>). If it is adopted, renewal pay would be set by carrier contract and could move in either direction.</p>
        <p><strong>Some plans have stopped paying on new enrollments.</strong> Aetna will pay no commission on new enrollments in 123 Medicare Advantage plans across 33 states for the 2027 plan year, <A href={SRC.aetna2027[1]}>according to Medical Daily</A>, and CMS notes in the proposed rule that more plans are choosing to pay $0. A book concentrated in plans like these has fewer ways to grow, and a buyer will ask whether renewals on existing members continue. Get each carrier's answer in writing.</p>
        <p>Until a final rule is published, neither side can be sure what renewals will look like after 2027. That uncertainty is one reason buyers favor earn-outs, and a reason for sellers to weigh a slightly lower cash price against a higher price that depends on future rules.</p>

        <h2>How to get your own number</h2>
        <ol>
          <li>Add up the last twelve months of renewal commissions from carrier statements. Leave out first-year commissions, bonuses and overrides that won't transfer.</li>
          <li>Calculate retention for each of the last three years.</li>
          <li>Run the figures through the <Link to="/valuation">valuation calculator</Link> for a range.</li>
          <li>Ask each carrier, in writing, whether and how it will transfer the block.</li>
          <li>Get more than one offer. A single offer tells you what one buyer will pay. Several tell you what the book is worth.</li>
        </ol>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'how-to-sell-a-medicare-book-of-business',
    title: 'How to Sell a Medicare Book of Business',
    short: 'Seller\'s guide',
    description: 'A step-by-step guide to selling a Medicare book of business: what to prepare, how to find buyers, what the purchase agreement covers and how transfers work.',
    updated: '2026-12-24',
    answer: 'To sell a Medicare book of business you confirm with each carrier that the block can be transferred, document your renewal income and retention, find licensed buyers, sign an NDA before sharing statements, agree a price and payment structure in an asset purchase agreement, and then file agent-of-record changes with each carrier. Most sellers stay involved for 60 to 90 days to hand over client relationships.',
    sources: ['spark', 'newHorizons', 'cfr2274', 'hipaa'],
    faqs: [
      { q: 'Can I sell my Medicare book of business?', a: 'Usually, yes. You are selling the right to future renewal commissions and the client relationships, and the buyer takes over as agent of record. Whether each block can move depends on the carrier and on your contract with your upline, so check both first.' },
      { q: 'Who buys Medicare books of business?', a: 'Other independent agents, local agencies building scale, and FMOs or their affiliated agencies. Each pays differently: individual buyers often need installment terms, while larger buyers may offer more cash.' },
      { q: 'How long does it take to sell a book?', a: 'Plan on a few weeks to prepare, several weeks of buyer conversations and diligence, and 30 to 90 days for carriers to process transfers. Avoid closing in the middle of the Annual Enrollment Period if you can.' },
    ],
    body: () => (
      <>
        <h2>1. Check what you are able to sell</h2>
        <p>Before you set a price, read your contracts. Two documents decide what can move:</p>
        <ul>
          <li><strong>Your carrier agreements.</strong> Carriers set their own rules for agent-of-record changes and block transfers. Some process them with a signed form from both agents, some require the buyer to sit under the same upline, and some don't allow transfers at all.</li>
          <li><strong>Your upline or FMO contract.</strong> Check whether your renewals are vested, whether you need a release to move the book, and whether the upline has a right of first refusal.</li>
        </ul>
        <p>Ask each carrier for its transfer policy in writing. A block that can't be transferred can't be sold, although it can sometimes be handled with a commission-assignment or servicing arrangement.</p>

        <h2>2. Document the book</h2>
        <p>Buyers pay more, and faster, for books they can verify. Pull together:</p>
        <ul>
          <li>Carrier-issued commission statements for the last 24 to 36 months</li>
          <li>A book-of-business or production report from each carrier portal</li>
          <li>Client counts by carrier, product and state</li>
          <li>Retention for each of the last three years</li>
          <li>Age distribution of clients, in aggregate</li>
        </ul>
        <p>Keep all of it free of client names. Aggregate numbers are enough for a buyer to make an offer.</p>

        <h2>3. Put a realistic price on it</h2>
        <p>Medicare books are generally priced at 1.5 to 2.5 times annual renewal commissions, and all-cash offers come in lower. Use the <Link to="/valuation">calculator</Link> for a starting range and read <Link to="/guides/medicare-book-of-business-valuation">how books are valued</Link>. Decide early whether you want cash at closing or the highest total price, because you rarely get both.</p>

        <h2>4. Find buyers without announcing your exit</h2>
        <p>You have five routes: an offer from your FMO, a direct sale to an agent you know, a broker, a marketplace listing, or a handover to a successor inside your own agency. They differ in price, effort and confidentiality. <Link to="/guides/ways-to-sell-your-book">Compare the options</Link>. Whichever you choose, try to hear from more than one buyer.</p>

        <h2>5. Sign an NDA before sharing documents</h2>
        <p>Share statements only after a mutual NDA is signed. Even then, hold back client-level data. Buyers can price a book from carrier reports and aggregates. Names, Medicare numbers and contact details stay with you until the purchase agreement is signed and the handover is permitted under your carrier contracts. See the <Link to="/guides/cms-hipaa-rules-book-of-business-sale">compliance guide</Link>.</p>

        <h2>6. Negotiate price and structure together</h2>
        <p>An offer has four parts: the total, the amount paid at closing, the schedule for the rest, and what happens if clients leave. A higher total with a retention-based earn-out can be worth less than a lower cash offer. <Link to="/guides/lump-sum-vs-earn-out">Compare deal structures</Link>.</p>

        <h2>7. Put it in an asset purchase agreement</h2>
        <p>Use an attorney who has handled agency or book sales. The agreement should cover:</p>
        <ul>
          <li>Exactly which policies and carriers are included</li>
          <li>Price, payment schedule and security for unpaid installments</li>
          <li>How the price adjusts for clients who leave or blocks that don't transfer</li>
          <li>Who bears chargebacks on business written before closing</li>
          <li>Your transition duties and how long they last</li>
          <li>Non-solicitation and non-compete terms</li>
          <li>Who is paid commissions that arrive during the transfer period</li>
        </ul>

        <h2>8. Transfer the book and introduce the buyer</h2>
        <p>The buyer files the transfer paperwork with each carrier, which commonly takes 30 to 90 days. Meanwhile you introduce the buyer to clients by letter and phone. The buyer must be licensed in each client's state, appointed with each carrier and current on certifications, or renewals will not be paid. Use the <Link to="/guides/carrier-transfer-checklist">carrier transfer checklist</Link>.</p>

        <h2>Timing</h2>
        <p>The quietest time to close is between the end of the Open Enrollment Period on March 31 and the run-up to the Annual Enrollment Period in October. A handover in the middle of AEP puts clients through a change of agent at the moment they are most likely to shop.</p>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'how-to-buy-a-book-of-business',
    title: 'How to Buy an Insurance Book of Business: Due Diligence Checklist',
    seoTitle: 'How to Buy a Book of Business: Due Diligence Checklist',
    short: 'Buyer\'s guide',
    description: 'What to verify before buying a Medicare or insurance book of business: commission statements, retention, carrier transfers, chargebacks and buyer protections.',
    updated: '2026-12-24',
    answer: 'Before buying a book of business, verify the renewal income against carrier-issued statements, check retention year by year, confirm in writing that each carrier will transfer the block to you, and tie part of the price to the clients who actually stay. The most common ways buyers lose money are paying for income that includes first-year commissions and buying blocks a carrier will not transfer.',
    sources: ['spark', 'cfr2274', 'newHorizons'],
    faqs: [
      { q: 'What should I ask for when buying a book of business?', a: 'Carrier-issued commission statements for 24 to 36 months, book-of-business reports from each carrier portal, retention by year, client counts by carrier and product, and the seller\'s carrier and upline contracts. Verify the statements against the reports.' },
      { q: 'How do buyers finance a book of business purchase?', a: 'Commonly through seller financing, where part of the price is paid in installments from the renewals. Some buyers use SBA loans or specialty lenders that finance insurance agency acquisitions. Lenders will want the same statements and retention history you do.' },
      { q: 'What is a fair price for a book of business?', a: 'For Medicare books, published estimates generally run from 1.5 to 2.5 times annual renewal commissions. Where a book falls in that range depends on retention, client age, carrier mix and how the price is paid.' },
    ],
    body: () => (
      <>
        <h2>Before you look at a single statement</h2>
        <p>Confirm that you can hold the business. To be paid Medicare Advantage renewals you must be licensed in each client's state, appointed with each carrier, and current on annual training and testing (<A href={SRC.cfr2274[1]}>42 CFR 422.2274</A>). Check appointments first. An appointment you can't get is a block you can't buy.</p>

        <h2>The due diligence checklist</h2>
        <h3>Income</h3>
        <ul>
          <li>Carrier-issued commission statements for the last 24 to 36 months, not a spreadsheet summary</li>
          <li>Renewals separated from first-year commissions, bonuses and overrides</li>
          <li>Commission schedule for each Medicare Supplement carrier, including when the rate steps down</li>
          <li>Any chargebacks in the last 24 months, and why</li>
        </ul>
        <h3>Clients</h3>
        <ul>
          <li>Client counts by carrier, product and state, from carrier portals</li>
          <li>Retention for each of the last three years</li>
          <li>Age distribution, in aggregate</li>
          <li>Share of dual-eligible and low-income-subsidy members, who can change plans more often</li>
          <li>How clients were acquired: referrals and long relationships hold better than purchased leads</li>
        </ul>
        <h3>Transferability</h3>
        <ul>
          <li>Written confirmation from each carrier of how it will transfer the block to you</li>
          <li>The seller's upline contract: vesting, release requirements, any right of first refusal</li>
          <li>Whether you need to be under the same upline or FMO</li>
        </ul>
        <h3>Compliance</h3>
        <ul>
          <li>Open complaints, carrier investigations or state actions</li>
          <li>Whether the seller's errors and omissions cover was continuous</li>
          <li>How client records are stored and how they will be handed over</li>
        </ul>

        <h2>Red flags</h2>
        <ul>
          <li>The seller will only provide summaries, not carrier statements</li>
          <li>Renewal income is falling and the seller can't say why</li>
          <li>Most of the book sits with one carrier or one plan</li>
          <li>A large share of clients enrolled in the last twelve months</li>
          <li>The seller won't agree to any price adjustment for clients who leave</li>
          <li>The seller wants to share client names before an NDA or a signed agreement</li>
        </ul>

        <h2>Terms that protect a buyer</h2>
        <ul>
          <li><strong>Retention adjustment.</strong> Part of the price is paid later, based on the clients still on the books at 12 or 24 months.</li>
          <li><strong>Transfer condition.</strong> You pay only for blocks the carrier has actually moved to you.</li>
          <li><strong>Chargeback clause.</strong> The seller bears chargebacks on business written before closing.</li>
          <li><strong>Transition services.</strong> The seller introduces you to clients and stays available for a set period.</li>
          <li><strong>Non-solicitation.</strong> The seller agrees not to move the same clients elsewhere.</li>
        </ul>
        <p>For how these fit together, see <Link to="/guides/lump-sum-vs-earn-out">lump sum compared with earn-out</Link>.</p>

        <h2>After closing</h2>
        <p>Retention in the first year decides whether the purchase pays off. Call or meet the largest clients in the first 30 days, send every client a joint introduction letter with the seller, and be visibly available before the next Annual Enrollment Period. The <Link to="/guides/carrier-transfer-checklist">transfer checklist</Link> covers the paperwork.</p>
        <p><Link to="/buyers">Register your buying criteria</Link> to hear about new listings first.</p>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'lump-sum-vs-earn-out',
    title: 'Lump Sum vs Earn-Out: How Book of Business Sales Are Paid',
    short: 'Deal structures',
    description: 'The three ways a book of business sale is paid: lump sum, installments and earn-out. How each affects price, risk and tax, with a side-by-side comparison.',
    updated: '2026-12-24',
    answer: 'A book of business is paid for in one of three ways: a lump sum at closing, fixed installments over two to five years, or an earn-out where part of the price depends on how many clients stay. Lump sums pay the lowest multiple because the buyer takes all the retention risk. Earn-outs pay the highest because the seller shares it.',
    sources: ['newHorizons', 'calbroker', 'spark'],
    faqs: [
      { q: 'What is an earn-out in a book of business sale?', a: 'An earn-out is a part of the purchase price that is paid after closing and depends on results, usually the share of clients or renewal income still in place after 12 to 36 months. If retention holds, the seller is paid in full. If clients leave, the payment falls.' },
      { q: 'Is a lump sum or an earn-out better for the seller?', a: 'A lump sum gives certainty and a clean exit at a lower price. An earn-out can pay more in total but depends on the buyer looking after the clients. Many sales combine the two: a large payment at closing and a smaller retention-based payment later.' },
    ],
    body: () => (
      <>
        <h2>The three structures side by side</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns">
          <table className="val-table">
            <thead><tr><th></th><th>Lump sum</th><th>Installments</th><th>Earn-out</th></tr></thead>
            <tbody>
              <tr><td>How it is paid</td><td>All at closing</td><td>Fixed payments over 2 to 5 years</td><td>Part at closing, the rest based on retention</td></tr>
              <tr><td>Typical multiple</td><td className="highlight">Lowest, about 1.5× to 2×</td><td className="highlight">Middle</td><td className="highlight">Highest, 2.5× or more</td></tr>
              <tr><td>Who carries retention risk</td><td>Buyer</td><td>Buyer, unless payments adjust</td><td>Shared</td></tr>
              <tr><td>Seller's main risk</td><td>Leaving money on the table</td><td>Buyer stops paying</td><td>Buyer neglects the clients</td></tr>
              <tr><td>Suits</td><td>Sellers who want a clean exit</td><td>Buyers without full cash or financing</td><td>Sellers confident in the book and the buyer</td></tr>
            </tbody>
          </table>
        </div>
        <p>The multiples are from published estimates: <A href={SRC.newHorizons[1]}>New Horizons</A> puts lump sums at 1.5 to 2 times annual commissions and as-earned arrangements at 2.5 times or more, and <A href={SRC.calbroker[1]}>California Broker</A> describes 2.5 times paid over five years.</p>

        <h2>Lump sum</h2>
        <p>The buyer pays the full price at closing. You get certainty and no further dependence on the buyer. The buyer takes the whole risk that clients leave, and prices that risk in. Expect a clawback or holdback clause covering clients who leave in the first months and chargebacks on your earlier business.</p>

        <h2>Installments</h2>
        <p>The price is fixed and paid over time, often from the renewals themselves. This is common between individual agents because the buyer may not have the cash. Your protection is in the paperwork:</p>
        <ul>
          <li>A promissory note with a personal guarantee</li>
          <li>A security interest in the commissions, or a commission assignment the carrier will honor</li>
          <li>A clear default clause: what happens if a payment is missed</li>
          <li>Interest on the unpaid balance</li>
        </ul>

        <h2>Earn-out</h2>
        <p>Part of the price is paid at closing and the rest depends on results, usually the share of clients or renewal income still in place at 12, 24 or 36 months. Define the measure precisely. "Retention" should be calculated from carrier reports on stated dates, with deaths and moves out of the service area handled explicitly. Without that, the final payment turns into an argument.</p>

        <h2>Shared-renewal and continuity arrangements</h2>
        <p>Some buyers offer to take over servicing and split the renewals with you for a period of years, or for life, instead of paying a price. This can produce the highest total and keeps income flowing in retirement, but you remain exposed to the buyer's performance and to future changes in compensation rules.</p>

        <h2>How to compare two offers</h2>
        <ol>
          <li>Write down what you receive at closing under each offer.</li>
          <li>For later payments, estimate what you will actually receive if retention is 5 points lower than expected.</li>
          <li>Discount later payments for the chance the buyer doesn't pay.</li>
          <li>Ask your accountant about tax. Payments for the book, for a non-compete and for consulting can be taxed differently, and installment sales have their own rules.</li>
        </ol>
        <p>A $240,000 offer with $200,000 at closing can be better than a $300,000 offer with $90,000 at closing. It depends on how much you trust the retention and the buyer.</p>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'cms-hipaa-rules-book-of-business-sale',
    title: 'CMS and HIPAA Rules When Selling a Medicare Book of Business',
    short: 'Compliance',
    description: 'The CMS and HIPAA rules that affect selling a Medicare book of business: who can be paid renewals, sharing client data, client contact and safe diligence.',
    updated: '2026-12-31',
    answer: 'No CMS rule prohibits selling a Medicare book of business, and CMS does not approve the sale. But three sets of rules shape how it is done: carriers pay Medicare Advantage renewals only to licensed, appointed and certified agents; CMS restricts sharing beneficiaries\' personal data between marketing organizations without written consent; and HIPAA obligations in carrier contracts limit how client health information is disclosed. Keep due diligence de-identified and have counsel review the handover.',
    sources: ['cfr2274', 'cfr2264', 'cms2027', 'fr2027', 'fr2028', 'hipaa', 'spark'],
    faqs: [
      { q: 'Does CMS regulate the sale of a Medicare book of business?', a: 'CMS does not approve or prohibit book sales. Its rules still matter: renewals are payable only to licensed, appointed and certified agents, beneficiary data sharing between marketing organizations is restricted, and contact with beneficiaries must follow the marketing rules.' },
      { q: 'Can I share my client list with a potential buyer?', a: 'Not during early due diligence. Share aggregate, de-identified figures and carrier reports with names removed. Client-level information should move only once a purchase agreement is signed and the transfer is permitted under your carrier contracts and applicable privacy rules. Ask an attorney how those rules apply to your book.' },
      { q: 'Do my clients have to consent to the sale?', a: 'There is no single answer. Carriers decide how an agent-of-record change is made, and some require the member\'s signature. Privacy rules may also require consent before personal data is shared with another organization. Confirm the requirement with each carrier and with counsel.' },
    ],
    body: () => (
      <>
        <p className="prose-note">This guide is general information, not legal advice. The rules below are summarized from the regulations cited. How they apply to a particular sale depends on your contracts and facts, so have an attorney review your transaction.</p>

        <h2>What CMS does and does not control</h2>
        <p>A book sale is a contract between two agents or agencies. CMS is not a party to it and has no approval process for it. Agent-of-record changes are handled by each carrier under its own policy. We found no CMS regulation that governs book transfers directly.</p>
        <p>CMS rules still reach the sale in three places.</p>

        <h2>1. Who can be paid renewals</h2>
        <p>Under <A href={SRC.cfr2274[1]}>42 CFR 422.2274</A>, Medicare Advantage plans may pay compensation only to agents and brokers who are licensed and appointed as state law requires and who complete training and testing each year. Renewal compensation is capped at 50% of the fair market value amount CMS sets annually: for 2027, up to $363 a member in most states (<A href={SRC.cms2027[1]}>CMS rate memo</A>). CMS has <A href={SRC.fr2028[1]}>proposed</A> removing its maximums from the 2028 plan year. That proposal is not final.</p>
        <p><strong>What it means for a sale:</strong> the buyer must be licensed in each client's state, appointed with each carrier and certified for the plan year, or the renewals stop. A seller who expects ongoing payments from a shared-renewal arrangement should confirm how the carrier will pay them once the seller is no longer certified.</p>

        <h2>2. Sharing beneficiary data</h2>
        <p>Agents and agencies are third-party marketing organizations (TPMOs) under CMS rules. The same regulation, at 422.2274(g)(4), restricts a TPMO from sharing a beneficiary's personal data with another TPMO without the beneficiary's prior express written consent.</p>
        <p><strong>What it means for a sale:</strong> CMS has not spelled out how this applies to handing over a client list in a book sale. A federal court vacated the compensation parts of the 2024 rule in August 2025, but this consent requirement was not among them and is still in force. The cautious approach is to keep everything de-identified until closing and to ask counsel and the carriers how client records should be transferred.</p>

        <h2>3. Contacting clients after the sale</h2>
        <p><A href={SRC.cfr2264[1]}>42 CFR 422.2264</A> governs contact with beneficiaries. Unsolicited calls and texts are not allowed, and a Scope of Appointment is needed before discussing plan options. For 2027 marketing, CMS <A href={SRC.fr2027[1]}>removed the 48-hour wait</A> between the Scope of Appointment and the appointment, but the form itself is still required. An agent of record may contact their own clients about their existing plan.</p>
        <p><strong>What it means for a sale:</strong> plan the introduction so that the buyer's first contact is as the new servicing agent on the client's current plan, ideally introduced by the seller. Don't use the handover as a sales campaign.</p>

        <h2>Records that come with the book</h2>
        <p>Agents must record marketing and sales calls with beneficiaries and keep them. From the 2027 contract year the retention period is six years, down from ten, and enrollment records are still kept for ten (<A href={SRC.fr2027[1]}>CY2027 final rule</A>). Decide in the purchase agreement who holds those records after closing and how the other side can get them if a carrier or CMS asks.</p>

        <h2>HIPAA</h2>
        <p>Health plans are covered entities under HIPAA. Agents usually handle member information as business associates of the carriers, under the privacy terms in their carrier contracts.</p>
        <ul>
          <li>HIPAA generally bars the sale of protected health information without authorization. There is an exception for the sale, transfer or merger of all or part of a covered entity and related due diligence (<A href={SRC.hipaa[1]}>45 CFR 164.502(a)(5)(ii)</A>).</li>
          <li>Whether that exception covers a sale between two agents, who are business associates and not covered entities, is a question for counsel.</li>
          <li>Your carrier contracts may impose stricter limits than HIPAA itself.</li>
        </ul>

        <h2>A compliant diligence process</h2>
        <ol>
          <li><strong>Listing stage:</strong> aggregate numbers only. State, product mix, client count, renewal income, retention.</li>
          <li><strong>After NDA:</strong> carrier commission statements and reports with client names and identifiers removed.</li>
          <li><strong>After the purchase agreement is signed:</strong> client-level records, transferred in the way your carriers and counsel approve.</li>
          <li><strong>Handover:</strong> a joint introduction letter and a servicing call, with no plan marketing.</li>
        </ol>
        <p>BidMyBook never asks for client-level data and does not want it. Listings carry aggregate figures only.</p>

        <h2>State rules</h2>
        <p>State insurance law governs licensing and appointments, and some states have their own privacy and data-security rules for licensees. The buyer needs a license, resident or non-resident, in every state where clients live.</p>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'ways-to-sell-your-book',
    title: 'Five Ways to Sell an Insurance Book of Business, Compared',
    short: 'Exit options',
    description: 'FMO buyout, direct sale, business broker, online marketplace or internal succession: how each way of selling a book compares on price, cost, speed and privacy.',
    updated: '2026-12-31',
    answer: 'An agent can sell a book of business five ways: accept a buyout from an FMO or upline, sell directly to another agent, hire a business broker, list on a marketplace, or hand over to a successor inside the agency. FMO buyouts are fastest. Brokers do the most work and charge a percentage. Marketplaces cost the least and leave the negotiation to you.',
    sources: ['bbsFees', 'milly', 'mbe', 'ijads', 'nhBuy'],
    faqs: [
      { q: 'What is the best way to sell an insurance book of business?', a: 'It depends on what you value. For speed and simplicity, an FMO or upline buyout. For hands-on help, a broker. For the widest reach at the lowest cost, a marketplace listing. Getting offers from more than one route is the surest way to know you were paid fairly.' },
      { q: 'How much do brokers charge to sell a book of business?', a: 'Business brokers typically charge a success fee of 8% to 12% of the sale price on small sales, often with a minimum fee or an upfront retainer. Online marketplaces for insurance books charge less: published fees in December 2026 ranged from a flat listing fee to 3% or 5% of the sale price at closing. Selling to your own FMO usually carries no fee.' },
    ],
    body: () => (
      <>
        <h2>The options at a glance</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns">
          <table className="val-table">
            <thead><tr><th>Route</th><th>Cost to seller</th><th>Speed</th><th>Buyers reached</th><th>Work for you</th></tr></thead>
            <tbody>
              <tr><td>FMO or upline buyout</td><td>None</td><td>Fast</td><td>One</td><td>Low</td></tr>
              <tr><td>Direct sale to an agent you know</td><td>Attorney fees</td><td>Varies</td><td>One or two</td><td>Medium</td></tr>
              <tr><td>Business broker</td><td>8% to 12% of the price</td><td>Months</td><td>The broker's network</td><td>Low</td></tr>
              <tr><td>Marketplace listing</td><td>Flat fee, or 3% to 5% at closing</td><td>Varies</td><td>Anyone searching</td><td>Medium</td></tr>
              <tr><td>Internal succession</td><td>Attorney fees</td><td>Years</td><td>One</td><td>High</td></tr>
            </tbody>
          </table>
        </div>

        <h2>FMO or upline buyout</h2>
        <p>Many FMOs buy books from their own agents or have an affiliated agency that does. Transfers are simple because the buyer already holds the contracts.</p>
        <p><strong>Good for:</strong> speed, certainty, and carriers that restrict transfers to the same hierarchy.<br /><strong>Watch for:</strong> a single offer with nothing to compare it to. Ask how the price was calculated, and check whether your contract gives the upline a right of first refusal.</p>

        <h2>Direct sale to another agent</h2>
        <p>A colleague, a local agency or a junior agent you trust. You know who is taking over your clients, which matters to many sellers.</p>
        <p><strong>Good for:</strong> continuity and control over who serves your clients.<br /><strong>Watch for:</strong> friendly deals on thin paperwork. Use a full purchase agreement, and secure any installments.</p>

        <h2>Business broker</h2>
        <p>A broker values the book, prepares the marketing package, approaches buyers, and manages negotiation and closing. Some specialize in insurance agencies.</p>
        <p><strong>Good for:</strong> larger books and sellers who want someone else to run the process.<br /><strong>Watch for:</strong> the fee, which <A href={SRC.bbsFees[1]}>commonly runs 8% to 12%</A> on small sales, minimum fees on small books, and exclusivity periods that tie you to one broker.</p>

        <h2>Marketplace listing</h2>
        <p>You post an anonymous description of the book and buyers come to you. Marketplaces vary: general business-for-sale sites list everything from restaurants to agencies, insurance classifieds list agencies and books, and specialist marketplaces focus on books of business. Fees differ a lot. In December 2026 a trade-magazine classified was free with a <A href={SRC.ijads[1]}>$1,000 finder's fee</A> if the book sold, one agency marketplace charged sellers <A href={SRC.milly[1]}>3% at closing</A>, a Medicare marketplace charged <A href={SRC.mbe[1]}>5% at closing</A>, and BidMyBook charges a flat listing fee. Some also charge buyers a monthly membership.</p>
        <p><strong>Good for:</strong> reaching buyers outside your own circle, at low cost, without revealing who you are.<br /><strong>Watch for:</strong> you run the negotiation and closing yourself, with your attorney. Check how the site screens buyers and what a listing reveals.</p>
        <p>BidMyBook is a marketplace of this kind. Listings are anonymous, buyers' licenses are checked, both sides sign an NDA before documents are shared, and the fee is flat. <Link to="/pricing">See pricing</Link>.</p>

        <h2>Internal succession</h2>
        <p>Bringing in a junior agent or family member and transferring the book over several years, often through a gradual commission split.</p>
        <p><strong>Good for:</strong> client continuity and a phased retirement.<br /><strong>Watch for:</strong> it takes years, the successor may leave, and it still needs a written agreement.</p>

        <h2>Using more than one route</h2>
        <p>Nothing stops you asking your FMO for an offer and listing on a marketplace at the same time, unless your contract says otherwise. An FMO offer is a useful floor. Other buyers tell you whether it is fair.</p>
        <p>Start with a number: <Link to="/valuation">estimate your book's value</Link>.</p>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'carrier-transfer-checklist',
    title: 'Carrier Transfer Checklist and Client Transition Letter',
    short: 'Transfers and handover',
    description: 'A checklist for moving a book of business to its buyer: what to ask each carrier, what buyer and seller each do, and a client introduction letter to adapt.',
    updated: '2026-12-24',
    answer: 'A book of business moves to its buyer one carrier at a time, through each carrier\'s agent-of-record or block transfer process. Carrier policies differ: some accept a form signed by both agents, some require the buyer to be in the same upline, some need each member\'s signature, and some do not allow transfers. Get each carrier\'s policy in writing before agreeing a price, and allow 30 to 90 days.',
    sources: ['spark', 'cfr2274', 'cfr2264'],
    faqs: [
      { q: 'What is an agent-of-record change?', a: 'It is the carrier\'s process for replacing the agent attached to a policy or member. After the change, the new agent services the client and is paid any commissions the carrier allows to transfer.' },
      { q: 'How long does a book of business transfer take?', a: 'Commonly 30 to 90 days per carrier once the paperwork is complete, and longer during the Annual Enrollment Period. The buyer needs to be appointed with the carrier before the transfer can be processed.' },
    ],
    body: () => (
      <>
        <h2>Questions to ask every carrier</h2>
        <p>Ask before you agree a price, and get the answers in writing or note the date and the name of the person you spoke to.</p>
        <ol>
          <li>Do you allow a block transfer or bulk agent-of-record change between agents?</li>
          <li>Which form is used, and who signs it: both agents, the upline, each member?</li>
          <li>Must the buyer be in the same hierarchy or under the same FMO?</li>
          <li>Does the buyer need to be appointed and certified before the request is filed?</li>
          <li>Do renewals transfer in full? Are any commissions reduced or reset after a transfer?</li>
          <li>How long does processing take, and are there blackout periods around AEP?</li>
          <li>How will members be notified, and by whom?</li>
          <li>Who is responsible for chargebacks on policies written before the transfer?</li>
        </ol>
        <p>If a carrier won't transfer a block, the usual alternatives are to leave it out of the sale, or for the seller to stay agent of record and assign the commissions under a servicing agreement. Have an attorney draft that.</p>

        <h2>Seller's checklist</h2>
        <ul>
          <li>List every carrier, product and writing number in the sale</li>
          <li>Get each carrier's transfer policy</li>
          <li>Request any release your upline requires</li>
          <li>Sign transfer forms promptly once the purchase agreement is executed</li>
          <li>Keep your license, appointments and E&amp;O in force until every transfer is confirmed</li>
          <li>Send the client introduction letter and make introduction calls to key clients</li>
          <li>Hand over client records in the way the agreement and your carrier contracts allow</li>
          <li>Forward client calls and mail to the buyer for the agreed period</li>
        </ul>

        <h2>Buyer's checklist</h2>
        <ul>
          <li>Hold a license, resident or non-resident, in every state where clients live</li>
          <li>Get appointed with every carrier in the book</li>
          <li>Complete AHIP or equivalent and each carrier's product certifications for the plan year</li>
          <li>File transfer requests and track each one to confirmation</li>
          <li>Check the first commission statement after transfer against the book report</li>
          <li>Contact every client within 30 days of the transfer</li>
          <li>Set up a way for clients to reach you that matches what they were used to</li>
        </ul>

        <h2>Commissions during the transfer</h2>
        <p>Until a carrier processes the change, commissions keep going to the seller. The purchase agreement should say who keeps commissions paid between closing and transfer, and how they are settled, so nobody is surprised by the first statement.</p>

        <h2 id="client-introduction-letter">Client introduction letter</h2>
        <p>Adapt this to your own voice. Keep it to servicing and continuity. It should not promote plans or invite a plan review, and some carriers want to see it before it goes out.</p>
        <div className="letter">
          <p>Dear [Client name],</p>
          <p>After [number] years of helping you with your coverage, I am [retiring / stepping back from my practice] on [date]. I want you to know who will be looking after you from here.</p>
          <p>I have chosen [Buyer name] of [Agency] to take over as your agent. [He/She/They] [has/have] been licensed since [year] and [works/work] with the same insurance company that provides your current plan. I chose [him/her/them] because [one specific, true reason].</p>
          <p><strong>Nothing about your coverage changes.</strong> Your plan, your premium, your ID card and your doctors all stay exactly as they are. The only change is who you call when you have a question.</p>
          <p>[Buyer first name] will be in touch over the next few weeks to say hello. You can reach [him/her/them] at [phone] or [email]. I will be available until [date] if you would like to talk to me first.</p>
          <p>It has been a privilege to work with you.</p>
          <p>[Your name]<br />[License number]</p>
        </div>
        <p>Related: <Link to="/guides/cms-hipaa-rules-book-of-business-sale">CMS and HIPAA rules in a book sale</Link>.</p>
      </>
    ),
  },

  // ───────────────────────────────────────────────────────────────
  {
    slug: 'glossary',
    title: 'Book of Business Glossary: Terms Used in Insurance Book Sales',
    short: 'Glossary',
    description: 'Plain-English definitions of the terms used when buying or selling an insurance book of business: agent of record, vesting, earn-out, chargeback and more.',
    updated: '2026-12-24',
    answer: 'A book of business is the set of in-force policies and client relationships an insurance agent services, together with the right to the renewal commissions those policies pay. These are the terms you will meet when one is bought or sold.',
    sources: ['cfr2274'],
    glossary: [
      ['Book of business', 'The in-force policies and client relationships an agent services, together with the right to the renewal commissions they produce. Also called a block of business.'],
      ['Renewal commission', 'Commission a carrier pays in each year after the first for as long as a policy stays in force and the agent remains eligible. Renewals are the income a buyer is paying for.'],
      ['Annual renewal commissions', 'Total renewals paid over twelve months. The usual base for pricing a Medicare or life book.'],
      ['Multiple', 'The sale price divided by annual renewal commissions. A $200,000 price on $100,000 of renewals is a 2× multiple.'],
      ['Retention rate', 'The share of clients at the start of a year who are still on the books at the end. Persistency is the same idea applied to life policies.'],
      ['Agent of record (AOR)', 'The agent a carrier recognizes as servicing a policy or member and, where allowed, receiving its commissions.'],
      ['Agent-of-record change', 'The carrier process for replacing the agent attached to a policy. A book is transferred through many of these, or through a block transfer.'],
      ['Block transfer', 'A carrier moving a whole group of policies from one agent to another in a single request.'],
      ['Vesting', 'Whether an agent keeps the right to renewals after leaving a carrier, upline or the business. Vested renewals can generally be sold or assigned. Unvested ones may stop.'],
      ['Assignment of commissions', 'An arrangement where the original agent stays agent of record and directs the carrier to pay commissions to someone else. Used when a carrier will not transfer a block.'],
      ['FMO, IMO and upline', 'Field or independent marketing organizations that contract agents with carriers and provide support. Your upline is the organization your carrier contracts run through. Its contract may affect whether and how you can sell.'],
      ['Release', 'Written permission from an upline for an agent to move contracts, or a book, to a different hierarchy.'],
      ['Asset purchase agreement (APA)', 'The contract for a book sale. It lists what is sold, the price, the payment terms and each side\'s obligations. The buyer acquires the book, not the seller\'s company.'],
      ['Non-disclosure agreement (NDA)', 'A contract in which the parties agree to keep shared information confidential. Signed before a seller shares statements.'],
      ['Due diligence', 'The buyer\'s checking of a book before committing: statements, retention, transferability and compliance history.'],
      ['Lump sum', 'The whole price paid at closing.'],
      ['Installment sale', 'A fixed price paid over time, usually with a promissory note.'],
      ['Earn-out', 'A part of the price paid after closing that depends on results, typically client retention.'],
      ['Holdback', 'A portion of the price kept back for a period to cover clients who leave or chargebacks.'],
      ['Clawback', 'A clause requiring the seller to repay part of the price if specified things happen, such as early client losses.'],
      ['Chargeback', 'A carrier taking back commission already paid, usually because a policy lapsed or a member disenrolled early.'],
      ['Non-solicitation and non-compete', 'Seller promises not to approach the sold clients, or not to compete in an area, for a set time.'],
      ['Transition period', 'The time after closing, often 60 to 90 days, when the seller helps introduce the buyer to clients.'],
      ['Medicare Advantage (MA)', 'Private plans that replace Original Medicare, also called Part C. Agent compensation is capped by CMS, and renewals continue while the member stays enrolled.'],
      ['Medicare Supplement (Medigap)', 'Private policies that pay costs Original Medicare leaves. Commissions are set by carrier contract and often step down after six to ten years.'],
      ['D-SNP', 'A Dual Eligible Special Needs Plan, for people with both Medicare and Medicaid. These members can change plans more often, which affects retention.'],
      ['Fair market value (FMV)', 'The maximum agent compensation CMS sets each year for Medicare Advantage and Part D enrollments. Renewal compensation is capped at half of it.'],
      ['TPMO', 'Third-party marketing organization. The CMS term for agents, agencies and others who market or sell Medicare plans.'],
      ['AEP and OEP', 'The Annual Enrollment Period (October 15 to December 7) and the Medicare Advantage Open Enrollment Period (January 1 to March 31). The times when members most often change plans.'],
      ['Scope of Appointment (SOA)', 'The form a beneficiary signs agreeing to which products an agent may discuss.'],
      ['NPN', 'National Producer Number. The unique number that identifies a licensed insurance producer in state records.'],
      ['Errors and omissions (E&O)', 'Professional liability insurance for agents. Buyers check that the seller\'s cover was continuous.'],
    ],
    body: null,
  },
]

export const guideBySlug = (slug) => GUIDES.find((g) => g.slug === slug) || null
export const sourcesFor = (g) => (g.sources || []).map((k) => SRC[k]).filter(Boolean)
