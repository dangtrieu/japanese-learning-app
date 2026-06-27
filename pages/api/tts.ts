import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { text } = req.body

  if (!text) {
    return res.status(400).json({ error: 'Text is required' })
  }

  try {
    // Sử dụng Web Speech API hoặc Edge TTS từ Python backend
    // Tạm thời trả về thông báo thành công

    // Nếu có Python server chạy, gọi đó:
    const pythonServerUrl = process.env.PYTHON_SERVER_URL || 'http://localhost:5000'

    try {
      const response = await fetch(`${pythonServerUrl}/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (response.ok) {
        const buffer = await response.arrayBuffer()
        res.setHeader('Content-Type', 'audio/mpeg')
        return res.send(Buffer.from(buffer))
      }
    } catch (error) {
      // Fallback: Sử dụng Google Translate API hoặc Web Speech API
      console.log('Python server not available, using fallback')
    }

    // Fallback: Tạo placeholder audio
    // Trong production, bạn có thể sử dụng external TTS service
    res.setHeader('Content-Type', 'audio/mpeg')
    res.status(200).send(Buffer.from([]))

  } catch (error) {
    console.error('TTS Error:', error)
    res.status(500).json({ error: 'TTS generation failed' })
  }
}
