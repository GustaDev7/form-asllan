# Asllan Republic — Formulário Estratégico

Um formulário mobile-first moderno e atraente para coleta de informações estratégicas da Asllan Republic, construído com React, Vite e Tailwind CSS.

## 🎯 Características

- **Mobile-first Design**: Responsivo e otimizado para todos os dispositivos
- **4 Seções**: Divisão inteligente de 22 perguntas em 4 temas estratégicos
- **Progresso Visual**: Barra de progresso dinâmica mostrando respostas
- **Animações Suaves**: Transições elegantes e feedback visual
- **Design Elegante**: Cores e tipografia inspiradas na marca Asllan
- **Validação em Tempo Real**: Feedback sobre perguntas respondidas
- **Tela de Sucesso**: Celebração ao final do formulário

## 📋 Seções do Formulário

1. **Quem é você** (7 perguntas)
   - Identidade, trajetória e características pessoais

2. **Seu público e posicionamento** (5 perguntas)
   - Cliente ideal, diferencial no mercado

3. **Conteúdo e mercado** (5 perguntas)
   - Estratégia de vídeos e conteúdo

4. **Provas e arsenal** (5 perguntas)
   - Histórias, depoimentos e argumentos de venda

## 🚀 Como Usar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

O projeto abrirá em `http://localhost:3000`

### Build

```bash
npm run build
```

## 🎨 Design e Personalização

### Cores
- **Brand Dark**: `#1a1a1a` (preto)
- **Brand Gold**: `#d4af37` (dourado)
- **Brand Light**: `#f5f1e8` (bege claro)

Customize as cores em `tailwind.config.js`

### Componentes

- `Header.jsx` - Cabeçalho principal
- `ProgressBar.jsx` - Barra de progresso
- `FormSection.jsx` - Seção do formulário
- `FormField.jsx` - Campo individual de pergunta

## 📱 Responsividade

O formulário é totalmente responsivo:
- **Mobile**: Otimizado para telas pequenas
- **Tablet**: Layout adaptado
- **Desktop**: Experiência completa em telas maiores

## 💾 Dados do Formulário

As perguntas são definidas em `src/data/formData.js` e podem ser facilmente modificadas ou expandidas.

## 🔄 Fluxo de Navegação

1. Usuário inicia no formulário
2. Responde perguntas seção por seção
3. Barra de progresso atualiza em tempo real
4. Botões navegam entre seções
5. Última seção mostra botão "Enviar"
6. Tela de sucesso aparece após envio

## 📊 Dados Coletados

Os dados do formulário são armazenados no estado do React e podem ser facilmente integrados com um backend via:

```javascript
// Em App.jsx, função handleSubmit()
const response = await fetch('/api/submit-form', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
```

## 🎯 Próximos Passos

- [ ] Integrar com backend para armazenar respostas
- [ ] Adicionar validação de campos obrigatórios
- [ ] Implementar autosave das respostas
- [ ] Adicionar temas personalizáveis
- [ ] Analytics de conclusão do formulário
