<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="pie-chart" ref="pieChart"></div>
</template>

<script>
import * as echarts from "echarts";
import { debounce } from "lodash";

export default {
	components: {},
	props: {
		value: {
			type: [Number, String],
			default: 0,
		},
    offset0Color: {
      type: String,
      default: '#008CFF'
    },
    offset1Color: {
      type: String,
      default: '#26FFF1'
    },
    innerRingColor: {
      type: String,
      default: 'rgba(45,161,255,0.4)'
    }
	},
	data() {
		return {
			Xdata: [this.value],
			chart: null,
		};
	},
	watch: {
		value(newVal) {
			// 监听value变化，更新图表数据
			this.Xdata = [newVal];
			this.updateChart();
		},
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
			this.chart = echarts.init(this.$refs.pieChart);
			const options = {
				backgroundColor: "transparent",
				xAxis: [
					{
						show: false,
					},
				],
				title: {
					text: this.Xdata[0],
					left: "center",
          top: 'center',
					textStyle: {
						color: "#fff",
						fontSize: '0.08rem',
						fontWeight: "500",
					},
				},
				angleAxis: {
					max: 100,
					show: false,
					startAngle: 90,
					clockwise: false,
				},
				radiusAxis: {
					type: "category",
					show: true,
					axisLabel: {
						show: false,
					},
					axisLine: {
						show: false,
					},
					axisTick: {
						show: false,
					},
				},
				polar: {
					radius: ["80%", "95%"],
					center: ["50%", "50%"],
				},
				series: [
					{
						type: "bar",
						data: this.Xdata,
						startAngle: 90,
						roundCap: true,
						backgroundStyle: {
							color: "#0f3e70",
						},
						clockwise: false,
						coordinateSystem: "polar",
						barWidth: 10,
						itemStyle: {
							normal: {
								color: {
									type: "linear",
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [
										{
											offset: 0,
											color: this.offset0Color,
										},
										{
											offset: 1,
											color: this.offset1Color,
										},
									],
									global: false,
								},
							},
						},
					},
					{
						type: "pie",
						center: ["50%", "50%"], //圆心坐标
						radius: ["0%", "72%"], //设置内外环半径
						silent: true,
						label: {
							show: false, //不显示指引线
						},
						clockwise: false,
						itemStyle: {
							normal: {
								color: this.innerRingColor,
							},
						},
						emphasis: {
							scale: false, //鼠标放上去是否放大
						},
						data: [
							{
								value: 8,
							},
						],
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
      this.resizeObserver.observe(this.$refs.pieChart);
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
.pie-chart {
	height: 100%;
	width: 100%;
}
</style>