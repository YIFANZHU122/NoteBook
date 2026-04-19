import axios from 'axios'
import toast from 'react-hot-toast'

axios.timeout = 5000
axios.defaults.baseURL = 'http://8.148.197.6:3000'
// 告诉浏览器, 如果发送的是 post 请求, 那么后端一定返回 json 格式的数据, 让浏览器以解析 json 的方式来解析响应体

axios.defaults.headers.post['Content-Type'] = 'application/json'

// 请求拦截器 -- 所有的请求都会被这个函数拦截下来
axios.interceptors.request.use(request => {

    // 1. 从本地存储中获取 token
    const access_token = localStorage.getItem('access_token')
    // 2. 如果 token 存在, 就将 token 放到请求头中
    if (access_token) {
        request.headers.Authorization = access_token
    }
    return request // 请求放行

})



// 响应拦截器
axios.interceptors.response.use(
    (response) => {  // http 的状态码为200时才走第一个回调
        if (response.status === 200) {
            if (response.data.code !== '1') {
                // Toast.fail(response.data.msg)
                toast.error(response.data.msg)
                return Promise.reject(response)
            }
            return Promise.resolve(response.data)
        }
    },
    (res) => { // 状态码不为 2xx
        if(res.status ===401) {
          
            const originalRequest = res.config


            // 重新请求新的短 token 和 长 token
            const refresh_token = localStorage.getItem('refresh_token')
            if(refresh_token) {
                axios.post('/user/refresh',{
                    refresh_token
                }).then(res => {
                    if(res.code === '1') {
                        localStorage.setItem('access_token', res.access_token)
                        localStorage.setItem('refresh_token', res.refresh_token)
                        // 重新请求失败的接口
                        // 更新原始请求的 Authoriztion 头
                        originalRequest.headers.Authorization = res.access_token
                        // 重新请求失败的接口
                        return axios(originalRequest)

                    }
                })
            }

        }
        if(res.status === 416) { // 长 token 失效

            toast.error(res.response.data.msg)
            setTimeout(() => {
                window.location.href = '/login'
            }, 1000)
        }

    }

)


export default axios
