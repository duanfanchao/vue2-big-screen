<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="line-chart" ref="lineChart"></div>
</template>

<script>
import * as echarts from "echarts";
import { debounce } from "lodash";

export default {
	components: {},
	props: {
		xAxisData: {
			type: Array,
			default: [],
		},
		yAxisPreWeekData: {
			type: Array,
			default: [],
		},
		yAxisYesterdayData: {
			type: Array,
			default: [],
		},
		yAxisTodayData: {
			type: Array,
			default: [],
		},
	},
	watch: {
		xAxisData: {
			handler: "updateChart",
			deep: true,
		},
		yAxisPreWeekData: {
			handler: "updateChart",
			deep: true,
		},
		yAxisYesterdayData: {
			handler: "updateChart",
			deep: true,
		},
		yAxisTodayData: {
			handler: "updateChart",
			deep: true,
		},
	},
	data() {
		return {
			chart: null,
		};
	},
	computed: {},
	methods: {
		updateChart() {
			this.chart.dispose();
			if (this.chart) {
				this.initChart();
			}
		},
		initChart() {
			this.chart = echarts.init(this.$refs.lineChart);
			const options = {
				tooltip: {
					trigger: "axis",
          padding: 0,
          borderWidth: 0,
          backgroundColor: 'transparent',
          formatter: (params) => {
            return `<div class="large_screen_tooltip">
              <div class="large_screen_tooltip_title">${params[0].axisValue}</div>
                <div class="large_screen_tooltip_box">
                  <span class="large_screen_tooltip_box_top_icon icon_today"></span>
                  <div class="large_screen_tooltip_box_con">
                      <div>今日</div>
                      <div class="large_screen_tooltip_box_con_num">${params[0].data}辆</div>
                  </div>
                </div>
                <div class="large_screen_tooltip_box">
                  <span class="large_screen_tooltip_box_bottom_icon icon_yesterday"></span>
                  <div class="large_screen_tooltip_box_con">
                      <div>昨日</div>
                      <div class="large_screen_tooltip_box_con_num">${params[1].data}辆</div>
                  </div>
                </div>
                <div class="large_screen_tooltip_box">
                  <span class="large_screen_tooltip_box_bottom_icon icon_pre_week"></span>
                  <div class="large_screen_tooltip_box_con">
                      <div>上周同比</div>
                      <div class="large_screen_tooltip_box_con_num">${params[2].data}辆</div>
                  </div>
                </div>
              </div>
            `
          }
				},
				grid: {
					left: "1%",
					right: "1%",
					bottom: "1%",
					top: "5%",
					containLabel: true,
				},
				xAxis: [
					{
						type: "category",
						data: this.xAxisData,
						axisLabel: {
							textStyle: {
								color: "rgba(217, 231, 255, 0.4)",
                fontSize: '0.08rem',
							},
						},
						axisLine: {
							lineStyle: {
								color: "rgba(217, 231, 255, 0.6)",
                type: 'solid',
                width: 1
							},
						},
						axisTick: {
							show: false, // 取消 x 轴刻度
						},
					},
				],
				yAxis: [
					{
						type: "value",
						splitNumber: 4,
						splitLine: {
							lineStyle: {
								color: "rgba(217, 231, 255, 0.2)",
								type: "dashed",
							},
						},
						axisLabel: {
							textStyle: {
								color: "rgba(217, 231, 255, 0.4)",
                fontSize: '0.08rem',
							},
						},
						axisLine: {
							show: false,
							lineStyle: {
								color: "#333",
							},
						},
						nameTextStyle: {
							color: "#999",
						},
						splitArea: {
							show: false,
						},
					},
				],
				series: [
					{
						name: "上周同比",
						type: "line",
						data: this.yAxisPreWeekData,
						lineStyle: {
							normal: {
								width: 1,
								color: "rgba(45, 161, 255, 1)",
							},
						},
						areaStyle: {
							normal: {
								color: new echarts.graphic.LinearGradient(
									0,
									0,
									0,
									1,
									[
										{
											offset: 0,
											color: "rgba(45, 161, 255, 1)",
										},
										{
											offset: 1,
											color: "rgba(45, 161, 255, 0)",
										},
									],
									false
								),
							},
						},
						itemStyle: {
							color: "rgba(45, 161, 255, 1)",
              borderWidth: 2,
							borderColor: "#fff",
						},
						smooth: true,
						symbol: "circle",
            symbolSize: 6,
						showSymbol: false,
					},
					{
						name: "昨日",
						type: "line",
						data: this.yAxisYesterdayData,
						lineStyle: {
							normal: {
								width: 1,
								color: "rgba(9, 190, 115, 1)",
							},
						},
						areaStyle: {
							normal: {
								color: new echarts.graphic.LinearGradient(
									0,
									0,
									0,
									1,
									[
										{
											offset: 0,
											color: "rgba(9, 190, 115, 1)",
										},
										{
											offset: 1,
											color: "rgba(9, 190, 115, 0)",
										},
									],
									false
								),
							},
						},
						itemStyle: {
							color: "rgba(9, 190, 115, 1)",
              borderWidth: 2,
							borderColor: "#fff",
						},
						smooth: true,
						symbol: "circle",
            symbolSize: 6,
						showSymbol: false,
					},
					{
						name: "今日",
						type: "line",
						data: this.yAxisTodayData,
						lineStyle: {
							normal: {
								width: 1,
								color: "rgba(253, 204, 0, 1)",
							},
						},
						areaStyle: {
							normal: {
								color: new echarts.graphic.LinearGradient(
									0,
									0,
									0,
									1,
									[
										{
											offset: 0,
											color: "rgba(253, 204, 0, 1)",
										},
										{
											offset: 1,
											color: "rgba(253, 204, 0, 0)",
										},
									],
									false
								),
							},
						},
						itemStyle: {
							color: "rgba(253, 204, 0, 1)",
              borderWidth: 2,
							borderColor: "#fff",
						},
						smooth: true,
						symbol: "circle",
            symbolSize: 6,
						showSymbol: false,
					},
				],
			};
			this.chart.setOption(options);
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
      this.resizeObserver.observe(this.$refs.lineChart);
		},
	},
	created() {},
	mounted() {
		this.initChart();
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
.line-chart {
	height: 100%;
	width: 100%;
}
</style>
<style lang="less">
.icon_today {
  background: #FDCC00!important;
  border: none!important;
}
.icon_yesterday {
  background: #09BE73!important;
  border: none!important;
}
.icon_pre_week {
  background: #2DA1FF!important;
  border: none!important;
}
</style>