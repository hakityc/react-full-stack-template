import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-8">
          <h1 className="text-4xl font-bold text-center mb-8">🍽️ 美食应用</h1>
          <Routes>
            <Route path="/" element={
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-4">欢迎来到美食应用</h2>
                <p className="text-muted-foreground">这是一个使用React + Hono构建的全栈应用</p>
              </div>
            } />
            <Route path="/menu" element={
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-4">菜单页面</h2>
                <p className="text-muted-foreground">这里将显示美食菜单</p>
              </div>
            } />
            <Route path="/about" element={
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-4">关于我们</h2>
                <p className="text-muted-foreground">了解更多关于我们的信息</p>
              </div>
            } />
          </Routes>
        </div>
        <Toaster />
      </div>
    </Router>
  )
}

export default App
