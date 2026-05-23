# 📊 Integração Google Sheets - Passo a Passo

## ✅ O que fazer agora

### 1️⃣ Criar Planilha Google

1. Acesse [Google Sheets](https://sheets.google.com)
2. **Crie uma nova planilha** (clique em `+`)
3. **Nomeie como**: `Asllan Republic - Respostas`
4. **Na primeira linha** (linha 1), adicione estes headers:

```
A1: timestamp
B1: q1    C1: q2    D1: q3    E1: q4    F1: q5
G1: q6    H1: q7    I1: q8    J1: q9    K1: q10
L1: q11   M1: q12   N1: q13   O1: q14   P1: q15
Q1: q16   R1: q17   S1: q18   T1: q19   U1: q20
V1: q21   W1: q22
```

---

### 2️⃣ Criar Google Apps Script

1. Com a planilha **aberta**, clique em **Extensões** → **Apps Script**
2. **Apague todo o código** que vem por padrão
3. **Cole este código inteiro:**

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet()
    const data = JSON.parse(e.postData.contents)

    const timestamp = new Date().toLocaleString('pt-BR')
    const row = [
      timestamp,
      data.q1 || '', data.q2 || '', data.q3 || '', data.q4 || '', data.q5 || '',
      data.q6 || '', data.q7 || '', data.q8 || '', data.q9 || '', data.q10 || '',
      data.q11 || '', data.q12 || '', data.q13 || '', data.q14 || '', data.q15 || '',
      data.q16 || '', data.q17 || '', data.q18 || '', data.q19 || '', data.q20 || '',
      data.q21 || '', data.q22 || ''
    ]

    sheet.appendRow(row)

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Apps Script ativo!')
}
```

4. **Salve** (Ctrl+S)
5. Clique em **Deploy** (botão azul no topo)
6. Selecione **Type** → escolha `Web app`
7. Configure:
   - **Execute as:** Sua conta Google
   - **Who has access:** Anyone
8. Clique em **Deploy**
9. **Copie a URL gerada** (será algo como `https://script.google.com/macros/d/AKfycbx.../usercripts`)

---

### 3️⃣ Adicionar URL no Formulário

1. Abra o arquivo: `src/App.jsx`
2. Na **linha 5**, procure por:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/d/SEU_DEPLOYMENT_ID/usercripts'
   ```
3. **Substitua** `SEU_DEPLOYMENT_ID` pela URL completa que você copiou
   - Exemplo:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/d/AKfycbx123abc456def/usercripts'
   ```
4. **Salve o arquivo** (Ctrl+S)

---

### 4️⃣ Testar

1. Abra o navegador onde o formulário está rodando
2. Preencha e envie o formulário
3. Você verá a mensagem **"Enviar Respostas ✓"** mudar para **"Enviando..."**
4. Depois aparecerá a tela de sucesso ✨
5. **Verifique sua planilha Google** — os dados devem estar lá! 🎉

---

## 🔍 Troubleshooting

**P: Aparece erro ao enviar?**
- ✅ Verifique se a URL está correta em `src/App.jsx`
- ✅ Verifique se o Apps Script foi deployado como **Web app**
- ✅ Verifique se a permissão é **Anyone**

**P: Os dados não aparecem na planilha?**
- ✅ Verifique se os headers estão na primeira linha
- ✅ Tente abrir o console do navegador (F12) e procure por erros
- ✅ Verifique se o Google Apps Script tem permissão para editar a planilha

**P: Posso testar a URL do Apps Script?**
- Sim! Acesse a URL no navegador — deve mostrar "Apps Script ativo!"

---

## 🎯 Pronto!

Agora seu formulário está **100% integrado com Google Sheets**! 🚀

Cada vez que alguém enviar respostas, elas irão direto para sua planilha, com timestamp automático.
