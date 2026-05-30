const toggleBtn = document.createElement('button');
toggleBtn.innerText = '🌙'; 
toggleBtn.className = 'theme-toggle';
document.body.appendChild(toggleBtn);

toggleBtn.onclick = function() {
  document.body.classList.toggle('dark-theme');
  
  if (document.body.classList.contains('dark-theme')) {
    toggleBtn.innerText = '☀️'; 
  } else {
    toggleBtn.innerText = '🌙'; 
  }
};