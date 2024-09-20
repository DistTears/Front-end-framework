/* 
==================该知识点书写在案例-总结webpack项目中==========================
一.webpack优化-提取css代码：
1.下载：mini-css-extract-plugin本地软件包
npm install --save-dev mini-css-extract-plugin
2.配置webpack.config.js让Webpack拥有该插件功能
3.打包后观察效果
============================================================================
二.注意事项：
不能和style-loader一起使用
============================================================================
三.webpack.config.js文件配置：

const MiniCssExtractPlugin = require('mini-css-extract-plugin')

=============================================================================
*/