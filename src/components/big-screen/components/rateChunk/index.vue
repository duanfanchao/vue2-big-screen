<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="rate-chunk">
		<div class="item-header">
			<div class="title">{{ itemInfo.rateName }}</div>
			<el-popover
				placement="top"
				title=""
				width="200"
				popper-class="rate-detail-popover"
				trigger="hover"
				@show="popoverShowEvent"
			>
				<div class="rate-popover-table">
					<div class="table-column">
						<span class="column-td">车道号</span>
						<span class="column-td">今日</span>
						<span class="column-td">近30分钟</span>
					</div>
					<div class="table-body">
						<div
							class="table-row"
							v-for="item in popoverData"
							:key="item.laneId"
						>
							<span class="row-td">
								<span class="exit-td" :class="{ 'entry-td': item.type === 0 }"
									>{{ item.laneId }}
									{{ item.type === 0 ? "入口" : "出口" }}</span
								>
							</span>
							<span class="row-td" :class="{ 'row-error': item.error }"
								>{{ item.today }}%</span
							>

							<span class="row-td" :class="{ 'row-error': item.error }"
								>{{ item.last30mins }}%</span
							>
						</div>
					</div>
				</div>
				<div class="detail" slot="reference">
					<span class="detail-text">详情</span><span class="arrow-right"></span>
				</div>
			</el-popover>
		</div>
		<div class="tabs-btn">
			<div class="tab-item-list" v-if="itemInfo.children.length > 0">
				<span class="tab-item">
					<span class="left-val">{{ itemInfo.children[0].label }}</span>
					<span class="right-val">{{ itemInfo.children[0].value }}%</span>
				</span>
				<span class="tab-item" v-if="itemInfo.children.length > 1">
					<span class="left-val">{{ itemInfo.children[1].label }}</span>
					<span class="right-val">{{ itemInfo.children[1].value }}%</span>
				</span>
				<el-popover
					placement="top"
					title=""
					width="200"
					popper-class="lane-detail-popover"
					trigger="hover"
				>
					<div class="lane-table-header">
						<span class="column-td">车道号</span>
						<span class="column-td">近30分钟</span>
					</div>
					<div class="lane-table-body">
						<div
							class="lane-table-row"
							v-for="(ele, index) in itemInfo.children"
							:key="index"
						>
							<span class="column-td">{{ ele.label }}</span>
							<span class="column-td color-FF3737">{{ ele.value }}%</span>
						</div>
					</div>
					<div class="more-btn" v-if="itemInfo.children.length > 2" slot="reference"></div>
				</el-popover>
			</div>
		</div>
		<div class="chart-row">
			<div class="today">
				<div class="chart-chunk">
					<pieChart
						:value="itemInfo.todayRate"
						:innerRingColor="
							itemInfo.todayRateState == 2
								? 'rgba(255,55,55,0.2)'
								: 'rgba(45,161,255,0.4)'
						"
						:offset1Color="itemInfo.todayRateState == 2 ? '#FF3737' : '#26FFF1'"
						:offset0Color="itemInfo.todayRateState == 2 ? '#FF3737' : '#008CFF'"
					/>
				</div>
				<div class="chart-title">今日(%)</div>
			</div>
			<div class="last-30mins">
				<div class="chart-chunk">
					<pieChart
						:value="itemInfo.nearRate"
						:innerRingColor="
							itemInfo.nearRateState == 2
								? 'rgba(255,55,55,0.2)'
								: 'rgba(45,161,255,0.4)'
						"
						:offset1Color="itemInfo.nearRateState == 2 ? '#FF3737' : '#26FFF1'"
						:offset0Color="itemInfo.nearRateState == 2 ? '#FF3737' : '#008CFF'"
					/>
				</div>
				<div class="chart-title">近30分钟(%)</div>
			</div>
		</div>
	</div>
</template>

<script>
import pieChart from "../pieChart";

export default {
	components: {
		pieChart,
	},
	props: {
		itemInfo: {
			type: Object,
			default: () => ({}),
		},
		// value: {
		// 	// 新增：模块索引，用于区分不同模块
		// 	type: String,
		// 	default: "",
		// },
		// moduleData: {
		// 	// 新增：模块的数据
		// 	type: Object,
		// 	default: () => ({}),
		// },
		// popoverData: {
		// 	// 新增：模块的popover数据
		// 	type: Object,
		// 	default: () => ({}),
		// },
	},
	data() {
		return {
			popoverData: [],
		};
	},
	computed: {
		// 计算当前模块的数据
		currentModuleData() {
			return this.moduleData[this.index] || {};
		},
	},
	methods: {
		getChartData(type) {
			// 根据当前tab和类型获取对应的数据
			const tabData = this.currentModuleData[this.activeTab];
			if (tabData) {
				return tabData[type] || 0;
			}
			return 0;
		},
		popoverShowEvent() {
			const obj = {
				result: [
					{ laneId: 1, today: 82.3, last30mins: 78.5, type: 0, error: true },
					{ laneId: 2, today: 85.2, last30mins: 80.1, type: 1, error: true },
					{ laneId: 3, today: 79.8, last30mins: 76.9, type: 1, error: false },
					{ laneId: 6, today: 85.2, last30mins: 80.1, type: 0, error: false },
					{ laneId: 7, today: 79.8, last30mins: 76.9, type: 1, error: false },
					{ laneId: 8, today: 88.6, last30mins: 86.2, type: 0, error: true },
					{ laneId: 9, today: 82.3, last30mins: 78.5, type: 1, error: true },
				],
			};
			this.popoverData = obj.result;
			// handlePostRes({
			//   url: this.$interfaces.stationScreenLaneTradeRateDetail,
			//   data: { stationId: null, rateId: this.itemInfo.rateId },
			// }).then((res) => {
			//   console.log('===========getEntryExitFlowingData============', res);
			// });
		},
	},
	created() {},
	mounted() {},
};
</script>

<style lang="less" scoped>
.rate-chunk {
	width: 262px;
	height: calc(100% - 2px);
	background: linear-gradient(
		180deg,
		rgba(0, 140, 255, 0.3) 0%,
		rgba(0, 140, 255, 0.2) 26%,
		rgba(0, 140, 255, 0.1) 50%,
		rgba(0, 140, 255, 0.2) 77%,
		rgba(0, 140, 255, 0.3) 100%
	);
	border: 1px solid rgba(255, 255, 255, 0.12);
	display: flex;
	flex-direction: column;
	.item-header {
		height: 26px;
		width: calc(100% - 24px);
		border: 1px solid;
		padding: 0 12px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-family: PingFang SC, PingFang SC;
		font-size: 12px;
		border-image: linear-gradient(
				270deg,
				rgba(38.36283266544342, 255, 240.55752217769623, 0),
				rgba(38.36283266544342, 255, 240.55752217769623, 1),
				rgba(38.36283266544342, 255, 240.55752217769623, 0)
			)
			1 1;
		.title {
			font-weight: 500;
			color: #ffffff;
		}
		.detail {
			width: 36px;
			height: 18px;
			display: flex;
			align-items: center;
			font-weight: 400;
			color: #ffffff;
			line-height: 18px;
			cursor: pointer;
			.detail-text {
				height: 18px;
				line-height: 17px;
			}
			.arrow-right {
				height: 10px;
				width: 10px;
				background-image: url("../../../../assets/station-digtial-mangement/icon_right.png");
				background-size: 100% 100%;
				background-repeat: no-repeat;
				margin-left: 2px;
			}
		}
	}
	.tabs-btn {
		height: 20px;
		width: calc(100% - 24px);
		padding: 0 12px;
		display: flex;
		margin-top: 8px;
		.tab-item-list {
			display: flex;
			width: 100%;
			height: 20px;
			.tab-item {
				width: 98px;
				height: 20px;
				line-height: 20px;
				text-align: center;
				background: rgba(255, 55, 55, 0.2);
				border-radius: 2px;
				border: 1px solid rgba(255, 55, 55, 0.5);
				margin-right: 8px;
				display: flex;
				justify-content: space-between;
				padding: 0 4px;
				font-size: 12px;
				font-weight: 500;
				.left-val {
					color: #ffffff;
					line-height: 18px;
				}
				.right-val {
					color: #ff3737;
					line-height: 18px;
				}
				&:last-child {
					margin-left: 0;
				}
			}
			.more-btn {
				height: 20px;
				width: 20px;
				background-image: url("../../../../assets/station-digtial-mangement/icon_more@2x.png");
				background-size: 100% 100%;
				background-repeat: no-repeat;
				cursor: pointer;
			}
		}

		// .tab-item {
		// 	width: 44px;
		// 	height: 20px;
		// 	line-height: 18px;
		// 	text-align: center;
		// 	border-radius: 2px 2px 2px 2px;
		// 	border: 1px solid rgba(255, 255, 255, 0.3);
		// 	margin-right: 8px;
		// 	cursor: pointer;
		// 	&-active {
		// 		border-color: #26fff1;
		// 		color: #26fff1;
		// 	}
		// }
	}
	.chart-row {
		height: 83px;
		display: flex;
		justify-content: center;
		margin-top: 14px;
		.chart-chunk {
			height: 58px;
			width: 58px;
		}
		.chart-title {
			margin-top: 7px;
			height: 18px;
			font-weight: 500;
			color: #ffffff;
			line-height: 18px;
      font-size: 12px;
		}
		.today {
			height: 100%;
			min-width: 60px;
			display: flex;
			flex-direction: column;
			align-items: center;
			margin-right: 36px;
		}
		.last-30mins {
			height: 100%;
			min-width: 90px;
			display: flex;
			flex-direction: column;
			align-items: center;
		}
	}
}
</style>