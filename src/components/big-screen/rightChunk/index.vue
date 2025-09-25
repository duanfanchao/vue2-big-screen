<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="right-chunk">
		<div class="exit-amount">
			<first-title>
				<template #left-text> 出口金额 </template>
			</first-title>
			<div class="total-amount">
				<span class="amount-label">总金额：</span>
				<span class="amount-mark">￥</span>
				<span class="amount-value">{{ exitTotal }}</span>
			</div>
			<div class="amount-container">
				<div class="pie-chart" ref="pieChart"></div>
				<div class="pie-items">
					<div class="item" v-for="item in exitAmount" :key="item.markUrl">
						<div class="item-label">
							<img :src="item.markUrl" alt="" />
							<span class="label" :style="{ color: item.color }">{{
								item.label
							}}</span>
							<span class="percent">({{ item.percent }}%)</span>
						</div>
						<div class="amount-value">
							<span class="value" :style="{ color: item.color }">{{
								item.value
							}}</span>
							<span class="unit">元</span>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="car-queue">
			<first-title>
				<template #left-text> 车辆队列 </template>
			</first-title>
			<div class="table-column">
				<span class="lane common-css">车道</span>
				<span class="license-plate common-css">车牌</span>
				<span class="entry common-css">入口</span>
				<span class="transaction-time common-css">交易时间</span>
				<span class="status common-css">状态</span>
			</div>
			<div class="table-body">
				<div
					class="body-item"
					v-for="item in carQueueList"
					:key="item.licensePlate"
				>
					<span class="lane-val" :class="{ 'entry-lane': item.lane === 1 }">{{
						item.laneName
					}}</span>
					<span
						class="license-plate-val"
						:class="{
							'auto-plate': item.plateType == 1,
							'yellow-plate': item.plateType == 2,
						}"
						>{{ item.licensePlate }}</span
					>
					<span class="entry-val">{{ item.entry }}</span>
					<span class="transaction-time-val">{{ item.transactionTime }}</span>
					<span class="status-val" :class="{ fail: item.status === 0 }">{{
						item.statusName
					}}</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import * as echarts from "echarts";
import firstTitle from "../components/firstTitle/index.vue";
import { formatNumber } from "../utils.js";
import { ICON_ETC, ICON_YDZF, ICON_CASH } from "../contant.js";
import { debounce } from "lodash";

export default {
	components: {
		firstTitle,
	},
	data() {
		return {
			pieData: [],
			exitAmount: [
				{
					label: "ETC",
					value: 0,
					markUrl: ICON_ETC,
					percent: 0,
					color: "#2da1ff",
				},
				{
					label: "移动支付",
					value: 0,
					markUrl: ICON_YDZF,
					percent: 0,
					color: "#FFA913",
				},
				{
					label: "现金",
					value: 0,
					markUrl: ICON_CASH,
					percent: 0,
					color: "#09BE73",
				},
			],
			carQueueList: [
				{
					laneName: "01 出口",
					lane: 0,
					plateType: 0,
					licensePlate: "浙G67830",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易失败",
					status: 0,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 1,
					licensePlate: "浙G67831",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67832",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67833",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67834",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67835",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67836",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67837",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
				{
					laneName: "01 出口",
					lane: 1,
					plateType: 2,
					licensePlate: "浙G67838",
					entry: "杭州南",
					transactionTime: "10:00:00",
					statusName: "交易成功",
					status: 1,
				},
			],
			exitTotal: 0,
			chart: null,
		};
	},
	computed: {},
	methods: {
		initChart() {
			this.chart = echarts.init(this.$refs.pieChart);
			const options = {
				backgroundColor: "transparent",
				color: [
					{
						colorStops: [
							{ offset: 0, color: "rgba(45, 161, 255, 0)" },
							{
								offset: 1,
								color: "rgba(45, 161, 255, 1)",
							},
						],
						x: 0,
						y: 0,
						x2: 1,
						y2: 0,
						type: "linear",
						global: false,
					},
					{
						colorStops: [
							{ offset: 0, color: "rgba(255, 169, 19, 0)" },
							{
								offset: 1,
								color: "rgba(255, 169, 19, 1)",
							},
						],
						x: 0,
						y: 0,
						x2: 1,
						y2: 0,
						type: "linear",
						global: false,
					},
					{
						colorStops: [
							{ offset: 0, color: "rgba(9, 190, 115, 0)" },
							{
								offset: 1,
								color: "rgba(9, 190, 115, 1)",
							},
						],
						x: 0,
						y: 0,
						x2: 1,
						y2: 0,
						type: "linear",
						global: false,
					},
				],
				title: {
					text: "",
					show: true,
					left: "center",
					textStyle: {
						color: "#1d2129",
						fontStyle: "normal",
						fontWeight: 400,
					},
				},
				stillShowZeroSum: true,
				series: [
					{
						name: "",
						type: "pie",
						roseType: "",
						center: ["50%", "50%"],
						radius: ["66%", "88%"],
						labelLine: { length: 5 },
						avoidLabelOverlap: false,
						padAngle: 3,
						label: {
							show: true,
							position: "center",
							formatter: () => {
								return ["{name|出口金额}", "{num|今日}"].join("\n");
							},
							rich: {
								name: {
									align: "center",
									fontFamily: "PingFang SC, PingFang SC",
									fontSize: "0.09rem",
									color: "#fff",
									fontWeight: 500,
									padding: [5, 0, 5, 0],
								},
								num: {
									fontSize: "0.08rem",
									fontFamily: "PingFang SC, PingFang SC",
									align: "center",
									color: "rgba(255,255,255,0.5)",
									padding: [2, 0, 0, 0],
								},
							},
						},
						itemStyle: {
							borderRadius: 0,
							borderWidth: 0,
							borderColor: "",
							shadowBlur: 0,
							shadowOffsetX: 0,
							shadowColor: "#5FE3FF",
						},
						data: this.pieData,
						emphasis: {
							disabled: true,
							scale: false,
						},
					},
				],
			};
			this.chart.setOption(options);
		},
		exitAmountFormat(array, isFormat = true) {
			// 1. 计算所有 value 的总和
			const totalValue = array.reduce(
				(sum, item) => sum + Number(item.value),
				0
			);

			// 防止除零错误（虽然本例中不会出现）
			if (totalValue === 0) {
				return array.map((item) => ({ ...item, percent: 0 }));
			}

			// 2. 遍历数组，计算每个项目的百分比并更新
			return array.map((item) => {
				const percentage = (Number(item.value) / totalValue) * 100;
				const formattedPercentage = parseFloat(percentage.toFixed(2)); // 保留两位小数并转为数字
				return {
					...item,
					percent: formattedPercentage,
					value: isFormat ? formatNumber(item.value) : item.value,
				};
			});
		},
		stationScreenLanePayTotalc() {
			const obj = {
				totalCount: 99991,
				totalFee: 86117.51,
				etcFee: 3912302,
				mobileFee: 2312318,
				cashFee: 2387133,
			};
			const data = [
				{
					label: "ETC",
					value: (obj.etcFee / 100).toFixed(2),
					markUrl: ICON_ETC,
					percent: 0,
					color: "#2da1ff",
				},
				{
					label: "移动支付",
					value: (obj.mobileFee / 100).toFixed(2),
					markUrl: ICON_YDZF,
					percent: 0,
					color: "#FFA913",
				},
				{
					label: "现金",
					value: (obj.cashFee / 100).toFixed(2),
					markUrl: ICON_CASH,
					percent: 0,
					color: "#09BE73",
				},
			];
			this.pieData = this.exitAmountFormat(data, false);
			this.exitAmount = this.exitAmountFormat(data);
			this.exitTotal = formatNumber(obj.totalFee);
			this.initChart();
			// handlePostRes({
			//   url: this.$interfaces.stationScreenLanePayTotal,
			//   data: { stationId: null },
			// }).then((res) => {
			//   console.log('===========getEntryExitFlowingData============', res);
			// });
		},
		initResizeListener() {
			// 创建ResizeObserver监听父元素尺寸变化
			this.resizeObserver = new ResizeObserver(
				debounce(() => {
					if (this.chart) {
						this.chart.resize();
					}
				}, 500)
			);
			// 开始监听图表容器
			this.resizeObserver.observe(this.$refs.pieChart);
		},
	},
	created() {},
	mounted() {
		this.stationScreenLanePayTotalc();
		this.initResizeListener();
	},
	beforeDestroy() {
		if (this.chart) {
			this.chart.dispose();
		}
		if (this.resizeObserver) {
			this.resizeObserver.disconnect();
			this.resizeObserver = null;
		}
	},
};
</script>

<style lang="less" scoped>

.right-chunk {
	height: 100%;
	width: 100%;
	display: flex;
	flex-direction: column;
	font-family: PingFang SC, PingFang SC;
	.exit-amount {
		width: 434px;
		height: 274px;
		background: rgba(36, 57, 97, 0.3);
		border-radius: 0;
		border: 1px solid rgba(255, 255, 255, 0.12);
		padding: 2px;
		.total-amount {
			height: 30px;
			padding: 0 19px;
			display: flex;
			align-items: center;
			font-weight: 500;
			margin-top: 11px;
			.amount-label {
				font-size: 14px;
				color: #ffffff;
			}
			.amount-mark {
				margin-top: 8px;
				color: #26fff1;
				font-size: 10px;
			}
			.amount-value {
				font-weight: 500;
				color: #26fff1;
				height: 30px;
				line-height: 30px;
				font-size: 20px;
			}
		}
		.amount-container {
			width: 352px;
			height: 180px;
			margin: 9px 41px 9px;
			display: flex;
			align-items: center;
			justify-content: space-between;
			.pie-chart {
				height: 165px;
				width: 165px;
				background-image: url("../../../assets/station-digtial-mangement/bg_pie_chart.png");
				background-size: 100% 100%;
				background-repeat: no-repeat;
			}
			.pie-items {
				margin-left: 42px;
				width: 150px;
				height: 100%;
				display: flex;
				flex-direction: column;
				.item {
					width: 150px;
					height: 60px;
					border-bottom: 1px solid rgba(255, 255, 255, 0.1);
					padding-top: 6px;
					.item-label {
						height: 22px;
						display: flex;
						align-items: center;
						margin-bottom: 2px;
						.label {
							margin: 0 8px;
							color: #2da1ff;
							font-size: 14px;
						}
						.percent {
							color: #fff;
              font-size: 12px;
						}
					}
					.amount-value {
						height: 24px;
						display: flex;
						align-items: center;
						.value {
							font-weight: 600;
							font-size: 16px;
							color: #2da1ff;
							padding-left: 14px;
							margin-right: 2px;
						}
						.unit {
							font-size: 12px;
							color: #ffffff;
						}
					}
				}
			}
		}
	}
	.car-queue {
		width: 434px;
		height: 398px;
		margin-top: 12px;
		background: rgba(36, 57, 97, 0.3);
		border-radius: 0;
		border: 1px solid rgba(255, 255, 255, 0.12);
		padding: 2px;
		.table-column {
			height: 36px;
			display: flex;
			align-items: center;
			width: calc(100% - 48px);
			margin-top: 12px;
			margin-left: 12px;
			background: #1e487b;
			padding: 0 12px;
			justify-content: space-between;
			color: #ffffff;
			font-size: 14px;
			font-weight: 500;
			.common-css {
				text-align: center;
				height: 22px;
			}
			.lane {
				width: 54px;
			}
			.license-plate {
				width: 74px;
			}
			.entry {
				width: 72px;
			}
			.transaction-time {
				width: 64px;
			}
			.status {
				width: 56px;
			}
		}
		.table-body {
			height: 304px;
			overflow: auto;
			width: calc(100% - 24px);
			margin-left: 12px;
			.body-item {
				height: 38px;
				display: flex;
				width: calc(100% - 24px);
				align-items: center;
				justify-content: space-between;
				padding: 0 12px;
				cursor: pointer;
				.lane-val {
					width: 54px;
					height: 22px;
					background-image: url("../../../assets/station-digtial-mangement/lane_bg_exit.png");
					background-size: 100% 100%;
					background-repeat: no-repeat;
					text-align: center;
					line-height: 22px;
					color: #ffa913;
          font-size: 13px;
				}
				.license-plate-val {
					width: 74px;
					height: 24px;
					background: #2a86f3;
					border-radius: 2px;
					text-align: center;
					line-height: 24px;
					font-weight: 500;
					font-size: 12px;
					color: #ffffff;
				}
				.entry-val {
					width: 72px;
					height: 22px;
					font-weight: 500;
					font-size: 14px;
					color: #ffffff;
					line-height: 22px;
					text-align: center;
				}
				.transaction-time-val {
					width: 64px;
					height: 22px;
					font-weight: 500;
					font-size: 14px;
					color: #ffffff;
					line-height: 22px;
					text-align: center;
				}
				.status-val {
					width: 56px;
					height: 22px;
					font-family: PingFang SC, PingFang SC;
					font-weight: 500;
					font-size: 14px;
					color: #09be73;
					line-height: 22px;
					text-align: center;
				}
				.entry-lane {
					color: #09be73;
					background-image: url("../../../assets/station-digtial-mangement/lane_bg_entrance.png");
					background-size: 100% 100%;
					background-repeat: no-repeat;
				}
				.fail {
					color: #ff3737;
				}
				.auto-plate {
					background: linear-gradient(180deg, #f5fcfa 0%, #2ec89b 100%), #ffb914;
					border-radius: 2px;
					color: #333333;
				}
				.yellow-plate {
					background: #ffb914;
					border-radius: 2px;
					color: #333333;
				}
				&:hover {
					background: rgba(255, 90, 90, 0.15);
					.entry-val,
					.transaction-time-val {
						color: #ff3737;
					}
				}
			}
      &::-webkit-scrollbar-track-piece {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background: #284980;
        border-radius: 20px;
      }

      &::-webkit-scrollbar {
        width: 3px;
        height: 8px;
      }
		}
	}
}
</style>