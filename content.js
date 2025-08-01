// Variável para rastrear o estado dos eventos
let eventsHidden = false;

// Função para esconder eventos não aceitos
function hideUnacceptedEvents() {
  // Múltiplos seletores para tentar identificar eventos não aceitos no Google Calendar
  // O Google Calendar pode ter diferentes estruturas DOM dependendo da versão
  
  let unacceptedEvents = [...document.querySelectorAll('.GTG3wb')].filter(e => !e.getAttribute('style').includes('background'));

  // Esconder os eventos encontrados
  let count = 0;
  unacceptedEvents.forEach(event => {
    event.style.display = 'none';
    count++;
  });
  
  eventsHidden = true;
  
  // Feedback visual para o usuário
  showNotification(`${count} eventos não aceitos foram escondidos`);
}

// Função para mostrar todos os eventos
function showAllEvents() {
  // Restaurar a visibilidade de todos os possíveis eventos
  let allEvents = document.querySelectorAll('.GTG3wb');
  
  // Restaurar a visibilidade
  allEvents.forEach(event => {
    event.style.display = '';
  });
  
  eventsHidden = false;
  
  // Feedback visual para o usuário
  showNotification(`Eventos foram restaurados`);
}

// Função para mostrar uma notificação temporária na página
function showNotification(message) {
  // Criar elemento de notificação
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.position = 'fixed';
  notification.style.top = '10px';
  notification.style.left = '50%';
  notification.style.transform = 'translateX(-50%)';
  notification.style.backgroundColor = '#4285f4';
  notification.style.color = 'white';
  notification.style.padding = '10px 20px';
  notification.style.borderRadius = '4px';
  notification.style.zIndex = '9999';
  
  // Adicionar ao DOM
  document.body.appendChild(notification);
  
  // Remover após 3 segundos
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Listener para mensagens do popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === "hideEvents") {
    hideUnacceptedEvents();
  } else if (request.action === "showEvents") {
    showAllEvents();
  }
});

// Observador de mutação para lidar com carregamento dinâmico do Google Calendar
const observer = new MutationObserver(function(mutations) {
  // Verificar se houve mudanças relevantes no DOM
  let relevantChanges = false;
  
  mutations.forEach(mutation => {
    // Verificar se foram adicionados novos nós
    if (mutation.addedNodes.length > 0) {
      relevantChanges = true;
    }
    
    // Verificar se houve mudanças em atributos relevantes
    if (mutation.type === 'attributes' && 
        (mutation.attributeName === 'data-eventresponse' || 
         mutation.attributeName === 'class' || 
         mutation.attributeName === 'aria-label')) {
      relevantChanges = true;
    }
  });
  
  // Se houve mudanças relevantes e os eventos estiverem escondidos, esconda os novos eventos
  if (relevantChanges && eventsHidden) {
    hideUnacceptedEvents();
  }
});

// Iniciar observação após o carregamento completo da página
window.addEventListener('load', function() {
  // Observar mudanças no DOM principal do calendário
  const calendarContainer = document.querySelector('[role="main"]');
  if (calendarContainer) {
    observer.observe(calendarContainer, { 
      childList: true, 
      subtree: true 
    });
  }
});
