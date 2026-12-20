<script lang="ts">
  import {onMount} from 'svelte'
  import logo from '../images/icon.png'

  const themes = [
    {id: 'github-dark', label: 'GitHub Dark', bg: '#0d1117', fg: '#e6edf3', kw: '#ff7b72', str: '#a5d6ff', comment: '#8b949e', type: '#79c0ff'},
    {id: 'github-light', label: 'GitHub Light', bg: '#ffffff', fg: '#1f2328', kw: '#cf222e', str: '#0a3069', comment: '#59636e', type: '#0550ae'},
    {id: 'github-dim', label: 'GitHub Dim', bg: '#22272e', fg: '#adbac7', kw: '#f47067', str: '#96d0ff', comment: '#768390', type: '#6cb6ff'},
    {id: 'dracula', label: 'Dracula', bg: '#282a36', fg: '#f8f8f2', kw: '#ff79c6', str: '#f1fa8c', comment: '#6272a4', type: '#8be9fd'},
    {id: 'nord', label: 'Nord', bg: '#2e3440', fg: '#d8dee9', kw: '#81a1c1', str: '#a3be8c', comment: '#616e88', type: '#88c0d0'},
    {id: 'monokai', label: 'Monokai', bg: '#272822', fg: '#f8f8f2', kw: '#f92672', str: '#e6db74', comment: '#75715e', type: '#66d9ef'},
    {id: 'one-dark', label: 'One Dark', bg: '#282c34', fg: '#abb2bf', kw: '#c678dd', str: '#98c379', comment: '#7f848e', type: '#e5c07b'},
    {id: 'solarized-dark', label: 'Solarized Dark', bg: '#002b36', fg: '#839496', kw: '#859900', str: '#2aa198', comment: '#586e75', type: '#268bd2'},
    {id: 'solarized-light', label: 'Solarized Light', bg: '#fdf6e3', fg: '#586e75', kw: '#859900', str: '#2aa198', comment: '#93a1a1', type: '#268bd2'},
    {id: 'tokyo-night', label: 'Tokyo Night', bg: '#1a1b26', fg: '#c0caf5', kw: '#bb9af7', str: '#9ece6a', comment: '#565f89', type: '#7aa2f7'},
    {id: 'visual-studio-dark', label: 'Visual Studio Dark', bg: '#1e1e1e', fg: '#d4d4d4', kw: '#c586c0', str: '#ce9178', comment: '#6a9955', type: '#4ec9b0'},
    {id: 'default', label: 'Default Light', bg: '#ffffff', fg: '#112233', kw: '#e16', str: '#7d8', comment: '#999999', type: '#5af'},
  ]
  let theme = $state('github-dark')
  let autoHighlight = $state(true)
  let autoGitHubTheme = $state(true)
  let changeCodeBackground = $state(true)
  let ready = $state(false)
  let currentTheme = $derived(themes.find((option) => option.id === theme)?.label ?? 'GitHub Dark')

  onMount(() => {
    chrome.storage.local.get({theme, autoHighlight, autoGitHubTheme, changeCodeBackground}, (prefs) => {
      theme = prefs.theme
      autoHighlight = prefs.autoHighlight
      autoGitHubTheme = prefs.autoGitHubTheme
      changeCodeBackground = prefs.changeCodeBackground
      ready = true
    })
  })

  $effect(() => {
    if (ready) chrome.storage.local.set({theme, autoHighlight, autoGitHubTheme, changeCodeBackground})
  })
</script>

<main class="settings">
  <header>
    <div class="brand-row">
      <div class="brand-lockup"><img src={logo} alt="" /><span>Jai Highlight</span></div>
    </div>
    <h1>Read Jai<br />with clarity.</h1>
    <p>Find unhighlighted Jai examples on the wiki, GitHub, or anywhere else you read code.</p>
    <a class="wiki-hero" href="https://github.com/Jai-Community/Jai-Community-Library/wiki" target="_blank" rel="noopener noreferrer">
      <span class="wiki-icon" aria-hidden="true">↗</span>
      <span class="wiki-link-copy"><strong>Open the community wiki</strong><small>Jai-Community / Jai-Community-Library</small></span>
      <span class="wiki-arrow" aria-hidden="true">→</span>
    </a>
  </header>

  <nav class="wiki-nav" aria-label="Jai Community wiki pages">
    <a href="https://github.com/Jai-Community/Jai-Community-Library/wiki/Getting-Started" target="_blank" rel="noopener noreferrer"><span>01</span>Getting Started</a>
    <a href="https://github.com/Jai-Community/Jai-Community-Library/wiki/Overview" target="_blank" rel="noopener noreferrer"><span>02</span>Overview</a>
    <a href="https://github.com/Jai-Community/Jai-Community-Library/wiki" target="_blank" rel="noopener noreferrer"><span>↗</span>Wiki home</a>
  </nav>

  <section class="theme-section">
    <div class="section-heading">
      <div><span class="section-kicker">YOUR READING STYLE</span><h2>Pick a palette</h2></div>
      <span class="selected-label">Using <strong>{currentTheme}</strong></span>
    </div>
    <div class="theme-grid" aria-label="Syntax highlighting themes">
      {#each themes as option}
        <button
          class="theme-card"
          class:selected={theme === option.id}
          aria-pressed={theme === option.id}
          aria-label={`Use ${option.label} theme`}
          onclick={() => theme = option.id}
          style={`--p-bg:${option.bg};--p-fg:${option.fg};--p-kw:${option.kw};--p-str:${option.str};--p-comment:${option.comment};--p-type:${option.type}`}
        >
          <div class="mini-code" aria-hidden="true">
            <div><i></i><i></i><i></i><small>jai</small></div>
            <pre><span class="preview-comment">// hello</span>
<span class="preview-keyword">main</span> :: () &lbrace;
  <span class="preview-type">x</span> := <span class="preview-string">"jai"</span>;
&rbrace;</pre>
          </div>
          <span class="theme-name">{option.label}</span>
          <span class="theme-choice" aria-hidden="true">{theme === option.id ? 'Selected' : 'Choose'}</span>
        </button>
      {/each}
    </div>
  </section>

  <section class="settings-section">
    <div class="section-heading settings-heading">
      <div><span class="section-kicker">HIGHLIGHTING</span><h2>On every page</h2></div>
    </div>
    <div class="settings-card">
    <label class="toggle-row">
      <span class="setting-copy"><strong>Highlight Jai automatically</strong><small>Find unhighlighted Jai code as pages load.</small></span>
      <span class="switch"><input aria-label="Auto-highlight code" type="checkbox" bind:checked={autoHighlight} /><i></i></span>
    </label>
    </div>
  </section>

  <details class="advanced-settings">
    <summary><span><strong>Appearance settings</strong><small>GitHub matching and page design</small></span><b aria-hidden="true">⌄</b></summary>
    <div class="settings-card advanced-card">
      <label class="toggle-row">
        <span class="setting-copy"><strong>Match GitHub appearance</strong><small>Follow GitHub’s light or dark mode.</small></span>
        <span class="switch"><input aria-label="Match GitHub appearance" type="checkbox" bind:checked={autoGitHubTheme} /><i></i></span>
      </label>
      <label class="toggle-row">
        <span class="setting-copy"><strong>Override page code design</strong><small>Apply the selected palette’s block background, spacing, and type.</small></span>
        <span class="switch"><input aria-label="Override page code design" type="checkbox" bind:checked={changeCodeBackground} /><i></i></span>
      </label>
    </div>
  </details>
  <p class="scope-note">Only unhighlighted Jai code is changed. Existing syntax highlighting is left as it is.</p>
  <footer><span>Made for reading Jai.</span><a href="https://github.com/Jai-Community/Jai-Community-Library/wiki" target="_blank" rel="noopener noreferrer">jai-community wiki ↗</a></footer>
</main>
