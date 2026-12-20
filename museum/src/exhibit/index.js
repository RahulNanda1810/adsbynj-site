// "Your brand next?" — the museum's enquiry experience. A private, temporary live brand preview on the
// left; a two-step enquiry on the right that goes to /api/enquiry (Google Sheet + email to hello@adsbynj.in
// + a confirmation to the visitor). Nothing about the visitor's brand is ever published in the museum.
import { museumBudgets, museumServiceOptions, museumTimelines } from '@/data/enquiry'
import { createMultiSelect } from './multiselect.js'
import { createPreview } from './preview.js'
import { detectBrand, loadImage, normaliseWebsite, paletteFrom, readLogoFile } from './brand.js'
import { esc, isCompact, reducedMotion, wait } from './util.js'

const STUDIO = 'hello@adsbynj.in'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const field = (id, label, input, { hint = '', optional = false } = {}) => `
  <div class="ex-field" data-field="${id}">
    <label for="ex-${id}">${label}${optional ? ' <span class="ex-opt">Optional</span>' : ''}</label>
    <div class="ex-control">${input}<span class="ex-line" aria-hidden="true"></span></div>
    ${hint ? `<p class="ex-hint" id="ex-${id}-hint">${hint}</p>` : ''}
    <p class="ex-err" id="ex-${id}-err" role="alert"></p>
  </div>`

function markup() {
  return `
  <div class="ex-shell" role="document">
    <section class="ex-stage" aria-label="Live brand preview">
      <canvas class="ex-gl" aria-hidden="true"></canvas>
      <div class="ex-fallback" hidden aria-hidden="true"><div class="ex-fb-light"></div><div class="ex-fb-art"></div></div>
      <div class="ex-status" role="status" aria-live="polite"><span class="ex-pulse" aria-hidden="true"></span><span class="ex-status-text"></span></div>
      <div class="ex-caption" aria-live="polite">
        <span class="ex-cap-num">Nº 07</span>
        <strong class="ex-cap-name">Your brand</strong>
        <p class="ex-cap-desc">Every great brand starts with a conversation.</p>
      </div>
      <p class="ex-label"><span class="ex-dot" aria-hidden="true"></span>Live brand preview<span class="ex-label-sub">See your brand come to life.</span></p>
    </section>

    <section class="ex-panel">
      <button type="button" class="ex-close" aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="ex-scroll">
        <div class="ex-view" data-view="form">
          <p class="ex-eyebrow"><span class="ex-dot" aria-hidden="true"></span>The next project <span class="ex-slash">/</span> ADSBYNJ</p>
          <h2 class="ex-title" id="ex-title"><span class="ex-t1">Your brand</span><em class="ex-t2">belongs here.</em></h2>
          <p class="ex-intro">Show us where your brand is today.<br>Let's imagine where it could go.</p>

          <ol class="ex-steps" aria-label="Steps">
            <li class="is-current" data-step-tab="1"><span>Step 01</span> Discover your brand</li>
            <li data-step-tab="2"><span>Step 02</span> Let's create together</li>
          </ol>

          <form class="ex-form" novalidate>
            <div class="ex-step" data-step="1">
              ${field('website', 'Your company website', '<input id="ex-website" name="website-url" type="url" inputmode="url" autocomplete="url" placeholder="https://yourbrand.com" maxlength="300" aria-describedby="ex-website-hint ex-website-err">', { optional: true, hint: 'We\'ll look up your public logo, colours and description to build a private preview.' })}
              <label class="ex-check"><input type="checkbox" id="ex-nosite"><span class="ex-box" aria-hidden="true"></span> I don't have a website yet.</label>
              ${field('brand', 'Brand / company name', '<input id="ex-brand" name="company" autocomplete="organization" maxlength="60" required aria-required="true" aria-describedby="ex-brand-err">')}
              ${field('caption', 'Your brand in a line', '<input id="ex-caption" maxlength="160" placeholder="What you do, in a sentence" aria-describedby="ex-caption-hint">', { optional: true, hint: 'Shown as the caption under your exhibit.' })}
              <div class="ex-row ex-assets">
                <div class="ex-logo">
                  <span class="ex-mini-label">Logo</span>
                  <div class="ex-logo-row">
                    <span class="ex-logo-thumb" aria-hidden="true"></span>
                    <label class="ex-pill" for="ex-logo-file">Upload your logo</label>
                    <input id="ex-logo-file" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" class="ex-visually-hidden">
                    <button type="button" class="ex-link" id="ex-logo-remove" hidden>Remove</button>
                  </div>
                  <p class="ex-hint" id="ex-logo-hint">PNG, JPG, WebP or SVG up to 2 MB. It stays on your device.</p>
                  <p class="ex-err" id="ex-logo-err" role="alert"></p>
                </div>
                <div class="ex-colors">
                  <span class="ex-mini-label">Brand colours</span>
                  <div class="ex-swatches">
                    <label class="ex-swatch"><input type="color" id="ex-primary" value="#e00000" aria-label="Primary brand colour"><span></span></label>
                    <label class="ex-swatch"><input type="color" id="ex-accent" value="#f3eee3" aria-label="Secondary brand colour"><span></span></label>
                  </div>
                  <p class="ex-hint" id="ex-colors-src">Pick yours, or we'll find them.</p>
                </div>
              </div>
              <p class="ex-found" hidden></p>
              <button type="button" class="ex-next" id="ex-to-2">Continue <span aria-hidden="true">→</span></button>
            </div>

            <div class="ex-step" data-step="2" hidden>
              <div class="ex-row">
                ${field('name', 'Your name', '<input id="ex-name" autocomplete="name" maxlength="80" required aria-required="true" aria-describedby="ex-name-err">')}
                ${field('email', 'Work email', '<input id="ex-email" type="email" inputmode="email" autocomplete="email" maxlength="200" required aria-required="true" aria-describedby="ex-email-err">')}
              </div>
              <div class="ex-row">
                ${field('phone', 'Phone number', '<input id="ex-phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" aria-describedby="ex-phone-err">', { optional: true })}
                <div class="ex-field" data-field="services">
                  <label for="ex-services" id="ex-services-label">Services required</label>
                  <div class="ex-ms-host"></div>
                  <p class="ex-err" id="ex-services-err" role="alert"></p>
                </div>
              </div>
              <div class="ex-row">
                ${field('budget', 'Project budget', `<select id="ex-budget"><option value="">Select a range</option>${museumBudgets.map((b) => `<option>${esc(b)}</option>`).join('')}</select>`, { optional: true })}
                ${field('timeline', 'Project timeline', `<select id="ex-timeline"><option value="">Select a timeline</option>${museumTimelines.map((b) => `<option>${esc(b)}</option>`).join('')}</select>`, { optional: true })}
              </div>
              ${field('vision', 'Tell us about your vision', '<textarea id="ex-vision" rows="3" maxlength="3000" placeholder="What are you building, launching or changing?"></textarea>', { optional: true })}
              <input type="text" id="ex-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="ex-hp">
              <p class="ex-form-error" role="alert"></p>
              <button type="submit" class="ex-cta" id="ex-submit"><span class="ex-cta-label">Let's create together</span><span class="ex-cta-arrow" aria-hidden="true">↗</span></button>
              <p class="ex-note">Your preview is private. Our studio will respond within two working days.</p>
              <button type="button" class="ex-link ex-back" id="ex-to-1">← Back to your brand</button>
            </div>
          </form>
        </div>

        <div class="ex-view ex-success" data-view="success" hidden tabindex="-1">
          <p class="ex-eyebrow"><span class="ex-dot" aria-hidden="true"></span>Received <span class="ex-slash">/</span> ADSBYNJ</p>
          <h2 class="ex-title"><span class="ex-t1">Great things</span><em class="ex-t2">start here.</em></h2>
          <p class="ex-intro ex-thanks"></p>
          <div class="ex-actions">
            <button type="button" class="ex-cta ex-cta-sm" id="ex-continue"><span class="ex-cta-label">Continue exploring</span><span class="ex-cta-arrow" aria-hidden="true">↗</span></button>
            <a class="ex-ghost" href="/work">Discover our work <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  </div>`
}

export function createExhibit({ onOpen = () => {}, onClose = () => {}, onBrandName = () => {} } = {}) {
  const dlg = document.createElement('dialog')
  dlg.id = 'exhibit'; dlg.className = 'exhibit'; dlg.setAttribute('aria-labelledby', 'ex-title')
  dlg.innerHTML = markup()
  document.body.append(dlg)
  const q = (s) => dlg.querySelector(s)
  const stage = q('.ex-stage')
  let preview = null
  const ms = createMultiSelect(q('.ex-ms-host'), { id: 'ex-services', options: museumServiceOptions, onChange: () => setErr('services', '') })
  q('#ex-services').setAttribute('aria-labelledby', 'ex-services-label ex-services')
  q('#ex-services').setAttribute('aria-describedby', 'ex-services-err')

  // ----- state -----
  const brand = { website: '', hostname: '', name: '', caption: '', title: '', socials: [], colors: [], logoImg: null, logoSource: 'none', websiteLogo: null, primary: '#e00000', accent: '#f3eee3', fromBrand: false, colorsFrom: '', shot: null }
  let source = 'Museum', startedAt = 0, submitting = false, submissionId = '', detectCtl = null, lastDetected = ''

  // ----- status messages (only for real operations) -----
  const statusEl = q('.ex-status'), statusText = q('.ex-status-text')
  let statusTimer = 0
  function status(text, { done = false } = {}) {
    clearTimeout(statusTimer)
    statusText.textContent = text; statusEl.classList.toggle('show', !!text); statusEl.classList.toggle('done', done)
    if (done) statusTimer = setTimeout(() => statusEl.classList.remove('show'), 2200)
  }

  // ----- caption overlay with staggered type -----
  function caption(force = false) {
    const name = q('.ex-cap-name'), desc = q('.ex-cap-desc')
    const n = brand.name || 'Your brand', d = brand.caption || 'Every great brand starts with a conversation.'
    if (!force && name.textContent === n && desc.textContent === d) return
    const cap = q('.ex-caption'); cap.classList.remove('in'); void cap.offsetWidth
    name.textContent = n; desc.textContent = d; cap.classList.add('in')
  }

  let paintTimer = 0
  function refresh(opts = {}) {
    caption(); onBrandName(brand.name || 'Your brand')
    clearTimeout(paintTimer)
    const run = () => preview?.update({ name: brand.name, hostname: brand.hostname, logoImg: brand.logoImg, primary: brand.primary, accent: brand.accent, fromBrand: brand.fromBrand, shot: brand.shot }, opts)
    if (opts.immediate || opts.reveal) return run()
    paintTimer = setTimeout(run, 160) // typing: batch repaints
  }

  // ----- errors -----
  function setErr(id, msg) {
    const err = q(`#ex-${id}-err`); if (err) err.textContent = msg || ''
    const input = q(`#ex-${id}`); if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false')
    q(`[data-field="${id}"]`)?.classList.toggle('has-error', !!msg)
  }

  // ----- step switching -----
  function goStep(n, focus = true) {
    dlg.querySelectorAll('[data-step]').forEach((el) => (el.hidden = el.dataset.step !== String(n)))
    dlg.querySelectorAll('[data-step-tab]').forEach((el) => { el.classList.toggle('is-current', el.dataset.stepTab === String(n)); el.classList.toggle('is-done', +el.dataset.stepTab < n) })
    const stepEl = q(`[data-step="${n}"]`)
    stepEl.classList.remove('enter'); void stepEl.offsetWidth; stepEl.classList.add('enter')
    if (focus) (n === 1 ? q('#ex-website') : q('#ex-name')).focus({ preventScroll: true })
    q('.ex-scroll').scrollTo({ top: isCompact() ? q('.ex-steps').offsetTop - 12 : 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
  function validateStep1() {
    brand.name = q('#ex-brand').value.trim()
    const site = q('#ex-website').value.trim()
    let ok = true
    if (!brand.name) { setErr('brand', 'Add your brand or company name.'); ok = false } else setErr('brand', '')
    if (site && !q('#ex-nosite').checked && !normaliseWebsite(site)) { setErr('website', "That doesn't look like a website address — try yourbrand.com."); ok = false }
    if (!ok) (q('.has-error input') || q('#ex-brand')).focus()
    return ok
  }
  q('#ex-to-2').onclick = () => { if (validateStep1()) goStep(2) }
  q('#ex-to-1').onclick = () => goStep(1)
  dlg.querySelectorAll('[data-step-tab]').forEach((el) => (el.onclick = () => { if (el.dataset.stepTab === '1') goStep(1); else if (validateStep1()) goStep(2) }))

  // ----- website → brand detection -----
  const websiteInput = q('#ex-website'), noSite = q('#ex-nosite')
  let typeTimer = 0
  websiteInput.addEventListener('input', () => {
    setErr('website', ''); clearTimeout(typeTimer)
    if (websiteInput.value.trim()) noSite.checked = false
    typeTimer = setTimeout(() => { const u = normaliseWebsite(websiteInput.value); if (u) detect(u) }, 900)
  })
  websiteInput.addEventListener('blur', () => { const v = websiteInput.value.trim(); if (!v) return; const u = normaliseWebsite(v); if (u) detect(u); else setErr('website', "That doesn't look like a website address — try yourbrand.com.") })
  websiteInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const u = normaliseWebsite(websiteInput.value); if (u) detect(u); else setErr('website', "That doesn't look like a website address — try yourbrand.com.") } })
  noSite.addEventListener('change', () => {
    if (!noSite.checked) return
    detectCtl?.abort(); websiteInput.value = ''; setErr('website', ''); lastDetected = ''
    brand.website = ''; brand.hostname = ''
    forgetDetected()
    q('.ex-found').hidden = true; status('')
    refresh({ immediate: true }); q('#ex-brand').focus()
  })

  /** Before applying a new site, drop what came from the previous one; keep what the visitor typed or uploaded. */
  function forgetDetected() {
    if (brand.logoSource === 'website') { brand.logoImg = null; brand.logoSource = 'none' }
    brand.websiteLogo = null
    if (brand.colorsFrom === 'site') { brand.primary = '#e00000'; brand.accent = '#f3eee3'; brand.fromBrand = false; brand.colors = []; brand.colorsFrom = ''; q('#ex-primary').value = brand.primary; q('#ex-accent').value = brand.accent; q('#ex-colors-src').textContent = "Pick yours, or we'll find them."; syncSwatches() }
    for (const [id, key] of [['#ex-brand', 'name'], ['#ex-caption', 'caption']]) { const el = q(id); if (el.dataset.auto === '1') { el.value = ''; el.dataset.auto = '0'; brand[key] = '' } }
    brand.title = ''; brand.socials = []; brand.shot = null
    logoUi()
  }

  async function detect(url) {
    if (url === lastDetected) return
    lastDetected = url
    detectCtl?.abort(); detectCtl = new AbortController()
    const ctl = detectCtl
    stage.classList.add('is-loading'); status('Discovering your brand…')
    q('.ex-found').hidden = true
    try {
      const out = await detectBrand(url, ctl.signal)
      if (ctl.signal.aborted) return
      const b = out.brand
      forgetDetected()
      brand.website = out.website; brand.hostname = out.hostname; brand.title = b.title || ''; brand.socials = (b.socials || []).map((s) => s.url)
      const nameInput = q('#ex-brand'), capInput = q('#ex-caption')
      if (b.name && !nameInput.value.trim()) { nameInput.value = b.name; nameInput.dataset.auto = '1'; brand.name = b.name; setErr('brand', '') }
      if (b.description && !capInput.value.trim()) { capInput.value = b.description.slice(0, 160); capInput.dataset.auto = '1'; brand.caption = capInput.value }
      // logo: keep a visitor's own upload over the website's
      const logoSrc = b.logo?.dataUrl || b.favicon?.dataUrl
      let logoImg = null
      if (logoSrc && brand.logoSource !== 'uploaded') { try { logoImg = await loadImage(logoSrc); brand.websiteLogo = { img: logoImg, from: b.logo ? b.logo.source : 'Favicon' } } catch { logoImg = null } }
      if (logoImg) { brand.logoImg = logoImg; brand.logoSource = 'website'; logoUi() }
      // colours: declared theme colours first, then the logo's own pixels
      const colors = [...(b.colors || [])]
      if ((logoImg || brand.logoImg) && colors.length < 2) {
        status('Finding your colours…'); await wait(350)
        for (const c of paletteFrom(logoImg || brand.logoImg)) if (!colors.includes(c)) colors.push(c)
      }
      if (colors.length && brand.colorsFrom !== 'user' && brand.colorsFrom !== 'upload') setColors(colors[0], colors[1] || null, b.colors?.length ? 'From your website' : 'From your logo', 'site')
      // floating website mockup
      const shotSrc = b.screenshot?.dataUrl || b.ogImage?.dataUrl
      brand.shot = null
      if (shotSrc) { status('Preparing your private preview…'); try { brand.shot = await loadImage(shotSrc) } catch { brand.shot = null } }
      else status('Preparing your private preview…')
      const found = [logoImg ? 'logo' : '', colors.length ? 'colours' : '', b.description ? 'description' : '', b.screenshot ? 'homepage' : b.ogImage ? 'social image' : '', brand.socials.length ? `${brand.socials.length} social link${brand.socials.length > 1 ? 's' : ''}` : ''].filter(Boolean)
      const fe = q('.ex-found'); fe.hidden = false
      fe.textContent = found.length ? `Found on ${out.hostname}: ${found.join(', ')}. Edit anything below.` : `We reached ${out.hostname}, but it doesn't publish brand details. Add yours below.`
      caption()
      await refresh({ reveal: true })
      if (!ctl.signal.aborted) status('Welcome to the wall.', { done: true })
    } catch (e) {
      if (ctl.signal.aborted || e.name === 'AbortError') return
      lastDetected = ''
      status('')
      setErr('website', `${e.message || "We couldn't read that website."} You can add your details by hand.`)
    } finally {
      if (ctl === detectCtl) stage.classList.remove('is-loading')
    }
  }

  // ----- brand name / caption -----
  q('#ex-brand').addEventListener('input', (e) => { e.target.dataset.auto = '0'; brand.name = e.target.value.trim(); setErr('brand', ''); refresh() })
  q('#ex-caption').addEventListener('input', (e) => { e.target.dataset.auto = '0'; brand.caption = e.target.value.trim(); caption() })

  // ----- colours -----
  function setColors(primary, accent, label, from) {
    brand.colorsFrom = from
    if (primary) { brand.primary = primary; q('#ex-primary').value = primary }
    if (accent) { brand.accent = accent; q('#ex-accent').value = accent }
    brand.colors = [primary, accent].filter(Boolean); brand.fromBrand = true
    q('#ex-colors-src').textContent = label
    syncSwatches()
  }
  function syncSwatches() { dlg.querySelectorAll('.ex-swatch').forEach((s) => s.style.setProperty('--c', s.querySelector('input').value)) }
  for (const id of ['primary', 'accent']) q(`#ex-${id}`).addEventListener('input', (e) => {
    brand[id] = e.target.value; brand.fromBrand = true; brand.colors = [brand.primary, brand.accent]; brand.colorsFrom = 'user'
    q('#ex-colors-src').textContent = 'Your choice'; syncSwatches(); refresh()
  })
  syncSwatches()

  // ----- logo upload (stays on the device) -----
  function logoUi() {
    const thumb = q('.ex-logo-thumb')
    thumb.style.backgroundImage = brand.logoImg ? `url("${brand.logoImg.src}")` : ''
    thumb.classList.toggle('has', !!brand.logoImg)
    q('#ex-logo-remove').hidden = !brand.logoImg
    q('label[for="ex-logo-file"]').textContent = brand.logoImg ? 'Replace logo' : 'Upload your logo'
  }
  q('#ex-logo-file').addEventListener('change', async (e) => {
    const file = e.target.files?.[0]; e.target.value = ''
    setErr('logo', '')
    if (!file) return
    try {
      const { img } = await readLogoFile(file)
      brand.logoImg = img; brand.logoSource = 'uploaded'; logoUi()
      status('Finding your colours…'); await wait(300)
      const pal = paletteFrom(img); if (pal.length && brand.colorsFrom !== 'user') setColors(pal[0], pal[1] || null, 'From your logo', 'upload')
      await refresh({ immediate: true }); status('Welcome to the wall.', { done: true })
    } catch (err) { setErr('logo', err.message) }
  })
  q('#ex-logo-remove').onclick = () => {
    if (brand.logoSource === 'uploaded' && brand.websiteLogo) { brand.logoImg = brand.websiteLogo.img; brand.logoSource = 'website' }
    else { brand.logoImg = null; brand.logoSource = 'none' }
    logoUi(); refresh({ immediate: true })
  }

  // ----- inline validation on blur -----
  q('#ex-name').addEventListener('blur', (e) => setErr('name', e.target.value.trim() && e.target.value.trim().length < 2 ? 'Please tell us your name.' : ''))
  q('#ex-email').addEventListener('blur', (e) => setErr('email', e.target.value.trim() && !EMAIL_RE.test(e.target.value.trim()) ? "That email doesn't look right." : ''))
  for (const id of ['name', 'email', 'phone']) q(`#ex-${id}`).addEventListener('input', () => setErr(id, ''))

  // ----- submit -----
  const form = q('.ex-form'), submitBtn = q('#ex-submit'), formErr = q('.ex-form-error')
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (submitting) return
    formErr.textContent = ''
    if (!validateStep1()) return goStep(1)
    const payload = {
      source: 'museum',
      name: q('#ex-name').value.trim(),
      email: q('#ex-email').value.trim(),
      phone: q('#ex-phone').value.trim(),
      company: brand.name,
      services: ms.value,
      budget: q('#ex-budget').value,
      timeline: q('#ex-timeline').value,
      description: q('#ex-vision').value.trim(),
      referenceUrl: noSite.checked ? '' : (brand.website || normaliseWebsite(websiteInput.value) || ''),
      contactMethod: 'Email',
      website: q('#ex-hp').value, // honeypot
      startedAt,
      submissionId,
      entry: source,
      brand: { title: brand.title, description: brand.caption, colors: brand.fromBrand ? brand.colors : [], socials: brand.socials, logo: brand.logoSource },
    }
    const errs = {}
    if (payload.name.length < 2) errs.name = 'Please tell us your name.'
    if (!EMAIL_RE.test(payload.email)) errs.email = payload.email ? "That email doesn't look right." : 'Add your work email.'
    const digits = payload.phone.replace(/\D/g, '')
    if (payload.phone && (digits.length < 8 || digits.length > 15)) errs.phone = "That number doesn't look right."
    if (!payload.services.length) errs.services = 'Choose at least one service.'
    for (const id of ['name', 'email', 'phone', 'services']) setErr(id, errs[id])
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      ;(first === 'services' ? ms.button : q(`#ex-${first}`)).focus()
      return
    }
    submitting = true; submitBtn.disabled = true; submitBtn.setAttribute('aria-busy', 'true'); submitBtn.querySelector('.ex-cta-label').textContent = 'Sending…'
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const out = await res.json().catch(() => null)
      if (res.ok && out?.ok) return success(payload)
      if (res.status === 400 && out?.errors) {
        const map = { company: 'brand', referenceUrl: 'website' }
        for (const [k, v] of Object.entries(out.errors)) setErr(map[k] || k, v)
        if (out.errors.company || out.errors.referenceUrl) goStep(1)
        formErr.textContent = 'Please check the highlighted details.'
      } else if (res.status === 429) formErr.textContent = 'Too many enquiries from this connection. Please try again in a few minutes.'
      else if (res.status === 503 && out?.error === 'not-configured') formErr.innerHTML = `Enquiries aren't connected on this version of the site yet. Please email <a href="mailto:${STUDIO}">${STUDIO}</a>.`
      else formErr.innerHTML = `Sorry — we couldn't send that just now. Please try again, or email <a href="mailto:${STUDIO}">${STUDIO}</a>.`
    } catch {
      formErr.innerHTML = `You seem to be offline. Please try again, or email <a href="mailto:${STUDIO}">${STUDIO}</a>.`
    } finally {
      submitting = false; submitBtn.disabled = false; submitBtn.removeAttribute('aria-busy'); submitBtn.querySelector('.ex-cta-label').textContent = "Let's create together"
    }
  })

  function success(p) {
    const view = q('[data-view="success"]')
    q('.ex-thanks').innerHTML = `Thank you, ${esc(p.company)}.<br>Your vision is now with our studio.<br>We'll be in touch within two working days.`
    q('[data-view="form"]').hidden = true; view.hidden = false
    view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter')
    q('.ex-scroll').scrollTo({ top: 0 })
    stage.classList.add('celebrate'); preview?.celebrate()
    view.focus({ preventScroll: true })
    submissionId = ''
  }
  q('#ex-continue').onclick = () => close()

  // ----- magnetic CTA -----
  for (const b of dlg.querySelectorAll('.ex-cta')) {
    b.addEventListener('pointermove', (e) => { if (reducedMotion() || e.pointerType !== 'mouse') return; const r = b.getBoundingClientRect(); b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 10}px`); b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 6}px`) })
    b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px') })
  }

  // ----- keep the focused field visible above the mobile keyboard -----
  dlg.addEventListener('focusin', (e) => {
    if (!isCompact() || !e.target.matches('input,select,textarea')) return
    dlg.classList.add('typing')
    setTimeout(() => e.target.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' }), 260)
  })
  dlg.addEventListener('focusout', () => setTimeout(() => { if (!dlg.contains(document.activeElement) || !document.activeElement.matches('input,select,textarea')) dlg.classList.remove('typing') }, 50))

  // ----- open / close -----
  q('.ex-close').onclick = () => close()
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); if (q('.ex-ms.open')) return ms.close(); close() })
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close() })

  let closing = false
  async function close() {
    if (!dlg.open || closing) return
    closing = true
    ms.close(); detectCtl?.abort()
    dlg.classList.add('leaving')
    await wait(380)
    dlg.classList.remove('leaving')
    dlg.close()
    preview?.stop()
    closing = false
    onClose()
  }

  function open(from = 'Museum') {
    if (dlg.open) return
    source = from
    // a fresh form view each time; the visitor's brand stays for this visit (on this device only)
    q('[data-view="form"]').hidden = false; q('[data-view="success"]').hidden = true
    stage.classList.remove('celebrate'); preview?.reset?.()
    formErr.textContent = ''
    if (!submissionId) submissionId = (crypto.randomUUID?.() || String(Math.random()).slice(2))
    startedAt = Date.now()
    onOpen()
    dlg.showModal()
    if (!preview) preview = createPreview(stage)
    preview.start()
    refresh({ immediate: true }); caption(true)
    goStep(1, !isCompact())
  }

  return { open, close, isOpen: () => dlg.open, get brandName() { return brand.name } }
}
