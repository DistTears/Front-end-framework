/* 
一.ES标准-默认的导出和导入：
1.需求：
封装并导出基地址和求数组元素和的函数
2.默认标准使用：
(1).导出：
export default {}
(2).导入：
import 变量名 from '模块名或者路径'
3.Node.js默认支持CommonJS标准语法
如果需要使用ES标准语法，在运行模块所在文件夹新建package.json文件
并设置 {"type":"module"}


===================================================================
二.代码演示：
1.导出：
const baseURL = ''
const getArraySum = 

exports default {
  对外属性名1: baseURL,
  对外属性名2:getArraySum
}

2.导入：
import obj from '模块名或路径'
//obj 就等于 export default 导出的对象
===================================================================
*/

//导入
import obj from './utils.js'

console.log(obj)
