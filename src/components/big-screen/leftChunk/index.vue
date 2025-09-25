<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="left-chunk">
		<div class="exit-flowing">
			<first-title>
				<template #left-text> 出口流量 </template>
				<template #right-content>
					<div
						class="right-info"
						v-for="item in exitFlowingItemList"
						:key="item.name"
					>
						<span class="box" :style="{ background: item.color }"></span>
						<span class="name">{{ item.label }}</span>
					</div>
				</template>
			</first-title>
			<car-tabs
				:tabData="exitFlowingCarTypeList"
				:itemName="`${exitFlowingTitle}总流量`"
				:moduleName="1"
				:activeTab="exitActiveTab"
				:totalNum="exitFlowingInfo.total"
				@tab-change="handleTabChange"
			></car-tabs>
			<div class="line-chart">
				<lineChart
					:xAxisData="exitFlowingInfo.timeList"
					:yAxisPreWeekData="exitFlowingInfo.lastWeek"
					:yAxisTodayData="exitFlowingInfo.yesterday"
					:yAxisYesterdayData="exitFlowingInfo.today"
				/>
			</div>
		</div>
		<div class="entry-flowing">
			<first-title>
				<template #left-text> 入口流量 </template>
				<template #right-content>
					<div
						class="right-info"
						v-for="item in exitFlowingItemList"
						:key="item.name"
					>
						<span class="box" :style="{ background: item.color }"></span>
						<span class="name">{{ item.label }}</span>
					</div>
				</template>
			</first-title>
			<car-tabs
				:tabData="entryFlowingCarTypeList"
				:itemName="`${entryFlowingTitle}总流量`"
				:moduleName="2"
				:activeTab="entryActiveTab"
				:totalNum="entryFlowingInfo.total"
				@tab-change="handleTabChange"
			></car-tabs>
			<div class="line-chart">
				<lineChart
					:xAxisData="entryFlowingInfo.timeList"
					:yAxisPreWeekData="entryFlowingInfo.lastWeek"
					:yAxisTodayData="entryFlowingInfo.yesterday"
					:yAxisYesterdayData="entryFlowingInfo.today"
				/>
			</div>
		</div>
		<div class="version">
			<div class="name-version">
				<second-title>
					<template #version-name>名单版本</template>
				</second-title>
				<div class="version-container">
					<version-data :versionList="nameVersionList"></version-data>
				</div>
			</div>
			<div class="rate-version">
				<second-title>
					<template #version-name>费率版本</template>
				</second-title>
				<div class="version-container">
					<version-data :versionList="rateVersionList"></version-data>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import firstTitle from "../components/firstTitle/index.vue";
import secondTitle from "../components/secondTitle/index.vue";
import versionData from "../components/versionData/index.vue";
import carTabs from "../components/carTabs/index.vue";
import lineChart from "../components/lineChart/index.vue";
import { CAR_TYPE_LIST } from "../contant";

export default {
	components: {
		firstTitle,
		secondTitle,
		versionData,
		carTabs,
		lineChart,
	},
	data() {
		return {
			exitFlowingItemList: [
				{ label: "上周同比", color: "#2DA1FF" },
				{ label: "昨日", color: "#09BE73" },
				{ label: "今日", color: "#FDCC00" },
			],
			exitFlowingCarTypeList: CAR_TYPE_LIST,
			exitActiveTab: 3,
			exitFlowingInfo: {
				total: 921,
				timeList: [],
				lastWeek: [],
				yesterday: [],
				today: [],
			},
			exitFlowingTotalNum: 9123,
			entryFlowingItemList: [
				{ label: "上周同比", color: "#2DA1FF" },
				{ label: "昨日", color: "#09BE73" },
				{ label: "今日", color: "#FDCC00" },
			],
			entryFlowingCarTypeList: CAR_TYPE_LIST,
			entryActiveTab: 3,
			entryFlowingInfo: {
				total: 823,
				timeList: [],
				lastWeek: [],
				yesterday: [],
				today: [],
			},
			entryFlowingTotalNum: 8123,
			nameVersionList: [],
			rateVersionList: [],
		};
	},
	computed: {
		entryFlowingTitle() {
			const label = this.exitFlowingCarTypeList.find(
				(ele) => ele.value === this.entryActiveTab
			).label;
			return label == "全部" ? "入口" : label;
		},
		exitFlowingTitle() {
			const label = this.exitFlowingCarTypeList.find(
				(ele) => ele.value === this.exitActiveTab
			).label;
			return label == "全部" ? "出口" : label;
		},
	},
	methods: {
		handleTabChange({ name, value }) {
			if (name === 2) {
				this.entryActiveTab = value;
			} else {
				this.exitActiveTab = value;
			}
			this.getEntryExitFlowingData({ laneSign: name, category: value });
		},
		getEntryExitFlowingData(params) {
			console.log("入参：", params);
			const obj = {
				result: {
					xAxis: {
						data: ["0点", "1点", "2点", "3点", "4点", "5点"],
					},
				},
				series: [
					{
						key: "today",
						name: "今日",
						data: [110, 133, 82, 200, 62, 160],
					},
					{
						key: "yesterday",
						name: "昨日",
						data: [99, 98, 103, 102, 150, 100],
					},
					{
						key: "lastWeek",
						name: "上周同比",
						data: [63, 83, 100, 99, 49, 86],
					},
				],
			};
			if (params.laneSign == 1) {
				// 入口
				this.exitFlowingInfo.timeList = obj.result.xAxis.data;
				this.exitFlowingInfo.lastWeek = this.getFlowingData(
					obj.series,
					"lastWeek"
				);
				this.exitFlowingInfo.today = this.getFlowingData(obj.series, "today");
				this.exitFlowingInfo.yesterday = this.getFlowingData(
					obj.series,
					"yesterday"
				);
				this.exitFlowingInfo.total =
					this.exitFlowingInfo.today.length > 0
						? this.exitFlowingInfo.today.reduce(
								(accumulator, currentValue) => accumulator + currentValue,
								0
						  )
						: 0;
			} else if (params.laneSign == 2) {
				// 出口
				this.entryFlowingInfo.timeList = obj.result.xAxis.data;
				this.entryFlowingInfo.lastWeek = this.getFlowingData(
					obj.series,
					"lastWeek"
				);
				this.entryFlowingInfo.today = this.getFlowingData(obj.series, "today");
				this.entryFlowingInfo.yesterday = this.getFlowingData(
					obj.series,
					"yesterday"
				);
				this.exitFlowingInfo.total =
					this.exitFlowingInfo.today.length > 0
						? this.exitFlowingInfo.today.reduce(
								(accumulator, currentValue) => accumulator + currentValue,
								0
						  )
						: 0;
			}
			// handlePostRes({
			//   url: this.$interfaces.stationScreenTrafficHour,
			//   data: params,
			// }).then((res) => {
			//   console.log('===========getEntryExitFlowingData============', res);
			// });
		},
		getVersionData() {
      const data = {
        nameListVersionList: [
          { versionName: '黑名单版本', version: '202510031001', versionStatus: 0 },
          { versionName: '白名单版本', version: '202510031002', versionStatus: 1 },
          { versionName: '未知名单版本', version: '202510031003', versionStatus: 1 },
        ],
        feeVersionList: [
          { versionName: '静态费率版本（当前）', version: '202510031001', versionStatus: 0 },
          { versionName: '最小费率版本（当前）', version: '202510031002', versionStatus: 1 },
          { versionName: '计费动态库（当前）', version: '202510031003', versionStatus: 1 },
          { versionName: '动态费率版本（当前）', version: '202510031004', versionStatus: 0 },
          { versionName: '未知态费率版本（当前）', version: '202510031005', versionStatus: 1 },
          { versionName: '活跃态费率版本（当前）', version: '202510031006', versionStatus: 0 },
        ]
      }
      this.nameVersionList = data.nameListVersionList;
      this.rateVersionList = data.feeVersionList;
      // stationScreenVersions().then(res => {
      //   console.log(res);
      // })
    },
		getFlowingData(data, key) {
			return data.find((ele) => ele.key === key).data || [];
		},
	},
	created() {},
	mounted() {
		this.getEntryExitFlowingData({ laneSign: 1, category: 3 });
		this.getEntryExitFlowingData({ laneSign: 2, category: 3 });
    this.getVersionData();
	},
};
</script>

<style lang="less" scoped>
.left-chunk {
	height: 100%;
	width: 100%;
	display: flex;
	flex-direction: column;
	.exit-flowing {
		width: calc(440px - 6px);
		height: calc(266px - 6px);
		background: rgba(36, 57, 97, 0.3);
		border-radius: 0;
		border: 1px solid rgba(255, 255, 255, 0.12);
		padding: 2px;
	}
	.entry-flowing {
		width: calc(440px - 6px);
		height: calc(266px - 6px);
		background: rgba(36, 57, 97, 0.3);
		border-radius: 0;
		border: 1px solid rgba(255, 255, 255, 0.12);
		margin: 12px 0;
		padding: 2px;
	}
	.line-chart {
		height: 180px;
		width: calc(100% - 24px);
		margin: 10px 12px;
	}
	.version {
		width: 100%;
		height: 128px;
		display: flex;
		justify-content: space-between;
		.name-version {
			width: 216px;
			height: 128px;
			background: rgba(36, 57, 97, 0.3);
			border: 1px solid rgba(255, 255, 255, 0.12);
			border-top: none;
		}
		.version-container {
			height: 90px;
			width: 202px;
			margin: 6px 8px;
		}
		.rate-version {
			width: 216px;
			height: 128px;
			background: rgba(36, 57, 97, 0.3);
			border: 1px solid rgba(255, 255, 255, 0.12);
			border-top: none;
		}
	}
	.right-info {
		display: flex;
		align-items: center;
		margin-right: 16px;
		.box {
			height: 10px;
			width: 10px;
			margin-right: 6px;
			background: #2da1ff;
		}
		.name {
			height: 18px;
			line-height: 18px;
			color: #fff;
      font-size: 12px;
		}
		&:last-child {
			margin-right: 0;
		}
	}
}
</style>