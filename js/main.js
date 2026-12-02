// параметри валідації телефону
const PHONE_CHARS = /^\+?[\d\s()-]+$/
const PHONE_MIN_DIGITS = 10
const PHONE_MAX_DIGITS = 15
const PHONE_ERROR = 'El valor introducido tiene un formato incorrecto.'

const $ = (id) => document.getElementById(id)

// тут відповіді будуть
// я знаю що не треба його робити глобальним , так краще провіряти
window.order = {}


// перемикач степів
function showStep(id) {
  document.querySelectorAll('.step').forEach((step) => {
    step.hidden = step.id !== id
  })
  $(id).scrollIntoView({ behavior: 'smooth', block: 'start' })
}


// на практиці знаю що є ленди які можуть литися роками і лінь за них памятати і міняти , тому най буде динаміне в футері
const year = $('footer-year')
year.textContent = year.dateTime = new Date().getFullYear()


// якір на форму
document.querySelectorAll('.js-scroll-to-step').forEach((el) => {
  el.addEventListener('click', (event) => {
    event.preventDefault()
    document.querySelector('.step:not([hidden])').scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})


// валідація тел
const phone = $('phone')

function isValidPhone(value) {
  if (!PHONE_CHARS.test(value)) return false
  const digits = value.replace(/\D/g, '').length
  return digits >= PHONE_MIN_DIGITS && digits <= PHONE_MAX_DIGITS
}

// Повідомляє браузеру результат перевірки.
// setCustomValidity('') — поле валідне, з текстом — поле з помилкою
function validatePhone() {
  const value = phone.value.trim()
  phone.setCustomValidity(value === '' || isValidPhone(value) ? '' : PHONE_ERROR)
}

phone.addEventListener('input', validatePhone)
phone.addEventListener('change', validatePhone)


// крок 1 
$('participation-form').addEventListener('submit', (event) => {
  event.preventDefault()
  order.name = $('name').value.trim()
  order.email = $('email').value.trim()
  order.phone = phone.value.trim()
  showStep('step-delivery')
})


// крок 2 
const deliveryForm = $('delivery-form')
const deliverySubmit = $('delivery-submit')
const deliveryHint = $('delivery-hint')

// Як тільки вибрали будь-яку доставку — вмикаємо кнопку і ховаємо підказку.
// Слухаємо всю форму (подія change "спливає" від радіо-кнопок), а не кожну радіо-кнопку окремо.
deliveryForm.addEventListener('change', (event) => {
  if (event.target.name !== 'delivery') return
  deliverySubmit.disabled = false
  deliveryHint.hidden = true
})

// неможливо клікнути по дізабнутій кнопці . бо вона не рахує кліки , тому ловимо клік на контейнері кнопки 
$('delivery-submit-wrap').addEventListener('click', () => {
  if (!deliverySubmit.disabled) return
  deliveryHint.hidden = false
  // перезапуск анімації
  deliveryHint.classList.remove('is-shaking')
  void deliveryHint.offsetWidth
  deliveryHint.classList.add('is-shaking')
})

// відправка форми доставки
deliveryForm.addEventListener('submit', (event) => {
  event.preventDefault()
  const selected = event.target.querySelector('input[name="delivery"]:checked')
  if (!selected) return

  const today = new Date()
  order.delivery = selected.value
  order.date = today.toISOString()
  // заповнюємо форму натсупного питання 
  console.log(selected.closest('.delivery'))
  fillConfirmation(selected.closest('.delivery'), today)
  showStep('step-confirm')
})


// Дата для підтвердження 
const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
  'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня']

function formatDate(date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}


// крок 3
// заповнює дані з попереднього питання про доставку , і передає картинку 
function fillConfirmation(option, today) {
  for (const key of ['name', 'email', 'phone']) {
    $(`confirm-${key}`).textContent = order[key]
  }

  $('confirm-date').textContent = formatDate(today)

  const name = option.querySelector('.delivery__name').textContent
  $('confirm-delivery-img').src = option.querySelector('.delivery__img').src
  $('confirm-delivery-img').alt = name
  $('confirm-delivery-name').textContent = name
  $('confirm-delivery-days').textContent = option.querySelector('.delivery__days').textContent
}


// Крок 3: відправка заявки 
$('confirm-form').addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.target
  form.querySelector('button').disabled = true

  fetch(form.action, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  })
    .then((response) => {
      // щоб тільки якщо 200-299
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      showStep('step-done')
      // можна в трекер щось витрілити типу registration
    })
    .catch((error) => {
      console.error(error)
      // закоментувати на проді
      showStep('step-done')
      // розкоментувати на проді
      // showStep('step-error')
      // зараз в цьому просто нема сенсу бо в нас всерівно запит впаде в ерор а ми хочемо побачити що все гуд )
    })
})
// а це ретрай і  чистимо відповіді
$('retry-btn').addEventListener('click', () => {
  Object.keys(order).forEach((key) => delete order[key])

  $('participation-form').reset()
  deliveryForm.reset()
  deliverySubmit.disabled = true
  deliveryHint.hidden = true
  $('confirm-form').querySelector('button').disabled = false

  showStep('step-form')
})
