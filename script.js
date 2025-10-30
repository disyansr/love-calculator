const form = document.getElementById('loveForm');
const result = document.getElementById('result');
const scoreText = document.getElementById('score');
const meaningText = document.getElementById('meaningText');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name1 = document.getElementById('name1').value.trim();
  const name2 = document.getElementById('name2').value.trim();

  if (!name1 || !name2) {
    alert('Please enter both names first!');
    return;
  }

  const score = Math.floor(Math.random() * 101);

  scoreText.textContent = `${score}% Compatibility`;

  let meaning = '';
  if (score >= 80) {
    meaning = "Perfect match ♡";
  } else if (score >= 60) {
    meaning = "Real chemistry!";
  } else if (score >= 40) {
    meaning = "Something's there~";
  } else if (score >= 20) {
    meaning = "Hmm...";
  } else {
    meaning = "Uh oh...";
  }

  meaningText.textContent = meaning;
  result.classList.add('show');
});