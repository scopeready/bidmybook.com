import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { Seo, Faq, PageHero } from '../components/ui'
import { GUIDES, guideBySlug, sourcesFor } from '../content/guides'
import { faqLd, breadcrumbLd, canonicalFor, ORG_ID } from '../lib/head'
import { NotFound } from './Legal'

const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export function GuidesIndex() {
  return (
    <>
      <Seo
        title="Guides to Buying and Selling an Insurance Book of Business"
        description="Sourced, plain-English guides for agents: what a Medicare book is worth, how to sell or buy one, deal structures, carrier transfers and the CMS rules."
        jsonLd={[
          breadcrumbLd([['Home', '/'], ['Guides', '/guides']]),
          { '@type': 'ItemList', name: 'BidMyBook guides', itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.title, url: canonicalFor(`/guides/${g.slug}`) })) },
        ]}
      />
      <PageHero art="guides" photo="guides" tag="Guides" title={<>How book sales <em>work.</em></>}>
        What books sell for, how deals are structured, what carriers and regulators require. Each guide cites its sources and shows when it was last reviewed.
      </PageHero>
      <section className="section white-section" style={{ paddingTop: 64 }}>
        <div className="guide-grid">
          {GUIDES.map((g) => (
            <Link key={g.slug} to={`/guides/${g.slug}`} className="guide-card">
              <div className="gc-tag">{g.short}</div>
              <h2>{g.title}</h2>
              <p>{g.description}</p>
              <span className="gc-more">Read the guide</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

export function GuidePage() {
  const { slug } = useParams()
  const g = guideBySlug(slug)
  if (!g) return <NotFound />
  const sources = sourcesFor(g)
  const others = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 4)
  const path = `/guides/${g.slug}`

  const ld = [
    breadcrumbLd([['Home', '/'], ['Guides', '/guides'], [g.title, path]]),
    {
      '@type': 'Article', headline: g.title, description: g.description,
      datePublished: g.updated, dateModified: g.updated,
      mainEntityOfPage: canonicalFor(path),
      author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID },
    },
  ]
  if (g.faqs) ld.push(faqLd(g.faqs))
  if (g.glossary) {
    ld.push({
      '@type': 'DefinedTermSet', name: g.title, url: canonicalFor(path),
      hasDefinedTerm: g.glossary.map(([name, description]) => ({ '@type': 'DefinedTerm', name, description })),
    })
  }

  return (
    <>
      <Seo title={`${g.title} | BidMyBook`.length <= 60 ? `${g.title} | BidMyBook` : (g.seoTitle || g.title)} description={g.description} path={path} type="article" jsonLd={ld} />
      <header className="guide-hero">
        <div className="guide-hero-inner">
          <nav className="detail-crumb" aria-label="Breadcrumb"><Link to="/guides">Guides</Link> · {g.short}</nav>
          <h1>{g.title}</h1>
          <p className="guide-meta">By the BidMyBook team · Last reviewed <time dateTime={g.updated}>{fmtDate(g.updated)}</time></p>
        </div>
      </header>

      <section className="section white-section" style={{ paddingTop: 50 }}>
        <article className="prose">
          <div className="answer-box">
            <div className="ab-label">The short answer</div>
            <p>{g.answer}</p>
          </div>

          {g.body && g.body()}

          {g.glossary && (
            <dl className="glossary">
              {g.glossary.map(([term, def]) => (
                <div key={term} className="gl-item" id={term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}>
                  <dt>{term}</dt>
                  <dd>{def}</dd>
                </div>
              ))}
            </dl>
          )}

          {g.faqs && (
            <>
              <h2>Common questions</h2>
              <div className="prose-faq"><Faq items={g.faqs} /></div>
            </>
          )}

          {sources.length > 0 && (
            <>
              <h2>Sources</h2>
              <ul className="sources">
                {sources.map(([label, href]) => (
                  <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
                ))}
              </ul>
            </>
          )}

          <p className="prose-note">BidMyBook is a listing marketplace. This guide is general information, not legal, tax or financial advice. Rules and carrier policies change, so confirm anything important with your carriers and your own advisers.</p>
        </article>

        <div className="guide-cta">
          <div>
            <h2>See what your book is worth</h2>
            <p>The estimate is free and takes about a minute.</p>
          </div>
          <div className="gcta-actions">
            <Link to="/valuation" className="btn btn-gold">Open the calculator</Link>
            <Link to="/sell" className="btn btn-outline">List my book</Link>
          </div>
        </div>

        <div className="more-guides">
          <h2>More guides</h2>
          <div className="guide-grid small">
            {others.map((o) => (
              <Link key={o.slug} to={`/guides/${o.slug}`} className="guide-card">
                <div className="gc-tag">{o.short}</div>
                <h3>{o.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
