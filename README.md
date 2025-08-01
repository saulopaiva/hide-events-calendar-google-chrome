# Google Calendar Hide Unaccepted Events

Uma extensão para o Google Chrome que permite esconder e mostrar eventos não aceitos no Google Calendar.

## Funcionalidades

- Botão para esconder eventos não aceitos no Google Calendar
- Botão para mostrar todos os eventos novamente
- Notificação visual quando os eventos são escondidos ou mostrados

## Como instalar

1. Faça o download ou clone este repositório
2. Abra o Chrome e navegue até `chrome://extensions/`
3. Ative o "Modo do desenvolvedor" no canto superior direito
4. Clique em "Carregar sem compactação" e selecione a pasta deste projeto
5. A extensão será adicionada ao Chrome

## Como usar

1. Navegue até o Google Calendar (https://calendar.google.com/)
2. Clique no ícone da extensão na barra de ferramentas do Chrome
3. Clique em "Esconder Eventos Não Aceitos" para ocultar eventos não aceitos
4. Clique em "Mostrar Todos os Eventos" para mostrar todos os eventos novamente

## Notas técnicas

Esta extensão funciona identificando eventos não aceitos no DOM do Google Calendar e alterando sua visibilidade. Ela usa um observador de mutação para lidar com o carregamento dinâmico de eventos no calendário.

## Requisitos

- Google Chrome versão 88 ou superior
- Acesso ao Google Calendar
