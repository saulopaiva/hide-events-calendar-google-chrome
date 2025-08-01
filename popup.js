document.addEventListener('DOMContentLoaded', function() {
  // Botão para esconder eventos não aceitos
  document.getElementById('hideEvents').addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {action: "hideEvents"});
    });
  });

  // Botão para mostrar todos os eventos
  document.getElementById('showEvents').addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {action: "showEvents"});
    });
  });
});
