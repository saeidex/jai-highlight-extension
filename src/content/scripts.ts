import {highlightHTML} from '@speed-highlight/core'
import {looksLikeJai, jaiGrammar} from './jai-language'

type Preferences = {theme: string; autoHighlight: boolean; autoGitHubTheme: boolean; changeCodeBackground: boolean}
const DEFAULTS: Preferences = {theme: 'github-dark', autoHighlight: true, autoGitHubTheme: true, changeCodeBackground: true}

export default function startJaiHighlighting() {
  let preferences = {...DEFAULTS}
  let scanQueued = false
  let active = true

  function selectedTheme(): string {
    if (preferences.autoGitHubTheme && location.hostname === 'github.com') {
      const mode = document.documentElement.dataset.colorMode
      const isLight = mode === 'light' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: light)').matches)
      return isLight ? 'github-light' : 'github-dark'
    }
    return preferences.theme
  }

  function hasExistingHighlight(pre: HTMLElement, code: HTMLElement): boolean {
    const languageClasses = [...pre.classList, ...code.classList]
    return code.dataset.jaiHighlight !== undefined ||
      languageClasses.some((name) => /^(?:shj-lang-|hljs|highlighted|token$)/i.test(name)) ||
      Boolean(code.querySelector('span, .token, [class*="hljs-"]'))
  }

  async function highlightJaiBlock(pre: HTMLElement) {
    const code = pre.querySelector<HTMLElement>('code') ?? pre
    const source = code.textContent ?? ''
    if (!source.trim()) return

    const declaredJai = [...pre.classList, ...code.classList]
      .some((name) => /(?:language-|highlight-source-)jai$/i.test(name))
    if (!declaredJai && !looksLikeJai(source)) return
    if (hasExistingHighlight(pre, code)) return

    const html = await highlightHTML(source, jaiGrammar, {block: false})
    if (!active || (code.textContent ?? '') !== source || hasExistingHighlight(pre, code)) return
    code.innerHTML = html
    code.classList.add('shj-lang-jai', 'jai-highlight-applied')
    pre.classList.add('jai-highlight-container')
    code.dataset.jaiHighlight = 'jai'
  }

  async function scan(blocks: Iterable<HTMLElement> = document.querySelectorAll<HTMLElement>('pre')) {
    if (!active || !preferences.autoHighlight) return
    for (const pre of blocks) {
      await highlightJaiBlock(pre)
    }
  }

  const pendingBlocks = new Set<HTMLElement>()
  function collectBlocks(node: Node) {
    const element = node.nodeType === Node.ELEMENT_NODE ? node as HTMLElement : node.parentElement
    if (!element) return
    const parentPre = element.matches('pre') ? element : element.closest<HTMLElement>('pre')
    if (parentPre) pendingBlocks.add(parentPre)
    if (element instanceof Element) {
      element.querySelectorAll<HTMLElement>('pre').forEach((pre) => pendingBlocks.add(pre))
    }
  }

  function queueScan(records: MutationRecord[]) {
    for (const record of records) {
      record.addedNodes.forEach(collectBlocks)
      if (record.type === 'characterData') collectBlocks(record.target)
    }
    if (pendingBlocks.size === 0) return
    if (scanQueued) return
    scanQueued = true
    queueMicrotask(() => {
      scanQueued = false
      const blocks = [...pendingBlocks]
      pendingBlocks.clear()
      void scan(blocks)
    })
  }

  function onPageMutation(records: MutationRecord[]) {
    if (records.some((record) => record.type === 'attributes' && record.attributeName === 'data-color-mode')) {
      applyTheme()
    }
    queueScan(records)
  }

  function applyTheme() {
    document.documentElement.dataset.jaiHighlightTheme = selectedTheme()
    document.documentElement.dataset.jaiHighlightDesign = preferences.changeCodeBackground ? 'on' : 'off'
  }

  function onStorageChanged(changes: {[key: string]: chrome.storage.StorageChange}, area: string) {
    if (!active || area !== 'local') return
    for (const key of Object.keys(DEFAULTS) as (keyof Preferences)[]) {
      if (changes[key]) (preferences as any)[key] = changes[key].newValue
    }
    applyTheme()
    void scan()
  }

  chrome.storage.onChanged.addListener(onStorageChanged)
  const observer = new MutationObserver(onPageMutation)
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['data-color-mode'],
  })
  chrome.storage.local.get(DEFAULTS, (stored) => {
    if (!active) return
    preferences = {...DEFAULTS, ...stored}
    applyTheme()
    void scan()
  })

  return () => {
    active = false
    observer.disconnect()
    chrome.storage.onChanged.removeListener(onStorageChanged)
    delete document.documentElement.dataset.jaiHighlightTheme
    delete document.documentElement.dataset.jaiHighlightDesign
  }
}
