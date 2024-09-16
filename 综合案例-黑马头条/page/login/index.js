/**
 * 目标1：验证码登录
 * 1.1 在 utils/request.js 配置 axios 请求基地址
 * 1.2 收集手机号和验证码数据
 * 1.3 基于 axios 调用验证码登录接口
 * 1.4 使用 Bootstrap 的 Alert 警告框反馈结果给用户
 */

//1.2收集手机号和验证码数据

// 1.为登陆按钮添加点击事件
document.querySelector('.btn').addEventListener('click',()=>{
  //2.获取到表单的DOM对象
  const form = document.querySelector('.login-form')
  //3.使用serialize插件收集输入框中的内容
  const data = serialize(form,{hash:true,empty:true})
  console.log('查看登陆校验收集的数据',data)
  //4.将数据使用axios发送到服务器校验
  axios({
    url:'/v1_0/authorizations',
    method:'POST',
    data
  }).then(result=>{
    // .调用写好的弹窗函数，传入相应的参数
    myAlert(true,'登陆成功')
     //1.2 登录成功后，保存 token 令牌字符串到本地，并跳转到内容列表页面
     localStorage.setItem('token',result.data.token)
     setTimeout(()=>{
     location.href = '../content/index.html'
     },1500)

    console.log('登陆成功服务器信息',result)
    
  }).catch(error=>{
     // 5.调用写好的弹窗函数，传入相应的参数
     myAlert(false,error.response.data.message)
    console.log('登陆失败服务器信息',error)
  })
   

})