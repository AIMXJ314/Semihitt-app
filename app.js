const workouts = [
  {
    minutes: 5,
    name: '5 minute reset',
    summary: 'A fast bodyweight wake-up for short stops.',
    exercises: [
      'March in place for 60 seconds to warm up.',
      'Do 10 slow bodyweight squats beside your truck.',
      'Do 10 wall or bumper push-ups.',
      'Hold a gentle standing hamstring stretch for 30 seconds per leg.',
      'Breathe deeply and shake out your arms before driving again.'
    ]
  },
  {
    minutes: 10,
    name: '10 minute burner',
    summary: 'Simple rounds to raise your heart rate safely.',
    exercises: [
      'Warm up with 90 seconds of easy marching.',
      'Complete 3 rounds: 12 squats, 10 incline push-ups, and 20 step-back lunges.',
      'Rest 30 seconds between rounds and drink water if needed.',
      'Finish with shoulder rolls and calf stretches.'
    ]
  },
  {
    minutes: 20,
    name: '20 minute full break',
    summary: 'A longer break workout for strength and mobility.',
    exercises: [
      'Warm up for 3 minutes with marching, arm circles, and hip circles.',
      'Complete 4 rounds: 15 squats, 12 incline push-ups, 20 lunges, and a 30 second plank.',
      'Rest 45 seconds between rounds.',
      'Cool down with hamstring, chest, calf, and neck stretches.'
    ]
  }
];

const workoutGrid = document.querySelector('#workout-grid');
const selectedWorkoutText = document.querySelector('#selected-workout');
const timerDisplay = document.querySelector('#timer-display');
const startPauseButton = document.querySelector('#start-pause');
const restartButton = document.querySelector('#restart');
const completeButton = document.querySelector('#complete');
const exerciseList = document.querySelector('#exercise-list');
const streakCount = document.querySelector('#streak-count');
const resetStreakButton = document.querySelector('#reset-streak');

let selectedWorkout = null;
let secondsLeft = 0;
let timerId = null;
let streak = Number(localStorage.getItem('semihitt-streak')) || 0;

streakCount.textContent = streak;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function renderWorkouts() {
  workoutGrid.innerHTML = '';

  workouts.forEach((workout) => {
    const card = document.createElement('button');
    card.className = 'workout-card';
    card.type = 'button';
    card.innerHTML = `<strong>${workout.minutes} minutes</strong><span>${workout.summary}</span>`;
    card.addEventListener('click', () => selectWorkout(workout, card));
    workoutGrid.appendChild(card);
  });
}

function selectWorkout(workout, selectedCard) {
  selectedWorkout = workout;
  secondsLeft = workout.minutes * 60;
  stopTimer();

  document.querySelectorAll('.workout-card').forEach((card) => card.classList.remove('active'));
  selectedCard.classList.add('active');

  selectedWorkoutText.textContent = workout.name;
  timerDisplay.textContent = formatTime(secondsLeft);
  startPauseButton.disabled = false;
  restartButton.disabled = false;
  completeButton.disabled = false;
  startPauseButton.textContent = 'Start';

  exerciseList.innerHTML = '';
  workout.exercises.forEach((exercise) => {
    const item = document.createElement('li');
    item.textContent = exercise;
    exerciseList.appendChild(item);
  });
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function startTimer() {
  if (!selectedWorkout || timerId) return;

  startPauseButton.textContent = 'Pause';
  timerId = setInterval(() => {
    secondsLeft -= 1;
    timerDisplay.textContent = formatTime(secondsLeft);

    if (secondsLeft <= 0) {
      stopTimer();
      startPauseButton.textContent = 'Start';
      timerDisplay.textContent = '00:00';
      addStreakDay();
      alert('Workout complete! Your streak went up by 1 day.');
    }
  }, 1000);
}

function addStreakDay() {
  streak += 1;
  localStorage.setItem('semihitt-streak', streak);
  streakCount.textContent = streak;
}

startPauseButton.addEventListener('click', () => {
  if (timerId) {
    stopTimer();
    startPauseButton.textContent = 'Start';
  } else {
    startTimer();
  }
});

restartButton.addEventListener('click', () => {
  if (!selectedWorkout) return;
  stopTimer();
  secondsLeft = selectedWorkout.minutes * 60;
  timerDisplay.textContent = formatTime(secondsLeft);
  startPauseButton.textContent = 'Start';
});

completeButton.addEventListener('click', () => {
  if (!selectedWorkout) return;
  stopTimer();
  addStreakDay();
  startPauseButton.textContent = 'Start';
  alert('Nice work! Your streak went up by 1 day.');
});

resetStreakButton.addEventListener('click', () => {
  streak = 0;
  localStorage.setItem('semihitt-streak', streak);
  streakCount.textContent = streak;
});

renderWorkouts();
