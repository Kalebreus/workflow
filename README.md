# Laboratório n8n · Webhooks e HTTP Requests

Atividade de aula em português. O navegador envia uma cidade ao Webhook do n8n. O nó HTTP Request consulta a API Open-Meteo e o workflow devolve a temperatura em JSON.

## Experimentar

Abra `index.html` no navegador e use o simulador. Para consultar a temperatura real, importe [workflow-n8n.json](workflow-n8n.json) no editor do n8n com **Import from File**. No nó Webhook, copie a **Test URL**, clique em **Listen for test event** e cole a URL no formulário do site. Se o navegador bloquear a chamada ao abrir o arquivo diretamente, sirva a pasta com `python3 -m http.server 8000` e abra `http://localhost:8000`.
