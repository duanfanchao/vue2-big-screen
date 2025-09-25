<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="middle-chunk">
		<div class="station-chunk">
			<img src="@/assets/station-digtial-mangement/icon_station.png" alt="" />
			<span class="station-name">杭州收费站</span>
			<div class="info-chunk" v-for="item in stationInfoList" :key="item.label">
				<div
					class="info-header"
					:class="{ total: item.label === '今日总流量' }"
				>
					<img :src="item.icon" alt="" />
					<span class="info-chunk-name">{{ item.label }}</span>
				</div>
				<div
					class="info-num"
					:class="{ 'total-num': item.label === '今日总流量' }"
				>
					<span class="num-val">{{ item.value }}</span>
					<span class="info-unit">辆</span>
				</div>
			</div>
		</div>
		<div class="exit-flowing-container">
			<div class="left">
				<div class="left-one">
					<camera cameraTitle="出口方向摄像头">
						<template #right>
							<img
								class="exit-icon"
								src="@/assets/station-digtial-mangement/icon_exit.png"
								alt=""
							/>
						</template>
					</camera>
				</div>
				<div class="left-flowing-container">
					<div
						class="left-flowing-item"
						v-for="(item, index) in exitCameraList"
						:key="item.id"
					>
						<span class="item-flow-name">流量：</span>
						<span class="item-flow-val margin-right-10">{{ item.flow }}</span>
						<div class="item-track">
							<img
								:src="iconArrowLeft"
								class="icon_arrow margin-right-110"
								alt=""
							/>
							<img :src="iconArrowLeft" class="icon_arrow" alt="" />
							<el-popover
								v-if="item.isProgress"
								placement="top"
								title=""
								width="200"
								:popper-class="`box-detail-popover`"
								trigger="hover"
							>
								<div class="box-detail-container">
									<div class="warning-one">设备异常</div>
									<div class="warning-two">
										<span class="error-img"></span>
										<span class="error-name">RSU天线</span>
									</div>
									<div class="warning-two warning-info">
										<span class="error-img"></span>
										<span class="error-name">RSU天线</span>
									</div>
								</div>
								<div slot="reference" class="track-progress track-error">
									<carMarkers :carQueue="item.carQueue" position="left" />
								</div>
							</el-popover>
							<div v-else class="track-progress">
								<carMarkers :carQueue="item.carQueue" position="left" />
							</div>
						</div>
						<div class="disconnect-link">
							<img
								v-if="item.isOpen"
								src="../../../assets/station-digtial-mangement/icon_connect_failed.png"
								alt=""
							/>
							<span class="link-label" v-if="item.isOpen">断开连接</span>
						</div>

						<span
							class="box"
							:class="{ 'success-left': item.status == 1 }"
						></span>
						<span class="item-type">{{ item.label }}</span>
						<span class="item-index">{{
							index < 9 ? `0${index + 1}` : index + 1
						}}</span>
						<div class="back-error animate-bg-pulse" v-if="item.isOpen"></div>
					</div>
				</div>
			</div>
			<div class="off-ramp">
				<div class="ramp-one">
					<span class="ramp-name">出口匝道</span>
					<img src="@/assets/station-digtial-mangement/icon_left.png" alt="" />
				</div>
				<div class="ramp-container">
					<div class="ramp-item" v-for="item in rampList" :key="item.id">
						<div class="item-info">
							<span class="flowing-title">流量：</span>
							<span class="flowing-num">{{ item.flowing }}</span>
							<span class="ramp-num">匝道：{{ item.ramp }}</span>
						</div>
						<div class="item-img">
							<img :src="RSUNomal" alt="" v-if="item.rsuStatus === 0" />
							<img
								:src="controlCabinetNormal"
								alt=""
								v-if="item.controlStatus === 0"
							/>
							<sequencePlayer
								v-if="item.controlStatus === 1"
								:frame-rate="20"
								:frames="controlError"
							/>
							<sequencePlayer
								v-if="item.rsuStatus === 1"
								:frame-rate="20"
								:frames="rsuError"
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="entry-flowing-container">
			<div class="right-one">
				<camera cameraTitle="入口方向摄像头">
					<template #left>
						<img
							class="entry-icon"
							src="@/assets/station-digtial-mangement/icon_entrance.png"
							alt=""
						/>
					</template>
				</camera>
			</div>
			<div class="right-flowing-container">
				<div
					class="right-flowing-item"
					v-for="(item, index) in entryCameraList"
					:key="item.id"
				>
					<span class="item-index">{{
						index < 9 ? `0${index + 1}` : index + 1
					}}</span>
					<span class="item-type">{{ item.label }}</span>
					<span
						class="box"
						:class="{ 'success-right': item.status == 1 }"
					></span>
					<div class="disconnect-link">
						<img
							v-if="item.isOpen"
							src="@/assets/station-digtial-mangement/icon_connect_failed.png"
							alt=""
						/>
						<span class="link-label" v-if="item.isOpen">断开连接</span>
					</div>
					<div class="item-track margin-right-10">
						<img
							:src="iconArrowRight"
							class="icon_arrow margin-top-17 margin-right-110"
							alt=""
						/>
						<img
							:src="iconArrowRight"
							class="icon_arrow margin-top-17"
							alt=""
						/>
						<el-popover
							v-if="item.isProgress"
							placement="top"
							title=""
							width="200"
							:popper-class="`box-detail-popover device-alarm`"
							trigger="hover"
						>
							<div class="box-detail-container">
								<div class="warning-one">设备异常</div>
								<div class="warning-two">
									<span class="error-img"></span>
									<span class="error-name">RSU天线</span>
								</div>
								<div class="warning-two warning-info">
									<span class="error-img"></span>
									<span class="error-name">RSU天线</span>
								</div>
							</div>
							<div slot="reference" class="track-progress exit-progress">
								<carMarkers :carQueue="item.carQueue" position="right" />
							</div>
						</el-popover>
						<div v-else class="track-progress bottom-35">
							<carMarkers :carQueue="item.carQueue" position="right" />
						</div>
					</div>
					<span class="item-flow-name">流量：</span>
					<span class="item-flow-val">{{ item.flow }}</span>
					<div class="back-error animate-bg-pulse" v-if="item.isOpen"></div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import camera from "../components/camera";
import { formatNumber } from "../utils.js";
import sequencePlayer from "../components/sequencePlayer/index.vue";
import { STATIC_IMAGES } from "../image.js";
import carMarkers from "../components/carMarkers";
// import {
// 	stationScreenState,
// 	stationScreenOverview,
// 	stationScreenQueue,
// } from "../ls.api";

export default {
	components: {
		camera,
		sequencePlayer,
		carMarkers,
	},
	data() {
		return {
			stationInfoList: [
				{
					label: "今日总流量",
					value: 8000000,
					icon: STATIC_IMAGES.ICON_TOTAL,
				},
				{
					label: "客车",
					value: 120931,
					icon: STATIC_IMAGES.ICON_CAR,
				},
				{
					label: "货车",
					value: 8213212,
					icon: STATIC_IMAGES.ICON_TRUCK,
				},
				{
					label: "专项车",
					value: 482912,
					icon: STATIC_IMAGES.ICON_SPECIAL_VEHICLE,
				},
				{
					label: "未判",
					value: 391812,
					icon: STATIC_IMAGES.ICON_UNKNOWN,
				},
			],
			rampList: [
				{
					flowing: 1234,
					ramp: 60,
					rsu: 0,
					control: 1,
					rsuStatus: 0,
					controlStatus: 0,
				},
				{
					flowing: 1234,
					ramp: 60,
					rsu: 1,
					control: 0,
					rsuStatus: 1,
					controlStatus: 0,
				},
				{
					flowing: 1234,
					ramp: 60,
					rsu: 0,
					control: 1,
					rsuStatus: 0,
					controlStatus: 1,
				},
				{
					flowing: 1234,
					ramp: 60,
					rsu: 0,
					control: 1,
					rsuStatus: 1,
					controlStatus: 1,
				},
			],
			exitCameraList: [],
			entryCameraList: [],
			RSUNomal: STATIC_IMAGES.RSU.NORMAL,
			controlCabinetNormal: STATIC_IMAGES.CONTROL.NORMAL,
			coilNormal: STATIC_IMAGES.COIL_NORMAL,
			iconArrowLeft: STATIC_IMAGES.ARROW_LEFT,
			iconArrowRight: STATIC_IMAGES.ARROW_RIGHT,
			controlError: STATIC_IMAGES.CONTROL.ERROR_LIST,
			rsuError: STATIC_IMAGES.RSU.ERROR_LIST,
			statusInterval: null, // 状态轮询定时器
			queueInterval: null, // 队列轮询定时器
		};
	},
	computed: {},
	methods: {
		rampListFormat(array) {
			// 遍历数组中的每个匝道对象
			return array.map((item, index) => {
				// 返回新的对象，保留原有属性并更新imgUrls
				return {
					...item,
					id: index,
				};
			});
		},
		stationInfoListFormat(array) {
			return array.map((item) => {
				return {
					...item,
					value: formatNumber(item.value),
				};
			});
		},
		async getLaneData() {
			const data1 = [
				{
					flow: 1234,
					isOpen: false,
					label: "剿匪记",
					status: 1,
					laneId: 1,
					isProgress: true,
					carQueue: [
						{
							carType: 2, // 1 客车 2 货车
							license: "粤B12345",
							carStatus: 0, // 1 正常 0 异常
							position: "middle", // middle: 中间();start 起点();end 终点()
							licenseType: 2, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 1,
							license: "粤B67890",
							carStatus: 1,
							position: "start",
							licenseType: 3, // 1 新能源; 2 黄牌; 3 蓝牌
						},
					],
				},
				{
					flow: 728,
					isOpen: false,
					label: "ETC",
					status: 1,
					laneId: 2,
					isProgress: false,
					carQueue: [],
				},
				{
					flow: 103,
					isOpen: false,
					label: "ETC",
					status: 0,
					laneId: 3,
					isProgress: false,
					carQueue: [
						{
							carType: 1, // 1 客车 2 货车
							license: "粤B12345",
							carStatus: 0, // 1 正常 0 异常
							position: "middle", // middle: 中间;start 起点;end 终点
							licenseType: 2, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 2,
							license: "粤B67890",
							carStatus: 1,
							position: "start",
							licenseType: 3, // 1 新能源; 2 黄牌; 3 蓝牌
						},
					],
				},
				{
					flow: 928,
					isOpen: false,
					label: "ETC",
					status: 1,
					laneId: 4,
					isProgress: false,
					carQueue: [],
				},
				{
					flow: 198,
					isOpen: false,
					label: "ETC",
					status: 0,
					laneId: 5,
					isProgress: false,
					carQueue: [],
				},
			];
			const data2 = [
				{
					flow: 1234,
					isOpen: true,
					label: "剿匪记",
					status: 1,
					laneId: 1,
					isProgress: false,
					carQueue: [
						{
							carType: 1, // 1 客车 2 货车
							license: "粤B12345",
							carStatus: 0, // 1 正常 0 异常
							position: "middle", // middle: 中间();start 起点();end 终点()
							licenseType: 2, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 1,
							license: "粤B67890",
							carStatus: 0,
							position: "start",
							licenseType: 3, // 1 新能源; 2 黄牌; 3 蓝牌
						},
					],
				},
				{
					flow: 728,
					isOpen: false,
					label: "ETC",
					status: 1,
					laneId: 2,
					isProgress: false,
					carQueue: [],
				},
				{
					flow: 103,
					isOpen: false,
					label: "ETC",
					status: 0,
					laneId: 3,
					isProgress: true,
					carQueue: [
						{
							carType: 1, // 1 客车 2 货车
							license: "粤B12345",
							carStatus: 0, // 1 正常 0 异常
							position: "middle", // middle: 中间;start 起点;end 终点
							licenseType: 2, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 2,
							license: "粤B67890",
							carStatus: 1,
							position: "start",
							licenseType: 3, // 1 新能源; 2 黄牌; 3 蓝牌
						},
					],
				},
				{
					flow: 928,
					isOpen: false,
					label: "ETC",
					status: 1,
					laneId: 4,
					isProgress: false,
					carQueue: [],
				},
			];
			this.exitCameraList = [...data1];
			this.entryCameraList = [...data2];
			await Promise.all([
				this.updateEntryAllCarQueues(),
				this.updateExitAllCarQueues(),
			]);
			this.startPolling();
			// stationScreenOverview().then(res => {
			//   console.log(res);
			// });
		},
		async updateExitAllLaneStatuses() {
			const promises = this.exitCameraList.map((item) => {
				// stationScreenState().then(res => {
				//   console.log(res);
				// })
				setTimeout(() => {
					const laneIndex = this.exitCameraList.findIndex(
						(l) => l.laneId === item.laneId
					);
					if (laneIndex !== -1) {
						this.$set(this.exitCameraList[laneIndex], "isOpen", !item.isOpen);
					}
				}, 500);
			});
			await Promise.all(promises);
		},
		async updateEntryAllLaneStatuses() {
			const promises = this.entryCameraList.map((item) => {
				// stationScreenState().then(res => {
				//   console.log(res);
				// })
				setTimeout(() => {
					const laneIndex = this.entryCameraList.findIndex(
						(l) => l.laneId === item.laneId
					);
					if (laneIndex !== -1) {
						this.$set(this.entryCameraList[laneIndex], "isOpen", !item.isOpen);
					}
				}, 500);
			});
			await Promise.all(promises);
		},
		async updateExitAllCarQueues() {
			const promises = this.exitCameraList.map((item) => {
				// stationScreenState().then(res => {
				//   console.log(res);
				// })
				setTimeout(() => {
					const data = [
						{
							carType: 2,
							license: "粤B67891",
							carStatus: 0,
							licenseType: 1, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 1,
							license: "粤B12346",
							carStatus: 0,
							licenseType: 2, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 3,
							license: "粤B12398",
							carStatus: 0,
							licenseType: 3, // 1 新能源; 2 黄牌; 3 蓝牌
						},
					];
					const laneIndex = this.exitCameraList.findIndex(
						(l) => l.laneId === item.laneId
					);
					const laneInfo = this.exitCameraList.find(
						(l) => l.laneId === item.laneId
					);
					if (laneInfo.carQueue.length) {
						// 队列有数据时，更新队列
						// 接口返回的车辆队列数据中不包含当前的首车，此时：1.首车位置从中间移动到末尾；2.第二辆车从起点移动至中间
						const firstCar = this.exitCameraList[laneIndex].carQueue[0].license;
						// 判断接口返回的车辆数据中是否包含首车
						const length = data.filter(
							(ele) => ele.license === firstCar.license
						).length;
						if (length === 0) {
							let _data = [...this.exitCameraList[laneIndex].carQueue];
							if (_data[0].toEnd) {
								// 首车已经移动到了末尾，此时需要删除首车，添加第二辆车
								_data.shift();
								// 从接口返回的车辆队列中找到第一条和当前第1辆车不一致的信息作为第二辆车
								const secondCar = data.find(
									(ele) => ele.license !== _data[0].license
								);
								_data[0].position = "middle";
								_data[0].toEnd = false;
								_data[0].toMiddle = false;
								_data.push({
									...secondCar,
									position: "start",
									toEnd: false,
									toMiddle: false,
								});
								this.$set(this.exitCameraList[laneIndex], "carQueue", _data);
							} else {
								// 接口返回的车辆数据中不包含首车，首车位置从中间移动到末尾;第二辆车从起点移动到终点
								_data[0].toEnd = true;
								_data[0].toMiddle = false;
								_data[1].toEnd = false;
								_data[1].toMiddle = true;
								this.$set(this.exitCameraList[laneIndex], "carQueue", _data);
							}
						}
					} else {
						// 初始获取车辆队列(carQueue数组只保存两条数据);
						// if (laneIndex !== -1) {
						// 	const _data = data.length
						// 		? data.slice(0, 2).map((ele, index) => {
						// 				if (index === 0) {
						// 					return {
						// 						...ele,
						// 						position: "middle",
						// 						toEnd: false,
						// 						toMiddle: false,
						// 					};
						// 				} else if (index === 1) {
						// 					return {
						// 						...ele,
						// 						position: "start",
						// 						toEnd: false,
						// 						toMiddle: false,
						// 					};
						// 				}
						// 		  })
						// 		: [];
						// 	this.$set(this.exitCameraList[laneIndex], "carQueue", _data);
						// }
					}
				}, 500);
			});
			await Promise.all(promises);
		},
		async updateEntryAllCarQueues() {
			const promises = this.entryCameraList.map((item) => {
				// stationScreenState().then(res => {
				//   console.log(res);
				// })
				setTimeout(() => {
					const data = [
						{
							carType: 2,
							license: "粤B67891",
							carStatus: 0,
							licenseType: 1, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 1,
							license: "粤B12346",
							carStatus: 0,
							licenseType: 2, // 1 新能源; 2 黄牌; 3 蓝牌
						},
						{
							carType: 1,
							license: "粤B12398",
							carStatus: 0,
							licenseType: 3, // 1 新能源; 2 黄牌; 3 蓝牌
						},
					];
					const laneIndex = this.entryCameraList.findIndex(
						(l) => l.laneId === item.laneId
					);
					const laneInfo = this.entryCameraList.find(
						(l) => l.laneId === item.laneId
					);
					if (laneInfo.carQueue.length) {
						// 队列有数据时，更新队列
						// 接口返回的车辆队列数据中不包含当前的首车，此时：1.首车位置从中间移动到末尾；2.第二辆车从起点移动至中间
						const firstCar =
							this.entryCameraList[laneIndex].carQueue[0].license;
						// 判断接口返回的车辆数据中是否包含首车
						const length = data.filter(
							(ele) => ele.license === firstCar.license
						).length;
						if (length === 0) {
							let _data = [...this.entryCameraList[laneIndex].carQueue];
							if (_data[0].toEnd) {
								// 首车已经移动到了末尾，此时需要删除首车，添加第二辆车
								_data.shift();
								// 从接口返回的车辆队列中找到第一条和当前第1辆车不一致的信息作为第二辆车
								const secondCar = data.find(
									(ele) => ele.license !== _data[0].license
								);
								_data[0].position = "middle";
								_data[0].toEnd = false;
								_data[0].toMiddle = false;
								_data.push({
									...secondCar,
									position: "start",
									toEnd: false,
									toMiddle: false,
								});
								this.$set(this.entryCameraList[laneIndex], "carQueue", _data);
							} else {
								// 接口返回的车辆数据中不包含首车，首车位置从中间移动到末尾;第二辆车从起点移动到终点
								_data[0].toEnd = true;
								_data[0].toMiddle = false;
								_data[1].toEnd = false;
								_data[1].toMiddle = true;
								this.$set(this.entryCameraList[laneIndex], "carQueue", _data);
							}
						}
					} else {
						// 初始获取车辆队列(carQueue数组只保存两条数据);
						// if (laneIndex !== -1) {
						// 	const _data = data.length
						// 		? data.slice(0, 2).map((ele, index) => {
						// 				if (index === 0) {
						// 					return {
						// 						...ele,
						// 						position: "middle",
						// 						toEnd: false,
						// 						toMiddle: false,
						// 					};
						// 				} else if (index === 1) {
						// 					return {
						// 						...ele,
						// 						position: "start",
						// 						toEnd: false,
						// 						toMiddle: false,
						// 					};
						// 				}
						// 		  })
						// 		: [];
						// 	this.$set(this.entryCameraList[laneIndex], "carQueue", _data);
						// }
					}
				}, 500);
			});
			await Promise.all(promises);
		},
		startPolling() {
			// 车道状态轮询 - 每4秒一次
			this.statusInterval = setInterval(() => {
				this.updateExitAllCarQueues();
				this.updateEntryAllCarQueues();
			}, 4000);

			this.queueInterval = setInterval(() => {
				this.updateExitAllLaneStatuses();
				this.updateEntryAllLaneStatuses();
			}, 3000);
		},
	},
	created() {},
	mounted() {
		this.rampList = this.rampListFormat(this.rampList);
		this.stationInfoList = this.stationInfoListFormat(this.stationInfoList);
		this.getLaneData();
	},
};
</script>

<style lang="less" scoped>
@import "../style/mixin.less";

@keyframes bgPulse {
	0% {
		background-color: rgba(255, 55, 55, 0.2);
		opacity: 1;
	}
	50% {
		background-color: rgba(255, 55, 55, 0);
		opacity: 0.5;
	}
	100% {
		background-color: rgba(255, 55, 55, 0.2);
		opacity: 1;
	}
}
.animate-bg-pulse {
	animation: bgPulse 2s ease-in-out infinite;
}

.middle-chunk {
	height: calc(100% - 18px);
	width: 100%;
	font-family: PingFang SC, PingFang SC;
	padding-top: 18px;
	.station-chunk {
		width: 920px;
		height: 78px;
		margin-left: 48px;
		background: linear-gradient(
			270deg,
			rgba(71, 172, 255, 0) 0%,
			rgba(58, 166, 255, 0.1) 51%,
			rgba(71, 172, 255, 0) 100%
		);
		display: flex;
		align-items: center;
		img {
			height: 56px;
			width: 56px;
			margin-right: 4px;
		}
		.station-name {
			width: auto;
			height: 30px;
			font-weight: 600;
			font-size: 20px;
			color: #ffffff;
			line-height: 30px;
			text-align: left;
			margin-right: 32px;
		}
		.info-chunk {
			width: 116px;
			height: 62px;
			margin-right: 32px;
			.info-header {
				width: 116px;
				height: 28px;
				background: linear-gradient(
					270deg,
					rgba(38, 255, 241, 0) 0%,
					rgba(38, 255, 241, 0.18) 49%,
					rgba(38, 255, 241, 0) 100%
				);
				border-radius: 0px 0px 0px 0px;
				border: 1px solid;
				border-image: linear-gradient(
						270deg,
						rgba(38.0000015348196, 255, 241.00000083446503, 0),
						rgba(
							38.0000015348196,
							255,
							241.00000083446503,
							0.20000000298023224
						),
						rgba(38.0000015348196, 255, 241.00000083446503, 0)
					)
					1 1;
				display: flex;
				align-items: center;
				justify-content: center;
				img {
					height: 16px;
					width: 16px;
					margin-right: 8px;
				}
				.info-chunk-name {
					font-weight: 500;
					font-size: 14px;
					color: #fff;
				}
			}
			.info-num {
				margin-top: 4px;
				width: 100%;
				height: 30px;
				display: flex;
				align-items: center;
				justify-content: center;
				.num-val {
					height: 30px;
					font-weight: 500;
					font-size: 18px;
					color: #26fff1;
					line-height: 28px;
					font-family: MiSans, MiSans;
					margin-right: 6px;
				}
				.info-unit {
					color: #fff;
					height: 26px;
					font-size: 14px;
					font-family: MiSans-Regular;
					display: flex;
					align-items: flex-end;
				}
			}
			.total-num {
				.num-val {
					color: #ffa913;
				}
			}
			.total {
				background: linear-gradient(
					270deg,
					rgba(255, 169, 19, 0) 0%,
					rgba(255, 169, 19, 0.18) 46%,
					rgba(255, 169, 19, 0) 100%
				);
				border: 1px solid;
				border-image: linear-gradient(
						270deg,
						rgba(255, 169.00000512599945, 19.0000007674098, 0),
						rgba(
							255,
							169.00000512599945,
							19.0000007674098,
							0.20000000298023224
						),
						rgba(255, 169.00000512599945, 19.0000007674098, 0)
					)
					1 1;
				.info-chunk-name {
					font-weight: 500;
					font-size: 14px;
					color: #ffa913;
				}
			}
			&:last-child {
				margin-right: 0;
			}
		}
	}
	.exit-flowing-container {
		width: 936px;
		height: 280px;
		margin-top: 18px;
		margin-left: 48px;
		display: flex;
		.left {
			width: 744px;
			height: 100%;
			.left-one {
				width: 100%;
				height: 40px;
				display: flex;
				justify-content: flex-end;
				.exit-icon {
					margin-left: 8px;
				}
			}
			.left-flowing-container {
				height: 230px;
				margin-top: 10px;
				width: 100%;
				.left-flowing-item {
					width: 724px;
					height: 45px;
					background: linear-gradient(
						270deg,
						rgba(69, 131, 255, 0) 0%,
						rgba(69, 131, 255, 0.1) 49%,
						rgba(69, 131, 255, 0) 100%
					);
					border-top: 1px solid rgba(255, 255, 255, 0.08);
					display: flex;
					align-items: center;
					padding: 0 10px;
					font-size: 13px;
					position: relative;
					&:last-child {
						border-bottom: 1px solid rgba(255, 255, 255, 0.08);
					}
					.back-error {
						position: absolute;
						top: 0;
						left: 0;
						width: 744px;
						height: 45px;
						z-index: -1;
					}
				}
			}
		}
		.off-ramp {
			width: 163px;
			height: 268px;
			margin-left: 49px;
			margin-top: 12px;
			.ramp-one {
				width: 160px;
				height: 22px;
				display: flex;
				align-items: center;
				justify-content: flex-end;
				margin-bottom: 8px;
				.ramp-name {
					margin-right: 8px;
					font-weight: 500;
					font-size: 13px;
					color: #ffffff;
					line-height: 22px;
					text-align: right;
				}
			}
			.ramp-container {
				height: 238px;
				width: 100%;
				overflow: auto;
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
				.ramp-item {
					width: 158px;
					height: 68px;
					background: linear-gradient(
						270deg,
						rgba(38, 255, 241, 0) 0%,
						rgba(38, 255, 241, 0.08) 51%,
						rgba(38, 255, 241, 0) 100%
					);
					border-radius: 0px 0px 0px 0px;
					border: 1px solid;
					border-image: linear-gradient(
							270deg,
							rgba(38.0000015348196, 255, 241.00000083446503, 0),
							rgba(
								38.0000015348196,
								255,
								241.00000083446503,
								0.20000000298023224
							),
							rgba(38.0000015348196, 255, 241.00000083446503, 0)
						)
						1 1;
					margin-bottom: 8px;
					.item-info {
						display: flex;
						align-items: center;
						height: 20px;
						width: 100%;
						margin-top: 6px;
						justify-content: center;
						.flowing-title {
							font-weight: 500;
							font-size: 13px;
							color: #ffffff;
							width: 43px;
							height: 18px;
							line-height: 18px;
						}
						.flowing-num {
							font-weight: 500;
							font-size: 13px;
							color: #26fff1;
							margin-right: 12px;
						}
						.ramp-num {
							width: 66px;
							height: 20px;
							border-radius: 2px;
							border: 1px solid #26fff1;
							line-height: 18px;
							text-align: center;
							color: #26fff1;
							font-weight: 500;
							font-size: 12px;
						}
					}
					.item-img {
						height: 30px;
						width: 100%;
						display: flex;
						justify-content: flex-end;
						margin-top: 8px;
						img {
							height: 30px;
							width: 30px;
						}
						img:nth-child(1) {
							margin-right: 10px;
						}
						.sequence-player:nth-child(1) {
							margin-right: 10px;
						}
					}
					&:last-child {
						margin-bottom: 0;
					}
				}
			}
		}
	}
	.item-flow-name {
		font-weight: 500;
		color: rgba(255, 255, 255, 0.8);
		text-align: left;
	}
	.item-flow-val {
		width: 50px;
		font-weight: 500;
		color: #26fff1;
		text-align: left;
	}
	.margin-right-10 {
		margin-right: 10px;
	}
	.item-index {
		width: 22px;
		height: 22px;
		font-weight: 500;
		font-size: 13px;
		color: #ffffff;
		line-height: 22px;
		text-align: center;
		background-image: url("../../../assets/station-digtial-mangement/icon_lane_number.png");
		background-size: 100% 100%;
		background-repeat: no-repeat;
	}
	.box {
		height: 18px;
		width: 18px;
		background-image: url("../../../assets/station-digtial-mangement/icon_lane_close.png");
		background-size: 100% 100%;
		background-repeat: no-repeat;
	}
	.success-left {
		background-image: url("../../../assets/station-digtial-mangement/icon_pass_left.gif");
	}
	.success-right {
		background-image: url("../../../assets/station-digtial-mangement/icon_pass_right.gif");
	}
	.item-type {
		width: 50px;
		color: rgba(255, 255, 255, 0.8);
		font-weight: 500;
		font-size: 14px;
		margin: 0 8px;
	}
	.disconnect-link {
		width: 100px;
		height: 100%;
		display: flex;
		align-items: center;
		img {
			margin-left: 10px;
		}
		.link-label {
			width: 48px;
			font-size: 12px;
			color: #ff3737;
			margin-left: 4px;
			margin-right: 8px;
		}
	}
	.item-track {
		width: 418px;
		height: 46px;
		display: flex;
		justify-content: center;
		position: relative;
		.coil {
			width: 16px;
			height: 12px;
			margin-top: 13px;
		}
		.icon_arrow {
			height: 16px;
			width: 16px;
			margin-top: 15px;
		}
		.margin-right-110 {
			margin-right: 110px;
		}
		.margin-top-17 {
			margin-top: 17px;
		}
		.margin-top-19 {
			margin-top: 19px;
		}
		.track-progress {
			width: 418px;
			height: 18px;
			position: absolute;
			bottom: -10px;
			left: 0;
			background: #3161b0;
			border-radius: 228px;
			border: 1px solid rgba(255, 255, 255, 0.15);
			z-index: 1;
		}
		.bottom-35 {
			bottom: 35px;
		}
		.exit-progress {
			top: -7px;
			border: 1px solid rgba(255, 55, 55, 0.5);
			background: #835080;
		}
		.track-error {
			background: #835080;
			border-radius: 228px;
			border: 1px solid rgba(255, 55, 55, 0.5);
		}
	}
	.margin-right-8 {
		margin-right: 8px;
	}
	.entry-flowing-container {
		width: 744px;
		height: 262px;
		margin-top: 28px;
		margin-left: 146px;
		.right-one {
			width: 100%;
			height: 40px;
      margin-bottom: 10px;
			.entry-icon {
				margin-right: 8px;
			}
		}
		.right-flowing-container {
			height: 212px;
			width: 100%;
			.right-flowing-item {
				width: 744px;
				height: 45px;
				background: linear-gradient(
					270deg,
					rgba(69, 131, 255, 0) 0%,
					rgba(69, 131, 255, 0.1) 49%,
					rgba(69, 131, 255, 0) 100%
				);
				border-top: 1px solid rgba(255, 255, 255, 0.08);
				display: flex;
				align-items: center;
				padding: 0 10px;
				font-size: 13px;
				position: relative;
				&:last-child {
					border-bottom: 1px solid rgba(255, 255, 255, 0.08);
				}
				.back-error {
					position: absolute;
					top: 0;
					left: 0;
					width: 764px;
					height: 45px;
					z-index: -1;
				}
			}
		}
	}
}
</style>
<style lang="less">
.box-detail-popover {
	width: 200px !important;
	height: auto !important;
	background: rgba(34, 19, 33, 0.9)!important;
	border-radius: 4px!important;
	border: 1px solid #ff3737!important;
	padding: 6px 12px 12px !important;
	.popper__arrow {
		height: 10px!important;
		width: 24px!important;
		background: url("../../../assets/station-digtial-mangement/tooltip_arrow.png")!important;
		background-size: 100% 100%!important;
		background-repeat: no-repeat!important;
		border-top-color: transparent !important;
		bottom: -10px !important;
		&::after {
			display: none !important;
		}
	}
	.box-detail-container {
		width: auto;
		height: auto;
		.warning-one {
			height: 22px;
			font-weight: 500;
			font-size: 14px;
			color: #ff3737;
			line-height: 22px;
			margin-bottom: 6px;
		}
		.warning-two {
			height: 18px;
			margin-bottom: 4px;
			display: flex;
			height: 22px;
			background: #471818;
			border-radius: 2px;
			align-items: center;
			padding: 0 8px;
			.error-img {
				height: 14px;
				width: 14px;
				margin-right: 8px;
				background: url("../../../assets/station-digtial-mangement/icon_warn_red@2x.png")
					no-repeat center center;
				background-size: 100% 100%;
			}
			.error-name {
				font-weight: 500;
				font-size: 13px;
				color: #ff3737;
				line-height: 15px;
				height: 15px;
			}
		}
		.warning-info {
			background: #473618;
			.error-img {
				background: url("../../../assets/station-digtial-mangement/icon_warn@2x.png")
					no-repeat center center;
				background-size: 100% 100%;
			}
			.error-name {
				color: #ffa913;
			}
		}
	}
}
.device-alarm {
	background: rgba(34, 19, 33, 0.9)!important;
	border-radius: 4px!important;
	border: 1px solid #ffa913!important;
	.popper__arrow {
		height: 10px!important;
		width: 24px!important;
		background: url("../../../assets/station-digtial-mangement/tooltip_arrow_orange@2x.png")!important;
		background-size: 100% 100%!important;
		background-repeat: no-repeat!important;
		border-top-color: transparent !important;
		bottom: -10px !important;
		&::after {
			display: none !important;
		}
	}
	.warning-one {
		color: #ffa913 !important;
	}
}
</style>