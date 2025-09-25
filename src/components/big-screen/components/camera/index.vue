<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="camera">
		<slot name="left"></slot>
		<div class="camera-middle">
			<!-- <img
				src="../../../../assets/station-digtial-mangement/icon_camera.png"
				alt=""
			/>
			<div class="camera-title">{{ cameraTitle }}</div>
			<img
				src="../../../../assets/station-digtial-mangement/icon_play.png"
				alt=""
			/> -->
		</div>
		<slot name="right"></slot>
	</div>
</template>

<script>
export default {
	components: {},
  props: {
    cameraTitle: {
      type: String,
      default: '',
    }
  },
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
.camera {
	width: 224px;
	height: 40px;
	display: flex;
	align-items: center;
	.camera-middle {
		width: 176px;
		height: 30px;
		// background: #0b2646;
		// box-shadow: inset 0px 0px 20px 0px #1881d0;
		// border-radius: 73px 73px 73px 73px;
		// border: 1px solid #26fff1;
		display: flex;
		align-items: center;
		justify-content: center;
		.camera-title {
			width: 98px;
			height: 22px;
			font-family: PingFang SC, PingFang SC;
			font-weight: 500;
			font-size: 14px;
			color: #ffffff;
			line-height: 22px;
			text-align: center;
      margin: 0 6px;
		}
	}
}
</style>