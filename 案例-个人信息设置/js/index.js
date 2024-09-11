/**
 * 目标1：信息渲染
 *  1.1 获取用户的数据
 *  1.2 回显数据到标签上
 * */
// 1.axios获取服务器中的数据
const creator = '播仔'
axios({
  url:'http://hmajax.itheima.net/api/settings',
  method:'GET',
  params:{
    creator
  }
}).then(result=>{
  // 2.获取服务器返回的数据
  const data = result.data.data
  console.log('服务器返回的数据',data)
  // 3.遍历数据
  Object.keys(data).forEach(key=>{
    // 针对头像和性别做特殊处理
    if(key === 'avatar'){
      document.querySelector('.prew').src = data[key]
    }else if(key === 'gender' ){
     const radios =  document.querySelectorAll('.gender')
     console.log('性别单选框',radios)
    radios[ data[key]].checked = 'true'
    }else{
      // 其他都都是用类名=属性名的方式命名
      document.querySelector(`.${key}`).value = data[key]
    }
  })
  
})

/**
 * 目标2：修改头像
 *  2.1 获取头像文件
 *  2.2 提交服务器并更新头像
 * */
// 1.为更换头像的input添加内容改变事件
document.querySelector('.upload').addEventListener
('change',e=>{
  // 获取到选取的那个文件
  const bgUrl = e.target.files[0]
  console.log('选择的照片',bgUrl)
  // 设置文件对象
  const fd = new FormData()
  fd.append('avatar',bgUrl)
  fd.append('creator',creator)
  // 向服务器发送文件，保存
  axios({
    url:'http://hmajax.itheima.net/api/avatar',
    method:'PUT',
    data:fd
  }).then(result=>{
    // 获取服务器返回的URL路径
    const bgUrl = result.data.data.url
    console.log('服务器返回的url',bgUrl)
    // 渲染
    document.querySelector('.prew').src = bgUrl
    
  })
  
})

/**
 * 目标3：提交表单
 *  3.1 收集表单信息
 *  3.2 提交到服务器保存
 */

// 1.为提交添加点击事件
document.querySelector('.submit').addEventListener
('click',()=>{
  // 2.获取表单DOM对象
  const form = document.querySelector('.user-form')
  //3.获取到表单中控件的所有数据
  const userObj = serialize(form,{hash:true,empty:true})
  // 4.对数据进行修改
  userObj.creator = creator
  userObj.gender = +userObj.gender
  console.log('获取表单数据',userObj)
  // 5.将数据保存到服务器
  axios({
    url:'http://hmajax.itheima.net/api/settings',
    method:'PUT',
    data:userObj
  }).then(result=>{
    console.log('后端返回的数据',result)

    /**
 * 目标4：结果提示
 *  4.1 创建toast对象
 *  4.2 调用show方法->显示提示框
 */
const toastDom = document.querySelector('.my-toast')
const toast = new bootstrap.Toast(toastDom)

toast.show()
  })
  
})

