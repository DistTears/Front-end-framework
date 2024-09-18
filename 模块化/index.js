/* 
一.模块化：
1.定义：
在node.js中，每个文件都被视为一个单独的模块
2.概念：
项目是由多个模块文件组成的
3.好处：
提高代码复用性，按需加载，独立作用域
4.使用：
需要标准语法导出和导入进行使用
5.使用：
(1).导出：
module.exports = {}
(2).导入：
require('模块名或路径)
6.模块名或路径：
(1).内置模块：
直接写名字(例如：fs，path，http)
(2).自定义模块：
写模块文件路径(例如：./utils.js)
=============================================================
*/

//1.将该js文件定义一个基地址属性和计算函数之和的方法
const baseURL = 'http://baidu.com'

const getArraySum = arr => arr.reduce((sum, item) => sum += item, 0)

//2.导出
module.exports = {
  url:baseURL,
  arraySum:getArraySum
}