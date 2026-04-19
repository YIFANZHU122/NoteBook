# 移动端适配
rem : 相对于页面根元素的字体大小
例如: 根元素字体大小为 10px,  1rem = 10px, 当用户用更大的手机屏幕时, 我们需要将根元素字体大小设置

# UI库
react-vant

# css 预处理器
less

# html 标签样式重置
reset.css

# 路由传参
1. navigate('/home?id=1') useLocation(),useSearchParams() // 获取当前路由的信息
2. navigate('/home/1')  配置路由时 path: '/home/:id'  useParams() // 获取当前路由的参数
3. navigate('/home',{ 和第一种写法一样, 但是好处是不会在url中显示参数
    state:{
        id:1
    }
})

# 项目梳理
- 安装路由 react-router-dom

1. 集中式路由配置
 - 集中式路由配置, 将所有的路由配置都放在一个文件中, 方便管理
 - 路由懒加载: 将每个路由组件都用 React.lazy 包裹起来, 当路由被访问时, 才加载该路由的组件, 避免首页加载所有的组件
 （为了提高首页加载速度）

2. 开发登录页面
 - css 样式隔离 xxx.module.css
 - 发登录请求 axios (XMLHttpRequest,fetch)

 axios.post('http://192.168.3.1:3000/login')
 axios.post('/login')

3. 因为react-vant Toast 组件不兼容react19, 所以我们使用react-hot-toast 组件

4. 登录鉴权
 - 当用户未登录, 就访问首页时, 且首页在加载时会向后端发送请求
 - 后端在登录接口中生成一个令牌, 将该令牌一起返回给前端, 前端将令牌浏览器本地保存
 - 前端必须在后续所有的请求中都要携带该令牌供后端检验, 如果后端校验不成功, 就返回401状态码, 
 前端就可以知道用户未登录, 然后跳转到登录页

 - 但是 token 在规定时间后就会失效, 失效后, 前端就需要重新登录, 实现一个无感刷新 token 的效果
  - 后端在登录接口返回一个长 token , 和一个短 token; 短 token 用来做权限的校验, 长 token 用来刷新短 token 和 长 token


5. 首页 noteClass

6. 列表页 noteList
 - 手动封装下拉刷新操作, 下拉组件中监听手指的 touch 事件, 根据手指在 Y 轴上的移动距离, 来计算下拉的距离,
 从而展示头部的 下拉刷新 字样。放开手指后, 帮父组件触发重新请求的函数