// The rules explorer as a block inside a normal lesson page (one section of <Sections>).
// Keeps its left edge (the section's), and widens to the right edge of the window,
// leaving room for the right sidebar. Measured after mount; before that it has the section's width.
// items: from buildHubItems (app/utils/rules/hubItems.js).
// extraComponents: picture components the page adds (e.g. an infographic attached to one rule).
// extraFields: { ruleId: { 'Tab name': content } } adds tabs to single rules (e.g. a page infographic).
import React, { useLayoutEffect, useRef, useState } from 'react'
import MethodsExplorer from '@/app/components/examples/methods-explorer/MethodsExplorer'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

const RIGHT_GAP = 70 // the right sidebar
const MAX_WIDTH = 1400

const BASE_COMPONENTS = { MatrixSteps, FunctionGraph, PlaneVectors, MappingDiagram, VennRegions }

export default function RulesExplorerBlock({ items, title = 'Rules', extraComponents = {}, extraFields = {} }) {
  const list = items.map((it) => (extraFields[it.id] ? { ...it, fields: { ...it.fields, ...extraFields[it.id] } } : it))
  const ref = useRef(null)
  const [width, setWidth] = useState(null)
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current
      if (!el || !el.parentElement) return
      const left = el.parentElement.getBoundingClientRect().left
      const w = document.documentElement.clientWidth - left - RIGHT_GAP
      setWidth(Math.min(Math.max(w, el.parentElement.clientWidth), MAX_WIDTH))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  return (
    <div ref={ref} style={{ width: width ? `${width}px` : '100%', boxSizing: 'border-box' }}>
      <div>
        <MethodsExplorer
          items={list}
          title={title}
          searchPlaceholder="Search rules..."
          primarySidebarLabel="Topic"
          metaChips={[{ key: 'kind', label: 'Kind' }]}
          componentMap={{ ...BASE_COMPONENTS, ...extraComponents }}
          defaultView="tabs"
          secondaryFacets={[
            { key: 'kind', label: 'Kind' },
            { key: 'categories', from: 'rest', label: 'Lesson', multi: true },
            { key: 'tags', label: 'Tags', multi: true },
          ]}
        />
      </div>
    </div>
  )
}
