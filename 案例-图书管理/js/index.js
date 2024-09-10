/**
 * 目标1：渲染图书列表
 *  1.1 获取数据
 *  1.2 渲染数据
 */
// 声明一个外号
const creator = 'cl'
// 把渲染图书写在一个函数中
function getBooksList() {
  // 1.使用axios获取数据
  axios({
    url: 'http://hmajax.itheima.net/api/books',
    params:{
      creator,
    }
  }).then(result=>{
    // 查看服务器返回数据是否正确
    console.log('服务器返回数据',result)
    const books = result.data.data
    console.log('查看图书数据',books)
    // 将图书数据渲染至浏览器中
    const data = books.map((item,index)=>{
      return `<tr>
          <td>${index+1}</td>
          <td>${item.bookname}</td>
          <td>${item.author}</td>
          <td>${item.publisher}</td>
          <td data-id = ${item.id}>
            <span class="del">删除</span>
            <span class="edit">编辑</span>
          </td>
        </tr>`
    }).join('')
    // 获取表格dom对象
    const tbody = document.querySelector('.list')
    tbody.innerHTML = data
  })
}
// 执行一次列表渲染
getBooksList()

/**
 * 目标2：新增图书
 *  2.1 新增弹框->显示和隐藏
 *  2.2 收集表单数据，并提交到服务器保存
 *  2.3 刷新图书列表
 */
// 1.获取到弹窗的对象
const modalDom = document.querySelector('.add-modal')
const modal = new bootstrap.Modal(modalDom)
console.log('弹窗DOM',modal)

// 2.为弹窗的保存按钮设置点击事件
document.querySelector('.add-btn').addEventListener
('click',()=>{
  // 表单的DOM对象
  const form = document.querySelector('.add-form')
  console.log('表单的DOM',form)
  // 获取表单中的数据
  const booksData = serialize(form,{hash:true,empty:true})
  console.log('表单中的数据',booksData)
  // 将表单中的数据发送给服务器
  axios({
    url:'http://hmajax.itheima.net/api/books',
    method:'POST',
    data:{
      ...booksData,
      creator
    }
  }).then(result=>{
  console.log('后端返回的数据',result)
  // 进行页面的渲染
  getBooksList()
  // 清空表单中的数据输入
  form.reset()
  // 隐藏弹窗
  modal.hide()
  })
})

/**
 * 目标3：删除图书
 *  3.1 删除元素绑定点击事件->获取图书id
 *  3.2 调用删除接口
 *  3.3 刷新图书列表
 */
// 1.获取图书列表父类的DOM对象
const list = document.querySelector('.list')
// 2.为父类添加事件委托
list.addEventListener('click',e=>{
  // 获取点击的那个子类对象
  const tr = e.target
  // 只有点击删除的时候，才响应
  if(e.target.classList.contains('del')){
    console.log('点击了',tr)

    // 获取到点击对象的图书id
    const id = tr.parentNode.dataset.id
    console.log('该图书的id',id)

    // 将该id作为参数传入服务器执行删除
    axios({
      url:`http://hmajax.itheima.net/api/books/${id}`,
      method:'DELETE'
    }).then(result=>{
      console.log('服务器返回的数据',result)
      // 刷新页面
      getBooksList()
      // 给出提示，删除成功
      alert(result.data.message)
      
    })
    
  }
  
})


/**
 * 目标4：编辑图书
 *  4.1 编辑弹框->显示和隐藏
 *  4.2 获取当前编辑图书数据->回显到编辑表单中
 *  4.3 提交保存修改，并刷新列表
 */
// 4.1 编辑弹框->显示和隐藏
const editDom = document.querySelector('.edit-modal')
const editModal = new bootstrap.Modal(editDom)
// 编辑元素->点击->弹框显示
document.querySelector('.list').addEventListener('click', e => {
  // 判断点击的是否为编辑元素
  if (e.target.classList.contains('edit')) {
    // 4.2 获取当前编辑图书数据->回显到编辑表单中
    const theId = e.target.parentNode.dataset.id
    axios({
      url: `http://hmajax.itheima.net/api/books/${theId}`
    }).then(result => {
      const bookObj = result.data.data
      // document.querySelector('.edit-form .bookname').value = bookObj.bookname
      // document.querySelector('.edit-form .author').value = bookObj.author
      // 数据对象“属性”和标签“类名”一致
      // 遍历数据对象，使用属性去获取对应的标签，快速赋值
      const keys = Object.keys(bookObj) // ['id', 'bookname', 'author', 'publisher']
      keys.forEach(key => {
        document.querySelector(`.edit-form .${key}`).value = bookObj[key]
      })
    })
    editModal.show()
  }
})
// 修改按钮->点击->隐藏弹框
document.querySelector('.edit-btn').addEventListener('click', () => {
  // 4.3 提交保存修改，并刷新列表
  const editForm = document.querySelector('.edit-form')
  const { id, bookname, author, publisher } = serialize(editForm, { hash: true, empty: true})
  // 保存正在编辑的图书id，隐藏起来：无需让用户修改
  // <input type="hidden" class="id" name="id" value="84783">
  axios({
    url: `http://hmajax.itheima.net/api/books/${id}`,
    method: 'PUT',
    data: {
      bookname,
      author,
      publisher,
      creator
    }
  }).then(() => {
    // 修改成功以后，重新获取并刷新列表
    getBooksList()

    // 隐藏弹框
    editModal.hide()
  })
})



