<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="car-markers" :class="{ 'bottom-10': position === 'left' }">
		<!-- 
      向右移动
        middle: 中间(left: calc(50% - 48px));
        start: 起点(left: -46px);
        end: 终点(left: calc(100% - 69px)) 

      向左移动
        middle: 中间(left: calc(50% - 12px - 36px));
        start: 起点(left: calc(100% - 69px));
        end: 终点(left: -48px)
    -->
		<div
			class="mark-container"
			v-for="ele in carQueue"
			:key="ele.license"
			:class="{
				'right-middle': position === 'right' && ele.position === 'middle',
				'right-end': position === 'right' && ele.position === 'end',
				'right-start': position === 'right' && ele.position === 'start',
				moveRightFromStartToMiddle: position === 'right' && ele.toMiddle,
				moveRightFromMiddleToEnd: position === 'right' && ele.toEnd,
				'bottom-1': position === 'right',
				'left-middle': position === 'left' && ele.position === 'middle',
				'left-end': position === 'left' && ele.position === 'end',
				'left-start': position === 'left' && ele.position === 'start',
				moveLeftFromStartToMiddle: position === 'left' && ele.toMiddle,
				moveLeftFromMiddleToEnd: position === 'left' && ele.toEnd,
			}"
		>
			<span
				class="car-mark"
				:class="{
					'car-mark-right':
						position === 'right' && ele.carType === 1 && ele.carStatus === 1,
					'error-car-mark-right':
						position === 'right' && ele.carType === 1 && ele.carStatus === 0,
					'trunk-right':
						position === 'right' && ele.carType === 2 && ele.carStatus === 1,
					'error-trunk-right':
						position === 'right' && ele.carType === 2 && ele.carStatus === 0,
					car: position === 'left' && ele.carType === 1 && ele.carStatus === 1,
					'error-car-mark':
						position === 'left' && ele.carType === 1 && ele.carStatus === 0,
					trunk:
						position === 'left' && ele.carType === 2 && ele.carStatus === 1,
					'error-trunk':
						position === 'left' && ele.carType === 2 && ele.carStatus === 0,
				}"
			></span>
			<span class="arrow" v-if="ele.carStatus == 0"></span>
			<div class="license" v-if="ele.carStatus == 0">
				<span
					class="license-val"
					:class="{
						'yellow-plate': ele.licenseType === 2,
						'auto-plate': ele.licenseType === 1,
					}"
					>{{ ele.license }}</span
				>
			</div>
		</div>
	</div>
</template>

<script>

export default {
	name: "carMarkers",
	components: {},
	props: {
		carQueue: {
			type: Array,
			default: () => [],
		},
		position: {
			type: String,
			default: "right",
		},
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
@keyframes moveLeftFromStartToMiddle {
	from {
		left: calc(100% - 69px);
	}
	to {
		left: calc(50% - 48px);
	}
}

@keyframes moveLeftFromMiddleToEnd {
	from {
		left: calc(50% - 48px);
	}
	to {
		left: -48px;
	}
}
.moveLeftFromStartToMiddle {
	animation: moveLeftFromStartToMiddle 1s linear forwards;
}
.moveLeftFromMiddleToEnd {
	animation: moveLeftFromMiddleToEnd 1s linear forwards;
}
@keyframes moveRightFromStartToMiddle {
	from {
		left: -46px;
	}
	to {
		left: calc(50% - 48px);
	}
}

@keyframes moveRightFromMiddleToEnd {
	from {
		left: calc(50% - 48px);
	}
	to {
		left: calc(100% - 69px);
	}
}
.moveRightFromStartToMiddle {
	animation: moveRightFromStartToMiddle 1s linear forwards;
}
.moveRightFromMiddleToEnd {
	animation: moveRightFromMiddleToEnd 1s linear forwards;
}
.car-markers {
	position: absolute;
	width: 100%;
	height: 20px;
	bottom: -25px;
	.mark-container {
		position: absolute;
		width: 114px;
		height: auto;
		display: flex;
		bottom: 0;
		flex-direction: column-reverse;
		align-items: center;
		z-index: 9;
		.car-mark {
			height: 24px;
			width: 24px;
			margin-top: 12px;
		}
		.car {
			background: url("../../../../assets/station-digtial-mangement/icon_car_normal_left.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.error-car-mark {
			background: url("../../../../assets/station-digtial-mangement/icon_car_error_left.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.trunk {
			background: url("../../../../assets/station-digtial-mangement/icon_truck_normal_left.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.error-trunk {
			background: url("../../../../assets/station-digtial-mangement/icon_truck_error_left.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.car-mark-right {
			height: 24px;
			width: 24px;
			background: url("../../../../assets/station-digtial-mangement/icon_car_normal_right.png")
				no-repeat;
			background-size: 100% 100%;
			margin-top: 12px;
		}
		.error-car-mark-right {
			background: url("../../../../assets/station-digtial-mangement/icon_car_error_right.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.trunk-right {
			background: url("../../../../assets/station-digtial-mangement/icon_truck_normal_right.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.error-trunk-right {
			background: url("../../../../assets/station-digtial-mangement/icon_truck_error_right.png")
				no-repeat;
			background-size: 100% 100%;
		}
		.arrow {
			height: 14px;
			width: 26px;
			background: url("../../../../assets/station-digtial-mangement/tooltip_arrow.png")
				no-repeat;
			background-size: 100% 100%;
			position: absolute;
			top: 42px;
			left: 44px;
		}
		.license {
			height: 42px;
			width: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
			border: 1px solid #ff3737;
			background: rgba(34, 19, 33, 0.9);
			&-val {
				width: 74px;
				height: 24px;
				background-color: #2a86f3;
				border-radius: 2px;
				text-align: center;
				line-height: 24px;
				font-weight: 500;
				font-size: 12px;
				color: #ffffff;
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
		}
	}
	.left-middle {
		left: calc(50% - 48px); // 中间位置
	}
	.left-end {
		left: calc(0 - 72px); // 终点位置
	}
	.left-start {
		left: calc(100% - 69px); // 起点位置
	}
	.right-start {
		left: -46px;
	}
	.right-middle {
		left: calc(50% - 48px);
	}
	.right-end {
		left: calc(100% - 69px);
	}
	.bottom-1 {
		bottom: -1px;
	}
}
.bottom-10 {
  bottom: 20px;
}
</style>