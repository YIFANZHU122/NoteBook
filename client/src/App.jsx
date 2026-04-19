
import WrapperRouter from './router'
import toast, { Toaster } from 'react-hot-toast'


export default function App() {
  return (
    // // 声明路由模式为 history 模式
    // <BrowserRouter>
    // {/* 路由出口，所有路由组件最终渲染到这里 */}
    //   <Routes>
    //     {/** 路由项 */}
    //     <Route path="/" element={<Navigate to="/noteClass" />} />
    //     <Route path="/login" element={<Login />} />
    //   </Routes>
    // </BrowserRouter>
    <>
    <WrapperRouter />
    <Toaster />


    </>
    

  )
}
