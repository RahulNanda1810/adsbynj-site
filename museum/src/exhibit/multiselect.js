// Accessible multi-select dropdown (WAI-ARIA listbox pattern) with removable tags.
import { esc } from './util.js'

export function createMultiSelect(root, { id, options, placeholder = 'Choose services', onChange = () => {} }) {
  let selected = []
  let active = 0
  root.classList.add('ex-ms')
  root.innerHTML = `
    <button type="button" class="ex-ms-btn" id="${id}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list">
      <span class="ex-ms-value">${esc(placeholder)}</span><span class="ex-ms-chev" aria-hidden="true"></span>
    </button>
    <ul class="ex-ms-list" id="${id}-list" role="listbox" aria-multiselectable="true" tabindex="-1" hidden>
      ${options.map((o, i) => `<li role="option" id="${id}-o${i}" data-i="${i}" aria-selected="false"><span>${esc(o)}</span><i aria-hidden="true"></i></li>`).join('')}
    </ul>
    <div class="ex-tags" aria-live="polite"></div>`
  const btn = root.querySelector('.ex-ms-btn'), list = root.querySelector('.ex-ms-list'), tags = root.querySelector('.ex-tags'), value = root.querySelector('.ex-ms-value')
  const items = [...list.children]

  function render() {
    items.forEach((li, i) => li.setAttribute('aria-selected', String(selected.includes(options[i]))))
    value.textContent = selected.length ? `${selected.length} selected` : placeholder
    root.classList.toggle('has-value', selected.length > 0)
    tags.innerHTML = selected.map((s) => `<span class="ex-tag">${esc(s)}<button type="button" data-remove="${esc(s)}" aria-label="Remove ${esc(s)}">×</button></span>`).join('')
  }
  function setActive(i) {
    active = (i + items.length) % items.length
    items.forEach((li, k) => li.classList.toggle('active', k === active))
    list.setAttribute('aria-activedescendant', items[active].id)
    items[active].scrollIntoView({ block: 'nearest' })
  }
  function toggle(i) {
    const o = options[i]
    selected = selected.includes(o) ? selected.filter((x) => x !== o) : [...selected, o]
    render(); onChange(selected)
  }
  function open() {
    if (!list.hidden) return
    list.hidden = false; btn.setAttribute('aria-expanded', 'true'); root.classList.add('open')
    setActive(Math.max(0, options.indexOf(selected[0]))); list.focus({ preventScroll: true })
    document.addEventListener('pointerdown', outside, true)
  }
  function close(focusButton = true) {
    if (list.hidden) return
    list.hidden = true; btn.setAttribute('aria-expanded', 'false'); root.classList.remove('open')
    document.removeEventListener('pointerdown', outside, true)
    if (focusButton) btn.focus({ preventScroll: true })
  }
  function outside(e) { if (!root.contains(e.target)) close(false) }

  btn.addEventListener('click', () => (list.hidden ? open() : close()))
  btn.addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); open() } })
  list.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0) }
    else if (e.key === 'End') { e.preventDefault(); setActive(items.length - 1) }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(active) }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close() }
    else if (e.key === 'Tab') close(false)
  })
  list.addEventListener('click', (e) => { const li = e.target.closest('li[role="option"]'); if (li) { setActive(+li.dataset.i); toggle(+li.dataset.i) } })
  tags.addEventListener('click', (e) => {
    const b = e.target.closest('[data-remove]'); if (!b) return
    selected = selected.filter((x) => x !== b.dataset.remove); render(); onChange(selected); btn.focus()
  })
  render()
  return {
    get value() { return [...selected] },
    set value(v) { selected = options.filter((o) => v.includes(o)); render() },
    close: () => close(false),
    button: btn,
  }
}
