import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/', (c) => {
  return c.json({ message: '美食API服务运行中' })
})

app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/foods', (c) => {
  return c.json({
    foods: [
      { id: 1, name: '宫保鸡丁', price: 28, category: '川菜' },
      { id: 2, name: '麻婆豆腐', price: 18, category: '川菜' },
      { id: 3, name: '糖醋里脊', price: 32, category: '粤菜' },
    ]
  })
})

const port = 3001
console.log(`🚀 服务端运行在端口 ${port}`)

serve({
  fetch: app.fetch,
  port
})
