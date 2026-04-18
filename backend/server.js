const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config({ path: path.resolve(__dirname, '../.env') })

const app = express()
app.use(cors())
app.use(express.json())

// Contexto por conversa (em memória, para simplicidade)
let conversationContext = []

app.post('/chat', async (req, res) => {
  const { message, context } = req.body

  // Atualizar contexto
  conversationContext = context || []
  conversationContext.push({ role: 'user', content: message })

  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error('Missing OPENROUTER_API_KEY in .env')
  }

  try {
    const baseUrl = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || 'gpt-oss-20b',
        messages: conversationContext
      })
    })

    const data = await response.json()

    console.log('API Response:', data)  // Debug log

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status} - ${data.error?.message || 'Unknown error'}`)
    }

    if (!data.choices || data.choices.length === 0) {
      throw new Error('No response from LLM')
    }

    const botResponse = data.choices[0].message.content

    // Adicionar resposta ao contexto
    conversationContext.push({ role: 'assistant', content: botResponse })

    res.json({ response: botResponse })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Erro interno do servidor' })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})