const meetupDate = new Date('2026-06-05T11:00:00+05:30');

const countdownNodes = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
};

const statusLine = document.getElementById('status-line');
const messageBox = document.getElementById('message-box');
const shuffleButton = document.getElementById('shuffle-btn');
const memeTrack = document.getElementById('meme-track');
const memeDots = document.getElementById('meme-dots');
const memeCaption = document.getElementById('meme-caption');
const memePrevButton = document.getElementById('meme-prev');
const memeNextButton = document.getElementById('meme-next');
const memeViewport = document.getElementById('meme-viewport');

const funnyMessages = [
  'Panda report: cuddle quota is now dangerously close to overflow.',
  'Shinchan forecast: 100% chance of cheeky teasing and zero chance of behaving normally.',
  'Jaico radar says Delhi departure plus Lucknow arrival equals one unforgettable smile.',
  'Romantic update: butterflies have upgraded to full airport security clearance.',
  'Emergency bulletin: missing someone this much should probably count as cardio.',
  'Travel advisory: all roads, skies, and thoughts are currently leading to her.',
  'Countdown science confirms that waiting feels slower when the person is extra special.',
  'Tiny confession: the countdown is working harder than my heart right now.',
];

const memeImages = [
  {
    src: './meme/71jhSWWbxtL._AC_UF1000,1000_QL80_.jpg',
    caption: 'When the countdown says wait, but the heart says abhi milna hai.',
  },
  {
    src: './meme/Kovai-Sarala-and-Raghava-Lawrence-in-Kanchana-3.jpg',
    caption: 'Face when Saturday still feels one century away.',
  },
  {
    src: './meme/ahP9tQyB7RBKwsqD1IhWBg3lProPVm7152779.jpg',
    caption: 'Me pretending I am chill about the flight from Delhi to Lucknow.',
  },
  {
    src: './meme/d06a6c0970b1cf8215505714db22b1c6.jpg',
    caption: 'Pov: she replied and now I am smiling at walls.',
  },
  {
    src: './meme/dancing-dance-moves.gif',
    caption: 'Internal dance routine activated after booking the trip.',
  },
  {
    src: './meme/divz-divii.gif',
    caption: 'Live footage of excitement refusing to sit quietly.',
  },
  {
    src: './meme/images%20(1).jpeg',
    caption: 'Tiny drama, huge feelings, zero regrets.',
  },
  {
    src: './meme/images%20(2).jpeg',
    caption: 'That exact moment the plan becomes real-real.',
  },
  {
    src: './meme/images%20(3).jpeg',
    caption:
      'My brain all day: land safely, look nice, do not act too obsessed.',
  },
  {
    src: './meme/images%20(4).jpeg',
    caption: 'Shinchan energy with boyfriend behavior loading.',
  },
  {
    src: './meme/images%20(5).jpeg',
    caption: 'How I look waiting. How I feel inside: 100 speeding butterflies.',
  },
  {
    src: './meme/images%20(6).jpeg',
    caption: 'Peak romantic nonsense, respectfully.',
  },
  {
    src: './meme/images.jpeg',
    caption: 'Every minute closer feels personally sponsored by destiny.',
  },
  {
    src: './meme/images5.jpeg',
    caption: 'Meme support team reporting for emotional duty.',
  },
  {
    src: './meme/shinchan.gif',
    caption: 'Certified cheeky mode. Approved by cartoon chaos.',
  },
];

let messageIndex = 0;
let activeMemeIndex = 0;
let memeAutoPlayId = null;
let touchStartX = 0;

function pad(value) {
  return String(value).padStart(2, '0');
}

function renderCountdown() {
  const now = new Date();
  const difference = meetupDate.getTime() - now.getTime();

  if (difference <= 0) {
    countdownNodes.days.textContent = '00';
    countdownNodes.hours.textContent = '00';
    countdownNodes.minutes.textContent = '00';
    countdownNodes.seconds.textContent = '00';
    statusLine.textContent =
      'She is here. Stop staring at the countdown and go make the moment adorable.';
    return;
  }

  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownNodes.days.textContent = pad(days);
  countdownNodes.hours.textContent = pad(hours);
  countdownNodes.minutes.textContent = pad(minutes);
  countdownNodes.seconds.textContent = pad(seconds);

  if (days === 0 && hours < 6) {
    statusLine.textContent =
      'Final approach. Heartbeat is faster than the flight schedule now.';
  } else if (days === 0) {
    statusLine.textContent =
      'Same day alert: Lucknow is getting one very excited arrival soon.';
  } else if (days === 1) {
    statusLine.textContent =
      'One day left. Even the panda is pretending to stay calm and failing.';
  } else {
    statusLine.textContent =
      'Packing butterflies, boarding feelings, and landing straight into a cute memory.';
  }
}

function showNextMessage() {
  messageBox.textContent = funnyMessages[messageIndex];
  messageIndex = (messageIndex + 1) % funnyMessages.length;
}

function buildMemeCarousel() {
  memeTrack.innerHTML = '';
  memeDots.innerHTML = '';

  memeImages.forEach((meme, index) => {
    const slide = document.createElement('article');
    slide.className = 'carousel-slide';
    slide.innerHTML = `
      <div class="carousel-frame">
        <img src="${meme.src}" alt="Funny meme slide ${index + 1}" loading="lazy" />
        <span class="slide-tag">Meme ${index + 1}</span>
      </div>
    `;
    memeTrack.appendChild(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to meme ${index + 1}`);
    dot.addEventListener('click', () => {
      setActiveMeme(index);
      restartMemeAutoplay();
    });
    memeDots.appendChild(dot);
  });

  setActiveMeme(0);
}

function setActiveMeme(index) {
  activeMemeIndex = (index + memeImages.length) % memeImages.length;
  memeTrack.style.transform = `translateX(-${activeMemeIndex * 100}%)`;
  memeCaption.textContent = memeImages[activeMemeIndex].caption;

  [...memeDots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle('is-active', dotIndex === activeMemeIndex);
  });
}

function goToNextMeme() {
  setActiveMeme(activeMemeIndex + 1);
}

function goToPreviousMeme() {
  setActiveMeme(activeMemeIndex - 1);
}

function restartMemeAutoplay() {
  clearInterval(memeAutoPlayId);
  memeAutoPlayId = setInterval(goToNextMeme, 3200);
}

shuffleButton.addEventListener('click', showNextMessage);
memePrevButton.addEventListener('click', () => {
  goToPreviousMeme();
  restartMemeAutoplay();
});
memeNextButton.addEventListener('click', () => {
  goToNextMeme();
  restartMemeAutoplay();
});

memeViewport.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].clientX;
});

memeViewport.addEventListener('touchend', (event) => {
  const touchEndX = event.changedTouches[0].clientX;
  const travel = touchEndX - touchStartX;

  if (Math.abs(travel) < 40) {
    return;
  }

  if (travel < 0) {
    goToNextMeme();
  } else {
    goToPreviousMeme();
  }

  restartMemeAutoplay();
});

renderCountdown();
showNextMessage();
buildMemeCarousel();
restartMemeAutoplay();
setInterval(renderCountdown, 1000);
setInterval(showNextMessage, 5000);
