const form = document.querySelector('.quiz');
const questions = Array.from(form.querySelectorAll('fieldset'));
const result = form.querySelector('.result');
const retry = form.querySelector('.retry');
const submit = form.querySelector('[type="submit"]');

form.addEventListener('submit', event => {
  event.preventDefault();
  let score = 0;
  for (const question of questions) {
    const chosen = question.querySelector('input:checked');
    const correct = chosen.value === question.dataset.answer;
    if (correct) score++;
    const feedback = question.querySelector('.feedback');
    const answer = question.querySelector('input[value="' + question.dataset.answer + '"]').parentElement.textContent.trim();
    feedback.textContent = (correct ? 'Corretto. ' : 'Risposta corretta: ' + answer + ' ') + question.dataset.reason;
    feedback.hidden = false;
    question.querySelectorAll('input').forEach(input => { input.disabled = true; });
  }
  result.textContent = 'Risposte corrette: ' + score + ' su ' + questions.length + '.';
  submit.hidden = true;
  retry.hidden = false;
  result.focus();
});

retry.addEventListener('click', () => {
  form.reset();
  for (const question of questions) {
    question.querySelectorAll('input').forEach(input => { input.disabled = false; });
    question.querySelector('.feedback').hidden = true;
  }
  result.textContent = '';
  retry.hidden = true;
  submit.hidden = false;
  questions[0].querySelector('input').focus();
});
