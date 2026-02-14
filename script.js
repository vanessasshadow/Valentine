// State management
let currentTheme = 'hearts';
let loveNotes = JSON.parse(localStorage.getItem('loveNotes')) || [];

// Theme emojis
const themes = {
  hearts: '❤️',
  roses: '🌹',
  stars: '⭐'
};

// DOM Elements
const modeBtns = document.querySelectorAll('.mode-btn');
const sendMode = document.getElementById('send-mode');
const receiveMode = document.getElementById('receive-mode');
const themeBtns = document.querySelectorAll('.theme-btn');
const sendBtn = document.getElementById('send-btn');
const recipientInput = document.getElementById('recipient');
const messageInput = document.getElementById('message');
const sentConfirmation = document.getElementById('sent-confirmation');
const lovebox = document.getElementById('lovebox');
const badge = document.getElementById('badge');
const loveNoteDisplay = document.getElementById('love-note-display');
const closeNoteBtn = document.getElementById('close-note');
const noteFrom = document.getElementById('note-from');
const noteMessage = document.getElementById('note-message');
const animationOverlay = document.getElementById('animation-overlay');

// Initialize
updateBadge();

// Mode switching
modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    
    // Update active button
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Show/hide panels
    if (mode === 'send') {
      sendMode.classList.add('active');
      receiveMode.classList.remove('active');
    } else {
      sendMode.classList.remove('active');
      receiveMode.classList.add('active');
      updateBadge();
    }
  });
});

// Theme selection
themeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    themeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTheme = btn.dataset.theme;
  });
});

// Send love note
sendBtn.addEventListener('click', () => {
  const recipient = recipientInput.value.trim();
  const message = messageInput.value.trim();
  
  if (!recipient || !message) {
    alert('Please fill in both recipient and message!');
    return;
  }
  
  // Create note object
  const note = {
    id: Date.now(),
    from: recipient,
    message: message,
    theme: currentTheme,
    timestamp: new Date().toISOString(),
    read: false
  };
  
  // Save to localStorage
  loveNotes.unshift(note);
  localStorage.setItem('loveNotes', JSON.stringify(loveNotes));
  
  // Show confirmation
  sentConfirmation.classList.add('show');
  
  // Clear form
  recipientInput.value = '';
  messageInput.value = '';
  
  // Hide confirmation after 3 seconds
  setTimeout(() => {
    sentConfirmation.classList.remove('show');
  }, 3000);
  
  // Update badge
  updateBadge();
});

// Open lovebox
lovebox.addEventListener('click', () => {
  const unreadNotes = loveNotes.filter(note => !note.read);
  
  if (unreadNotes.length === 0) {
    alert('No new love notes! Ask someone to send you one ❤️');
    return;
  }
  
  // Get the latest unread note
  const note = unreadNotes[0];
  
  // Open animation
  lovebox.classList.add('opening');
  
  setTimeout(() => {
    // Show the note
    showLoveNote(note);
    
    // Mark as read
    const noteIndex = loveNotes.findIndex(n => n.id === note.id);
    if (noteIndex !== -1) {
      loveNotes[noteIndex].read = true;
      localStorage.setItem('loveNotes', JSON.stringify(loveNotes));
    }
    
    // Update badge
    updateBadge();
    
    // Reset lovebox
    setTimeout(() => {
      lovebox.classList.remove('opening');
    }, 500);
  }, 800);
});

// Show love note with animation
function showLoveNote(note) {
  noteFrom.textContent = note.from;
  noteMessage.textContent = note.message;
  loveNoteDisplay.classList.add('show');
  
  // Trigger theme animation
  createThemeAnimation(note.theme);
}

// Close love note
closeNoteBtn.addEventListener('click', () => {
  loveNoteDisplay.classList.remove('show');
  animationOverlay.innerHTML = '';
});

// Create theme-based animations
function createThemeAnimation(theme) {
  const emoji = themes[theme];
  const count = 30;
  
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      createFloatingEmoji(emoji);
    }, i * 100);
  }
}

function createFloatingEmoji(emoji) {
  const element = document.createElement('div');
  element.textContent = emoji;
  element.className = 'heart-float';
  element.style.left = Math.random() * 100 + '%';
  element.style.animationDuration = (Math.random() * 2 + 3) + 's';
  element.style.fontSize = (Math.random() * 20 + 20) + 'px';
  
  animationOverlay.appendChild(element);
  
  setTimeout(() => {
    element.remove();
  }, 5000);
}

// Update notification badge
function updateBadge() {
  const unreadCount = loveNotes.filter(note => !note.read).length;
  
  if (unreadCount > 0) {
    badge.textContent = unreadCount;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

// Close note when clicking outside
loveNoteDisplay.addEventListener('click', (e) => {
  if (e.target === loveNoteDisplay) {
    loveNoteDisplay.classList.remove('show');
    animationOverlay.innerHTML = '';
  }
});
