import { beforeEach, describe, expect, test } from 'vitest'
import { makePage } from '../testPage'
import { components } from './config'
import {
  addChildComponentJSON,
  addNewSection,
  addSiblingComponentJSON,
  componentSearchLinear,
  deleteComponent,
  getActive,
  getComponent,
  getComponentJson,
  getParent,
  getParentContainer,
  mapParents
} from './utils'

const MISSING = '99'
const added = { id: '50', label: 'Image', src: 'hostel.jpg' }

let page
let body

beforeEach(() => {
  page = makePage()
  body = page.children[1]
})

const labels = node => node.children.map(child => child.label)

// Runs a helper that finds nothing, and checks that it says so and leaves the page alone.
const expectNoChange = action => {
  expect(action()).toBeNull()
  expect(page).toEqual(makePage())
}

describe('componentSearchLinear', () => {
  test('finds a component at the top level of the list', () => {
    expect(componentSearchLinear(body.children, '8')).toBe(body.children[1])
  })

  test('finds a nested component after passing one without children', () => {
    expect(componentSearchLinear(body.children, '11').label).toBe('Content')
  })

  test('returns null for an empty list and for a missing id', () => {
    expect(componentSearchLinear([], '8')).toBeNull()
    expect(componentSearchLinear(body.children, MISSING)).toBeNull()
  })
})

describe('getComponentJson', () => {
  test('returns the component itself, not a copy', () => {
    expect(getComponentJson(page, '2')).toBe(body)
    expect(getComponentJson(page, '6').innerText).toBe('Admissions')
  })

  test('returns null for a missing id and for the root, which is not searched', () => {
    expect(getComponentJson(page, MISSING)).toBeNull()
    expect(getComponentJson(page, '0')).toBeNull()
  })

  test('does not match a number with a string id', () => {
    expect(getComponentJson(page, 8)).toBeNull()
  })
})

describe('addChildComponentJSON', () => {
  test('adds after the existing children, in the page it was given', () => {
    expect(addChildComponentJSON('4', added, page)).toBe(page)
    expect(labels(getComponentJson(page, '4'))).toEqual(['TitleBar', 'Image'])
  })

  test('creates the list for a component without children', () => {
    expect(getComponentJson(page, '7')).not.toHaveProperty('children')
    addChildComponentJSON('7', added, page)
    expect(getComponentJson(page, '7').children).toEqual([added])
  })

  test('changes nothing else', () => {
    addChildComponentJSON('7', added, page)
    delete getComponentJson(page, '7').children
    expect(page).toEqual(makePage())
  })

  test('returns null and changes nothing for a missing id', () => {
    expectNoChange(() => addChildComponentJSON(MISSING, added, page))
  })
})

describe('addSiblingComponentJSON', () => {
  test('adds at the end of the same parent inside a section', () => {
    expect(addSiblingComponentJSON('5', added, page)).toBe(page)
    expect(labels(getComponentJson(page, '4'))).toEqual(['TitleBar', 'Image'])
    expect(body.children).toHaveLength(3)
  })

  test('adds before the footer at Body level, whichever section is chosen', () => {
    addSiblingComponentJSON('3', added, page)
    expect(labels(body)).toEqual([
      'HalfWidthContainer',
      'FullWidthContainer',
      'Image',
      'Footer'
    ])
  })

  test('returns null and changes nothing for a missing id', () => {
    expectNoChange(() => addSiblingComponentJSON(MISSING, added, page))
  })
})

describe('addNewSection', () => {
  const section = { id: '51', label: 'FullWidthContainer', innerText: 'New' }

  test('adds after the last section and keeps the footer last', () => {
    expect(addNewSection(section, page)).toBe(page)
    expect(body.children[2]).toBe(section)
    expect(body.children[3].id).toBe('12')
    expect(body.children).toHaveLength(4)
  })

  test('keeps the order of sections added one after another', () => {
    addNewSection(section, page)
    addNewSection(added, page)
    expect(labels(body).slice(-3)).toEqual(['FullWidthContainer', 'Image', 'Footer'])
  })

  test('adds a footer when the page has none', () => {
    body.children.pop()
    addNewSection(section, page)
    expect(labels(body)).toEqual([
      'HalfWidthContainer',
      'FullWidthContainer',
      'FullWidthContainer',
      'Footer'
    ])
  })

  test('works on a body that has no children yet', () => {
    delete body.children
    addNewSection(section, page)
    expect(labels(body)).toEqual(['FullWidthContainer', 'Footer'])
  })
})

describe('deleteComponent', () => {
  test('returns the parent id and removes everything inside the component', () => {
    expect(deleteComponent('9', page)).toBe('8')
    expect(getComponentJson(page, '8').children).toEqual([])
    for (const id of ['9', '10', '11']) {
      expect(getComponentJson(page, id)).toBeNull()
    }
  })

  test('leaves the other components in order', () => {
    expect(deleteComponent('3', page)).toBe('2')
    expect(labels(body)).toEqual(['FullWidthContainer', 'Footer'])
  })

  test('returns null and changes nothing for a missing id', () => {
    expectNoChange(() => deleteComponent(MISSING, page))
  })
})

describe('getParent', () => {
  test('returns the direct parent', () => {
    expect(getParent('6', page).id).toBe('5')
    expect(getParent('11', page).id).toBe('10')
  })

  test('returns the page itself for Head and Body', () => {
    expect(getParent('2', page)).toBe(page)
  })

  test('returns null for the root and for a missing id', () => {
    expect(getParent('0', page)).toBeNull()
    expect(getParent(MISSING, page)).toBeNull()
  })
})

describe('mapParents', () => {
  test('finds the same parent as getParent for every component', () => {
    const parents = mapParents(page)
    expect([...parents.keys()].sort((a, b) => a - b)).toEqual(
      Array.from({ length: 12 }, (_, i) => String(i + 1))
    )
    parents.forEach((parent, id) => expect(parent).toBe(getParent(id, page)))
  })

  test('has nothing for the root, a missing id or a page that has not loaded', () => {
    const parents = mapParents(page)
    expect(parents.has('0')).toBe(false)
    expect(parents.has(MISSING)).toBe(false)
    expect(mapParents({}).size).toBe(0)
  })
})

describe('getParentContainer', () => {
  test('finds the container from two and three levels down', () => {
    expect(getParentContainer('5', page)).toBe('HalfWidthContainer')
    expect(getParentContainer('6', page)).toBe('HalfWidthContainer')
  })

  test('returns the container itself when that is what is chosen', () => {
    expect(getParentContainer('8', page)).toBe('FullWidthContainer')
  })

  test('returns the nearest container when they are nested', () => {
    addChildComponentJSON(
      '7',
      {
        id: '52',
        label: 'SixtyFortyContainer',
        children: [{ id: '53', label: 'Image' }]
      },
      page
    )
    expect(getParentContainer('53', page)).toBe('SixtyFortyContainer')
  })

  test('returns null outside a container and for a missing id', () => {
    expect(getParentContainer('12', page)).toBeNull()
    expect(getParentContainer(MISSING, page)).toBeNull()
  })
})

describe('getComponent', () => {
  test('finds a component at the top level of the config', () => {
    expect(getComponent(components, 'TitleBar')).toBe(components.TitleBar)
  })

  test('finds a component listed under the types of another', () => {
    expect(getComponent(components, 'PrimaryTab')).toBe(
      components.Tabs.types.PrimaryTab
    )
  })

  test('returns null for an unknown label', () => {
    expect(getComponent(components, 'Marquee')).toBeNull()
  })
})

describe('getActive', () => {
  test.each([undefined, null])('uses the "active" list when the keyword is %s', keyword => {
    const active = getActive('FullWidthContainer', keyword)
    expect(active).toBe(components.FullWidthContainer.active)
    expect(active).toContain('TitleBar')
  })

  test('uses the list for the given keyword', () => {
    expect(getActive('FirstContainer', 'twentyeighty')).toEqual([
      'Cards',
      'ContactCard',
      'Image'
    ])
  })

  test('returns undefined when a component has no such list', () => {
    expect(getActive('Image')).toBeUndefined()
  })

  test('returns null for an unknown component', () => {
    expect(getActive('Marquee')).toBeNull()
  })
})
