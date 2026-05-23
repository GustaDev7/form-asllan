# Integração com Google Sheets

## 📋 Passo 1: Criar a Planilha Google

1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha chamada **"Asllan Republic - Respostas"**
3. Na primeira linha, adicione os headers:
   - A1: `timestamp`
   - B1: `q1` (nome)
   - C1: `q2` (papéis na vida)
   - D1: `q3` (característica marcante)
   - E1: `q4` (quem era antes)
   - F1: `q5` (momento decisivo)
   - G1: `q6` (desafios)
   - H1: `q7` (descoberta)
   - I1: `q8` (cliente ideal)
   - J1: `q9` (maior dor/desejo)
   - K1: `q10` (transformação)
   - L1: `q11` (o que atrapalha)
   - M1: `q12` (por que comprar)
   - N1: `q13` (vídeo performou)
   - O1: `q14` (assuntos)
   - P1: `q15` (criadores admirados)
   - Q1: `q16` (o que NÃO quer)
   - R1: `q17` (objetivo)
   - S1: `q18` (histórias clientes)
   - T1: `q19` (depoimentos)
   - U1: `q20` (argumento compra vs aluguel)
   - V1: `q21` (histórias pessoais)
   - W1: `q22` (mídia/feito notável)

4. Copie o ID da planilha da URL:
   - URL: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`
   - Guarde o `[SHEET_ID]`

## 📌 Passo 2: Criar Google Apps Script

1. Abra a planilha
2. Clique em **Extensões** → **Apps Script**
3. Apague todo o código
4. Cole este código (veja `google-apps-script.js`)
5. Clique em **Deploy** → **New Deployment**
6. Selecione **Type: Web app**
7. Configure:
   - Execute as: Sua conta Google
   - Who has access: Anyone
8. Clique em **Deploy**
9. Copie a URL gerada (será algo como `https://script.google.com/macros/d/.../usercripts`)
10. Guarde essa URL — será usada no código React

## 🔗 Passo 3: Adicionar URL ao Formulário

Abra o arquivo `src/App.jsx` e procure por:
```javascript
const GOOGLE_SCRIPT_URL = 'https://SEU_URL_AQUI'
```

Cole a URL do seu Apps Script lá.

## ✅ Pronto!

Agora quando alguém enviar o formulário, os dados irão direto para sua planilha Google Sheets!
