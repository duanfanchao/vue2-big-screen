<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="title">
    <slot name="version-name"></slot>
  </div>
</template>

<script>
export default {
	components: {},
	data() {
		return {};
	},
	computed: {},
	methods: {},
	created() {},
	mounted() {},
};
</script>

<style lang="less" scoped>
.title {
	width: 192px;
	height: 26px;
	border-radius: 0;
	border: 1px solid;
	border-image: linear-gradient(
			270deg,
			rgba(38.36283266544342, 255, 240.55752217769623, 0),
			rgba(38.36283266544342, 255, 240.55752217769623, 1),
			rgba(38.36283266544342, 255, 240.55752217769623, 0)
		)
		1 1;
	line-height: 26px;
	padding: 0 12px;
	color: #fff;
  font-size: 12px;
}
</style>