/**
 * Chatbot PIADS2005 — Assistente virtual com IA
 * Comunica-se com /api/chat no backend (chave da API protegida no servidor).
 */
(function () {
 'use strict';

 // Evitar inicialização duplicada
 if (window.__piadsChatbotInitialized) return;
 window.__piadsChatbotInitialized = true;

 const WELCOME_MESSAGE = 'Olá! Eu sou a Barô IA! 🌎\n\nEstou aqui para ajudar você a conhecer os países, entender seus atributos, descobrir curiosidades e aprender estratégias para vencer no Super Trunfo. Como posso ajudar?';

 const MAX_MESSAGE_LENGTH = 2000;

 // Estado
 let isOpen = false;
 let isSending = false;
 let history = [];

 // Criar estrutura DOM
 function createChatbotUI() {
 // Botão flutuante
 const fab = document.createElement('button');
 fab.className = 'chatbot-fab';
 fab.type = 'button';
 fab.setAttribute('aria-label', 'Abrir assistente virtual');
 fab.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';
 fab.addEventListener('click', toggleChat);

 // Janela do chat
 const win = document.createElement('div');
 win.className = 'chatbot-window';
 win.id = 'chatbot-window';
 win.innerHTML = `
 <div class="chatbot-header">
 <div class="chatbot-header__info">
 <div class="chatbot-header__avatar">🌎</div>
 <div>
 <div class="chatbot-header__title">Barô IA</div>
 <div class="chatbot-header__status">Online</div>
 </div>
 </div>
 <div class="chatbot-header__actions">
 <button class="chatbot-header__btn" id="chat-minimize" type="button" aria-label="Minimizar" title="Minimizar">−</button>
 <button class="chatbot-header__btn" id="chat-close" type="button" aria-label="Fechar" title="Fechar">×</button>
 </div>
 </div>
 <div class="chatbot-messages" id="chat-messages"></div>
 <div class="chatbot-input">
 <input class="chatbot-input__field" id="chat-input" type="text" placeholder="Digite sua pergunta..." maxlength="${MAX_MESSAGE_LENGTH}" autocomplete="off">
 <button class="chatbot-input__send" id="chat-send" type="button" aria-label="Enviar mensagem">
 <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
 </button>
 </div>
 `;

 document.body.appendChild(fab);
 document.body.appendChild(win);

 // Referências
 const messagesEl = document.getElementById('chat-messages');
 const inputEl = document.getElementById('chat-input');
 const sendBtn = document.getElementById('chat-send');
 const minimizeBtn = document.getElementById('chat-minimize');
 const closeBtn = document.getElementById('chat-close');

 // Event listeners
 minimizeBtn.addEventListener('click', toggleChat);
 closeBtn.addEventListener('click', toggleChat);
 sendBtn.addEventListener('click', sendMessage);
 inputEl.addEventListener('keydown', function (e) {
 if (e.key === 'Enter' && !e.shiftKey) {
 e.preventDefault();
 sendMessage();
 }
 });

 // Mensagem de boas-vindas
 addMessage(WELCOME_MESSAGE, 'ai');
 }

 function toggleChat() {
 isOpen = !isOpen;
 var win = document.getElementById('chatbot-window');
 var fab = document.querySelector('.chatbot-fab');

 if (isOpen) {
 win.classList.add('is-open');
 fab.classList.add('is-open');
 fab.setAttribute('aria-label', 'Fechar assistente virtual');
 setTimeout(function () {
 document.getElementById('chat-input').focus();
 }, 300);
 } else {
 win.classList.remove('is-open');
 fab.classList.remove('is-open');
 fab.setAttribute('aria-label', 'Abrir assistente virtual');
 }
 }

 function addMessage(text, type) {
 var messagesEl = document.getElementById('chat-messages');
 var div = document.createElement('div');
 div.className = 'chat-message chat-message--' + type;
 div.textContent = text;
 messagesEl.appendChild(div);
 scrollToBottom();
 }

 function addErrorMessage(text) {
 var messagesEl = document.getElementById('chat-messages');
 var div = document.createElement('div');
 div.className = 'chat-message chat-message--error';
 div.textContent = text;
 messagesEl.appendChild(div);
 scrollToBottom();
 }

 function showTyping() {
 var messagesEl = document.getElementById('chat-messages');
 var existing = messagesEl.querySelector('.chat-typing');
 if (existing) return;

 var div = document.createElement('div');
 div.className = 'chat-typing';
 div.innerHTML = '<div class="chat-typing__dot"></div><div class="chat-typing__dot"></div><div class="chat-typing__dot"></div>';
 messagesEl.appendChild(div);
 scrollToBottom();
 }

 function hideTyping() {
 var messagesEl = document.getElementById('chat-messages');
 var typing = messagesEl.querySelector('.chat-typing');
 if (typing) typing.remove();
 }

 function scrollToBottom() {
 var messagesEl = document.getElementById('chat-messages');
 messagesEl.scrollTop = messagesEl.scrollHeight;
 }

 function setInputEnabled(enabled) {
 var inputEl = document.getElementById('chat-input');
 var sendBtn = document.getElementById('chat-send');
 inputEl.disabled = !enabled;
 sendBtn.disabled = !enabled;
 isSending = !enabled;
 }

 async function sendMessage() {
 var inputEl = document.getElementById('chat-input');
 var message = inputEl.value.trim();

 if (!message || isSending) return;

 if (message.length > MAX_MESSAGE_LENGTH) {
 addErrorMessage('Mensagem muito longa. Máximo de ' + MAX_MESSAGE_LENGTH + ' caracteres.');
 return;
 }

 // Adicionar mensagem do usuário
 addMessage(message, 'user');
 inputEl.value = '';

 // Adicionar ao histórico
 history.push({ role: 'user', content: message });
 // Limitar histórico local
 if (history.length > 20) {
 history = history.slice(-20);
 }

 // Mostrar indicador de carregamento
 showTyping();
 setInputEnabled(false);

 try {
 var response = await fetch('/api/chat', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 message: message,
 history: history.slice(0, -1) // Não incluir a mensagem atual (já foi adicionada)
 })
 });

 var data = await response.json();

 hideTyping();

 if (!response.ok) {
 addErrorMessage(data.error || 'Erro ao obter resposta. Tente novamente.');
 return;
 }

 if (data.reply) {
 addMessage(data.reply, 'ai');
 history.push({ role: 'assistant', content: data.reply });
 } else {
 addErrorMessage('Resposta vazia do assistente.');
 }
 } catch (error) {
 hideTyping();
 console.error('Erro no chatbot:', error);
 addErrorMessage('Erro de conexão. Verifique sua internet e tente novamente.');
 } finally {
 setInputEnabled(true);
 document.getElementById('chat-input').focus();
 }
 }

 function escapeHtml(text) {
 var div = document.createElement('div');
 div.textContent = text;
 return div.innerHTML;
 }

 // Inicializar quando o DOM estiver pronto
 if (document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded', createChatbotUI);
 } else {
 createChatbotUI();
 }
})();