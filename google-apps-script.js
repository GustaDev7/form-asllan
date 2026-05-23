// Cole este código no Google Apps Script
// Extensões → Apps Script na sua planilha Google

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet()
    const data = JSON.parse(e.postData.contents)

    // Prepara a linha com os dados
    const timestamp = new Date().toLocaleString('pt-BR')
    const row = [
      timestamp,
      data.q1 || '',
      data.q2 || '',
      data.q3 || '',
      data.q4 || '',
      data.q5 || '',
      data.q6 || '',
      data.q7 || '',
      data.q8 || '',
      data.q9 || '',
      data.q10 || '',
      data.q11 || '',
      data.q12 || '',
      data.q13 || '',
      data.q14 || '',
      data.q15 || '',
      data.q16 || '',
      data.q17 || '',
      data.q18 || '',
      data.q19 || '',
      data.q20 || '',
      data.q21 || '',
      data.q22 || ''
    ]

    // Insere a linha na planilha
    sheet.appendRow(row)

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Dados salvos com sucesso!' }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Apps Script está ativo!')
}
