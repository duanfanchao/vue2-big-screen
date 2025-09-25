const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false, // 关闭保存时的 ESLint 校验
  pluginOptions: {
    html: {
      title: '收费站数字化大屏', // 设置页面的标题
    }
  }
})
