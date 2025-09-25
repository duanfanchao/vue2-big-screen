<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="first-title">
		<div class="left-text"><slot name="left-text"></slot></div>
		<div class="right-content"><slot name="right-content"></slot></div>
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
.first-title {
	height: 36px;
	width: calc(100% - 20px);
	display: flex;
	align-items: center;
	background-image: url("../../../../assets/station-digtial-mangement/title.png");
	background-size: 100% 100%;
	background-repeat: no-repeat;
	justify-content: space-between;
	padding: 0 10px;
	.left-text {
		width: auto;
		height: 30px;
		font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
		font-weight: 400;
		font-size: 20px;
		color: #ffffff;
		line-height: 30px;
		text-shadow: 0px 0px 7px rgba(75, 180, 229, 0.25),
			0px 2px 8px rgba(5, 28, 55, 0.42);
	}
  .right-content {
    height: 24px;
    width: auto;
    margin-top: -7px;
    display: flex;
    align-items: center;
  }
}
</style>