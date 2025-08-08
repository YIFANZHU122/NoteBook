# 移动端适配
rem : 相对于页面根元素的字体大小
例如: 根元素字体大小为 10px,  1rem = 10px, 当用户用更大的手机屏幕时, 我们需要将根元素字体大小设置

# UI库
react-vant

# css 预处理器
less

# html 标签样式重置
reset.css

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