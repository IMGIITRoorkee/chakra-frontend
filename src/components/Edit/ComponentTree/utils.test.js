import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { getActive, getComponentJson, mapParents } from '../ChakraComponents/utils'
import { makePage } from '../testPage'
import { getActiveKeyword, getChildren, getTitle } from './utils'

const text = innerText => ({ label: 'TypographyText', innerText })

describe('getChildren', () => {
  const image = { label: 'Image' }
  const link = { label: 'TextLink' }

  test('returns a new list with every child', () => {
    const node = { label: 'FullWidthContainer', children: [image, link] }
    const children = getChildren(node)
    expect(children).toEqual([image, link])
    expect(children).not.toBe(node.children)
  })

  test('hides everything inside a card', () => {
    expect(getChildren({ label: 'ImageCard', children: [image, link] })).toEqual([])
  })

  test('hides only the title of an accordion, and keeps it in the page', () => {
    const node = { label: 'NormalAccordion', children: [text('FAQ'), link] }
    expect(getChildren(node)).toEqual([link])
    expect(node.children).toHaveLength(2)
  })

  test('returns an empty list when there are no children', () => {
    expect(getChildren({ label: 'Image' })).toEqual([])
    expect(getChildren({ label: 'Item', children: [] })).toEqual([])
  })
})

describe('getTitle', () => {
  const shown = node => renderToStaticMarkup(getTitle(node)).replace(/<[^>]*>/g, '').trim()

  test.each([
    ['a tab', { label: 'Tab', innerText: 'Fees' }, 'Fees (Tab)'],
    ['its first text', { label: 'Item', children: [text('Hostels')] }, 'Hostels (Item)'],
    [
      'the title bar inside it',
      { label: 'FlexBox', children: [{ label: 'TitleBar', children: [text('News')] }] },
      'News (FlexBox)'
    ],
    [
      'the text after an image',
      { label: 'ImageCard', children: [{ label: 'Image' }, text('Library')] },
      'Library (ImageCard)'
    ]
  ])('names a component after %s', (_case, node, title) => {
    expect(shown(node)).toBe(title)
  })

  test('shows only the label when there is no text', () => {
    expect(shown({ label: 'Iframe' })).toBe('Iframe')
    expect(shown({ label: 'Tab', innerText: '' })).toBe('Tab')
    expect(shown({ label: 'ImageCard', children: [{ label: 'Image' }] })).toBe('ImageCard')
  })

  test('shortens a title once it reaches 40 characters', () => {
    const item = length => ({ label: 'Item', children: [text('a'.repeat(length))] })
    expect(shown(item(32))).toBe(`${'a'.repeat(32)} (Item)`)
    expect(shown(item(33))).toBe(`${'a'.repeat(32)}...`)
  })
})

describe('getActiveKeyword', () => {
  const keywordFor = (id, change = () => {}) => {
    const page = makePage()
    change(page)
    return getActiveKeyword(getComponentJson(page, id), mapParents(page))
  }

  test.each([
    ['HalfWidthContainer', 'halfwidth'],
    ['SixtyFortyContainer', 'sixtyforty'],
    ['FortySixtyContainer', 'fortysixty'],
    ['EightyTwentyContainer', 'eightytwenty'],
    ['TwentyEightyContainer', 'twentyeighty']
  ])('both halves of a %s use a list that is in the config', (container, keyword) => {
    const setLabel = page => { getComponentJson(page, '3').label = container }
    expect(keywordFor('4', setLabel)).toBe(keyword)
    expect(keywordFor('7', setLabel)).toBe(keyword)
    expect(getActive('FirstContainer', keyword)).toBeInstanceOf(Array)
    expect(getActive('SecondContainer', keyword)).toBeInstanceOf(Array)
  })

  test.each([
    ['primary', 'active_primary'],
    ['secondary', 'active_secondary']
  ])('the content of a %s tab uses a list that is in the config', (type, keyword) => {
    const setType = page => { getComponentJson(page, '9').type = type }
    expect(keywordFor('11', setType)).toBe(keyword)
    expect(getActive('Content', keyword)).toBeInstanceOf(Array)
  })

  test('uses "active" for everything else', () => {
    expect(keywordFor('8')).toBe('active')
    expect(keywordFor('2')).toBe('active')
  })

  test('returns null for a tab, and when the container or tab type is unknown', () => {
    expect(keywordFor('10')).toBeNull()
    expect(keywordFor('4', page => { getComponentJson(page, '3').label = 'FlexBox' })).toBeNull()
    expect(keywordFor('11', page => { delete getComponentJson(page, '9').type })).toBeNull()
  })
})
