/**
 * 目标：网站-更换背景
 *  1. 选择图片上传，设置body背景
 *  2. 上传成功时，"保存"图片url网址
 *  3. 网页运行后，"获取"url网址使用
 * */

// ------------------选择图片上传，设置body背景

// 1.为input组件设置内容改变事件
document.querySelector('.bg-ipt').addEventListener
('change',e=>{
  // 2.获取到所选择的文件信息
  const file = e.target.files[0]
  console.log('所选择的文件信息',file)
  // 3.设置文件对象
  const fd = new FormData()
  fd.append('img',file)
  // 4.将文件发给服务器
  axios({
    url:'http://hmajax.itheima.net/api/uploadimg',
    method:'post',
    data:fd
  }).then(result=>{
    console.log('服务器返回数据',result.data.data)
   const bgUrl =  result.data.data.url
    // 5.通过服务器返回的文件url给body设置背景图片
    document.querySelector('body').style.backgroundImage =`url(${bgUrl})`

    // 2 上传成功时，"保存"图片url网址
    // 1.设置localStorage对象，将图片的url保存到本地
    localStorage.setItem('bgUrl',bgUrl)
  })
  
})

//3. 网页运行后，"获取"url网址使用

// 1.通过localStorage获取到本地保存的url
const bgUrl = localStorage.getItem('bgUrl')
console.log('本地保存的url',bgUrl)

// 2.使用&& 判断当bgUrl不为null的时候给body赋值
bgUrl && (document.querySelector('body').style.backgroundImage = `url(${bgUrl})`)

