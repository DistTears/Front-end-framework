

//1.创建基地址
const baseURL = 'http'

//2.创建数组之和的函数
const getArraySum = array =>{
  array.reduce((sum,items)=>{
    sum+=items
  },0)
}

//3.导出
module.exports = {
  url:baseURL,
  arraySum : getArraySum
}