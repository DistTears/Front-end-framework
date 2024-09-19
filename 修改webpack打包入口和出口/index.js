
/* 
一.修改Webpack打包出入口：
1.Webpack配置：
影响Webpack打包过程和结果
2.步骤：
(1).项目根目录，新建webpack.config.js配置文件
(2).导出配置对象，配置入口，出口文件的路径
(3).重新打包观察
3.注意：
只有和入口产生直接/间接的引入关系，才会被打包
====================================================================
*/
import {username,password} from './utils/check.js'

console.log(username('123456'))
console.log(password('123456'))
