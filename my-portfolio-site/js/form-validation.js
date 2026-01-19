function validateBookingForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const checkIn = document.getElementById('check-in').value;
  const checkOut = document.getElementById('check-out').value;

  if (!name || !email || !checkIn || !checkOut) {
    alert('Пожалуйста, заполните все поля.');
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Введите корректный email.');
    return false;
  }

  if (new Date(checkIn) >= new Date(checkOut)) {
    alert('Дата выезда должна быть позже даты заезда.');
    return false;
  }

  alert('Спасибо! Ваш запрос отправлен. Мы свяжемся с вами soon!');
  return true;
}

document.getElementById('booking-form')?.addEventListener('submit', function(e) {
  if (!validateBookingForm()) e.preventDefault();
});