<!--
  * @projectName: 收费站数字化管理平台
  * @desc: 
  * @author: duanfanchao
  * @date: 2025/08/25 9:00:00
-->
<template>
	<div class="station-digital-management-container">
		<div class="station-digital-management">
			<div
				class="header"
				:class="{ 'animate__animated animate__fadeInDown': animate }"
			>
				<div class="time">
					{{ year }}<span class="color-fff">年</span>{{ month
					}}<span class="color-fff">月</span>{{ day
					}}<span class="color-fff">日</span><span class="color-fff"> 星期</span
					>{{ weekday }} {{ formattedTime }}
				</div>

				<div class="header-title">收费站数字化管理平台</div>
				<div class="manager">
					<img src="../../assets/station-digtial-mangement/head.png" alt="" />
					<span class="manager-name">超级管理员</span>
				</div>
			</div>
			<div class="content">
				<div
					class="content-left"
					:class="{
						'animate__animated animate__fadeInLeft': animate,
					}"
				>
					<left-chunk />
				</div>
				<div
					class="content-middle"
					:class="{
						'animate__animated animate__zoomIn': animate,
					}"
				>
					<middle-chunk />
				</div>
				<div
					class="content-right"
					:class="{
						'animate__animated animate__fadeInRight': animate,
					}"
				>
					<right-chunk />
				</div>
			</div>
			<div
				class="footer"
				:class="{
					'animate__animated animate__fadeInUp': animate,
				}"
			>
				<footer-chunk />
			</div>
		</div>
	</div>
</template>

<script>
import "animate.css";
import footerChunk from "./footerChunk/index.vue";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import leftChunk from "./leftChunk/index.vue";
import rightChunk from "./rightChunk/index.vue";
import middleChunk from "./middleChunk/index.vue";

export default {
	name: "StationDigitalManagement",
	components: {
		footerChunk,
		leftChunk,
		rightChunk,
		middleChunk,
	},
	data() {
		return {
			animate: true,
			year: "",
			month: "",
			day: "",
			weekday: "",
			timer: null,
			formattedTime: "",
		};
	},
	computed: {},
	methods: {
		updateTime() {
			// 设置中文 locale
			dayjs.locale("zh-cn");

			// 格式化时间：16:40:00（图中样式）
			this.formattedTime = dayjs().format("HH:mm:ss");
			// 分别获取年月日和星期
			this.year = dayjs().format("YYYY"); // 年份
			this.month = dayjs().format("MM"); // 月份
			this.day = dayjs().format("DD"); // 日
			this.weekday = dayjs().format("dddd").replace("星期", ""); // 完整星期
		},
	},
	created() {},
	mounted() {
		this.updateTime();
		this.timer = setInterval(this.updateTime, 1000);
	},
	beforeDestroy() {
		clearInterval(this.timer);
		this.timer = null;
	},
};
</script>

<style lang="less" scoped>

.station-digital-management-container {
	height: 100%;
	width: 100%;
	background: #000;
	display: flex;
	align-items: center;
	justify-content: center;
}
.station-digital-management {
	width: 1920px;
	height: 945px;
	display: flex;
	flex-direction: column;
	padding: 0 12px;
	background-image: url("@/assets/station-digtial-mangement/BG.png");
	background-size: 100% 100%;
	background-repeat: no-repeat;
	font-family: PingFang SC, PingFang SC;
	overflow: hidden;
	.header {
		height: 64px;
		width: calc(1920px - 24px);
		background-image: url("@/assets/station-digtial-mangement/top.png");
		background-size: 100% 100%;
		background-repeat: no-repeat;
		position: relative;
		justify-content: center;
		display: flex;
		align-items: center;
		.time {
			position: absolute;
			bottom: 6px;
			left: 12px;
			color: #00ffff;
			font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
			font-weight: 400;
			font-size: 18px;
			line-height: 28px;
			.color-fff {
				color: #fff;
			}
		}
		.header-title {
			font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
			font-weight: 400;
			font-size: 36px;
			color: #ffffff;
			line-height: 42px;
			letter-spacing: 2px;
			text-align: center;
			width: auto;
			height: 42px;
		}
		.manager {
			position: absolute;
			right: 12px;
			bottom: 6px;
			width: 106px;
			height: 28px;
			display: flex;
			justify-content: space-between;
			.manager-name {
				height: 28px;
				line-height: 28px;
				font-weight: 400;
				font-size: 14px;
				color: #ffffff;
			}
		}
	}
	.content {
		width: calc(1920px - 24px);
		height: 684px;
		display: flex;
		margin: 1px 0 12px 0;
		&-left {
			width: 440px;
			height: 684px;
		}
		&-middle {
			width: calc(1920px - 440px * 2);
			height: 684px;
		}
		&-right {
			width: 440px;
			height: 684px;
		}
	}
	.footer {
		height: 185px;
		width: calc(1920px - 24px);
    margin-bottom: 12px;
	}
}
</style>
<style lang="less">
@import url('./style/largeScreen.less');
</style>