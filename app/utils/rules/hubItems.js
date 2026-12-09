// Builds MethodsExplorer items from a section's rule data (app/api/db/rules/<section>/index.js).
// Same logic as the section hub pages (e.g. pages/algebra/rules), shared so any page can embed the explorer.

const KIND_LABEL = { axiom: 'Axiom', theorem: 'Theorem', lemma: 'Lemma', corollary: 'Corollary', claim: 'Claim', rule: 'Rule' }

const humanise = (slug) => {
  const w = String(slug || '').replace(/-/g, ' ')
  return w.charAt(0).toUpperCase() + w.slice(1)
}

const seeAlso = (links = []) => links.filter((l) => l && l.label).map((l) => ({ text: l.label, url: l.url || '#' }))

const explanation = (r) => {
  const sts = (r.display && r.display.statements) || []
  const out = []
  sts.forEach((st) => {
    const tabs = (st.tabs || []).filter((t) => t && t.content)
    if (!tabs.length) return
    if (sts.length > 1 && st.label) out.push(`**${st.label}**`)
    tabs.forEach((t) => {
      if (t.title && t.title !== 'Meaning') out.push(`**${t.title}**`)
      out.push(...(Array.isArray(t.content) ? t.content : [t.content]))
    })
  })
  return out
}

const toItem = (r, groupLabels, categoryLabels, byId, usedBy, hubPath) => {
  const ruleLink = (rule) => ({ text: rule.name, url: `${hubPath || ''}#${rule.id}` })
  const kind = KIND_LABEL[r.kind] ? r.kind : 'rule'
  const group = r.group || (r.category || '').split('/')[0]
  const category = r.category || group
  const fields = {}
  const expl = explanation(r)
  if (expl.length) fields['Explanation'] = expl
  if (r.proof) fields['Proof'] = r.proof
  if (r.proofIdea) fields['Proof idea'] = r.proofIdea
  ;(r.tabs || []).forEach((t) => { if (t && t.label && t.text) fields[t.label] = t.text })
  if (r.converse) fields['Converse'] = r.converse
  Object.entries(r.hubTabs || {}).forEach(([label, value]) => { fields[label] = value })
  if (r.visual && r.visual.component) fields['Visual'] = { component: r.visual.component, props: r.visual.props || {} }
  const links = []
  const uses = (r.uses || []).map((id) => byId[id]).filter(Boolean)
  if (uses.length) links.push({ component: 'SeeAlso', props: { label: 'Proof uses', items: uses.map(ruleLink) } })
  const users = (usedBy[r.id] || []).map((id) => byId[id]).filter(Boolean)
  if (users.length) links.push({ component: 'SeeAlso', props: { label: 'Used by', items: users.map(ruleLink) } })
  if (r.builtOn && r.builtOn.length) links.push({ component: 'SeeAlso', props: { label: 'Related definitions', items: seeAlso(r.builtOn) } })
  if (r.similar && r.similar.length) links.push({ component: 'SeeAlso', props: { label: 'Similar', items: seeAlso(r.similar) } })
  if (r.lesson && r.lesson.url) links.push({ component: 'SeeAlso', props: { label: 'In the lesson', items: [{ text: r.lesson.label || 'Open the lesson', url: r.lesson.url }] } })
  if (links.length) fields['Links'] = links
  return {
    id: r.id,
    name: r.name,
    summary: r.statement || r.summary || '',
    ...(r.formula ? { statement: r.formula } : {}),
    kind: KIND_LABEL[kind],
    categories: [
      groupLabels[group] || humanise(group),
      ...(category !== group ? [categoryLabels[category] || humanise(category.split('/').slice(1).join(' '))] : []),
    ],
    tags: r.tags || [],
    fields,
  }
}

export function buildHubItems(data, { hubPath } = {}) {
  const groupLabels = Object.fromEntries((data.groups || []).map((g) => [g.id, g.label]))
  const categoryLabels = Object.fromEntries((data.categories || []).map((c) => [c.id, c.label]))
  const byId = Object.fromEntries(data.rules.map((r) => [r.id, r]))
  const usedBy = {}
  data.rules.forEach((r) => (r.uses || []).forEach((id) => { (usedBy[id] = usedBy[id] || []).push(r.id) }))
  return data.rules.filter((r) => !r.nolist).map((r) => toItem(r, groupLabels, categoryLabels, byId, usedBy, hubPath))
}
