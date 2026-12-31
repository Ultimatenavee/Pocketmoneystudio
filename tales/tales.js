const cards = Array.from(document.querySelectorAll('.episode'))
const dialog = document.querySelector('#theater')
const video = dialog.querySelector('video')
const previous = dialog.querySelector('#previous')
const next = dialog.querySelector('#next')
const copy = dialog.querySelector('#copy')
const notice = dialog.querySelector('.notice')
const retry = dialog.querySelector('.retry')
let current = -1
let timer

function switchTo(index, play) {
  const card = cards[index]
  if (!card) return
  current = index
  const title = card.querySelector('.ep-title span').textContent
  document.title = 'Pocket Tales · ' + card.dataset.ep + ' ' + title
  dialog.querySelector('#num').textContent = 'POCKET TALES　/　' + card.dataset.ep
  dialog.querySelector('#episode-name').textContent = title
  previous.disabled = index === 0
  next.disabled = index === cards.length - 1
  next.classList.remove('suggest')
  notice.hidden = retry.hidden = true
  retry.querySelector('a').href = card.href
  if (!dialog.open) dialog.showModal()
  video.pause()
  video.src = card.href
  video.preload = play ? 'none' : 'metadata'
  video.load()
  if (play) video.play().catch(err => {
    if (err.name !== 'AbortError' && video.error) retry.hidden = false
  })
}
const originalTitle = document.title
function sync() {
  const key = new URL(location.href).searchParams.get('ep')
  const i = cards.findIndex(c => c.dataset.ep === key)
  if (i >= 0) switchTo(i, false)
  else if (dialog.open) {
    video.pause()
    video.removeAttribute('src')
    video.load()
    dialog.close()
    document.title = originalTitle
    current = -1
  }
}
function choose(index) {
  if (!cards[index]) return
  const url = '?ep=' + cards[index].dataset.ep
  if (dialog.open) history.replaceState(history.state, '', url)
  else history.pushState({fromShelf:true}, '', url)
  switchTo(index, true)
}
function back() {
  if (history.state?.fromShelf) history.back()
  else {
    history.replaceState(null, '', location.pathname)
    sync()
  }
}
if (typeof dialog.showModal === 'function') {
  cards.forEach((card, i) => card.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    choose(i)
  }))
  previous.onclick = () => choose(current - 1)
  next.onclick = () => choose(current + 1)
  dialog.querySelector('#back').onclick = back
  dialog.addEventListener('cancel', e => { e.preventDefault(); back() })
  dialog.addEventListener('click', e => {
    if (e.target === dialog && !e.target.matches(':hover')) back()
  })
  video.addEventListener('ended', () => {
    if (!next.disabled) next.classList.add('suggest')
  })
  video.addEventListener('play', () => next.classList.remove('suggest'))
  video.addEventListener('error', () => {
    if (video.hasAttribute('src') && video.error) retry.hidden = false
  })
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      notice.textContent = 'คัดลอกลิงก์แล้ว'
    } catch {
      notice.textContent = 'คัดลอกลิงก์จากแถบที่อยู่ของเบราว์เซอร์ได้เลย'
    }
    notice.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { notice.hidden = true }, 2300)
  }
  window.addEventListener('popstate', sync)
  sync()
}
