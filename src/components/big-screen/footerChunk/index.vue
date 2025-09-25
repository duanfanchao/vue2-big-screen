<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="footer-chunk">
		<rate-chunk
			v-for="item in footerChunkList"
			:key="item.rateId"
			:item-info="item"
		/>
	</div>
</template>

<script>
import rateChunk from "../components/rateChunk/index.vue";

export default {
	name: "footerChunk",
	components: {
		rateChunk,
	},
	data() {
		return {
			footerChunkList: [
				{ label: "传输及时率（传省）", value: "csjsls" },
				{ label: "传输及时率（传部）", value: "csjslb" },
				{ label: "车牌识别率", value: "cpsbl" },
				{ label: "车型识别率", value: "cxsbl" },
				{ label: "天线交易成功率", value: "txjycgl" },
				{ label: "ETC特情率", value: "etctql" },
				{ label: "匝道交易成功率", value: "zdjycgl" },
			],
		};
	},
	computed: {},
	methods: {
		stationScreenLaneTradeRate() {
			const obj = {
				result: [
					{
						rateId: 1,
						rateName: "传输及时率（传省）",
						rateType: 0,
						laneId: 101201,
						todayRate: "67.82",
						todayRateState: 0,
						nearRate: "98.21",
						nearRateState: 2,
						rateState: 1,
						children: [
							{ label: "101301", value: "23.78" },
							{ label: "101302", value: "23.79" },
							{ label: "101303", value: "23.80" },
							{ label: "101304", value: "23.81" },
							{ label: "101305", value: "23.82" },
						],
					},
					{
						rateId: 2,
						rateName: "传输及时率（传部）",
						rateType: 0,
						laneId: 101202,
						todayRate: "87.12",
						todayRateState: 0,
						nearRate: "98.21",
						nearRateState: 2,
						rateState: 1,
						children: [
							{ label: "101304", value: "23.81" },
							{ label: "101305", value: "23.82" },
						],
					},
					{
						rateId: 3,
						rateName: "车牌识别率",
						rateType: 0,
						laneId: 101203,
						todayRate: "89.12",
						todayRateState: 1,
						nearRate: "98.1",
						nearRateState: 1,
						rateState: 1,
						children: [
							{ label: "101304", value: "23.81" },
							{ label: "101305", value: "23.82" },
							{ label: "101306", value: "23.83" },
							{ label: "101307", value: "23.84" },
						],
					},
					{
						rateId: 4,
						rateName: "车型识别率",
						rateType: 0,
						laneId: 101204,
						todayRate: "87.33",
						todayRateState: 0,
						nearRate: "98.91",
						nearRateState: 0,
						rateState: 1,
						children: [{ label: "101304", value: "23.81" }],
					},
					{
						rateId: 5,
						rateName: "天线交易成功率",
						rateType: 0,
						laneId: 101205,
						todayRate: "88.8",
						todayRateState: 2,
						nearRate: "92.3",
						nearRateState: 2,
						rateState: 1,
						children: [
							{ label: "101304", value: "23.81" },
							{ label: "101305", value: "23.82" },
							{ label: "101306", value: "23.83" },
							{ label: "101307", value: "23.84" },
							{ label: "101308", value: "23.85" },
						],
					},
					{
						rateId: 6,
						rateName: "ETC特情率",
						rateType: 0,
						laneId: 101206,
						todayRate: "86.12",
						todayRateState: 2,
						nearRate: "98.8",
						nearRateState: 1,
						rateState: 1,
						children: [
							{ label: "101304", value: "23.81" },
							{ label: "101305", value: "23.82" },
						],
					},
					{
						rateId: 7,
						rateName: "匝道交易成功率",
						rateType: 0,
						laneId: 101206,
						todayRate: "89.45",
						todayRateState: 2,
						nearRate: "98",
						nearRateState: 1,
						rateState: 1,
						children: [{ label: "101304", value: "23.81" }],
					},
				],
			};
			this.footerChunkList = obj.result;
			// handlePostRes({
			//   url: this.$interfaces.stationScreenLaneTradeRate,
			//   data: { stationId: null },
			// }).then((res) => {
			//   console.log('===========getEntryExitFlowingData============', res);
			// });
		},
		// handleTabChange({ moduleIndex, tabValue, tabLabel }) {
		// 	console.log(`模块${moduleIndex}切换到了${tabLabel}标签`);
		// 	// 这里可以触发数据更新或API请求
		// },
	},
	created() {},
	mounted() {
		this.stationScreenLaneTradeRate();
	},
};
</script>

<style lang="less" scoped>
.footer-chunk {
	height: 100%;
	width: 100%;
	display: flex;
	justify-content: space-between;
}
</style>