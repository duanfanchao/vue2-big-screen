<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="sequence-player" :style="imageContainerStyle">
		<img
			:src="currentFrame"
			alt="序列动画"
			class="sequence-img"
			ref="imgElement"
		/>
	</div>
</template>

<script>
export default {
	name: "SequencePlayer",
	components: {},
	props: {
		// 📝 核心配置项
		frames: {
			type: Array,
			required: true, // 必须传入图片数组
			validator(value) {
				return value.every((item) => typeof item === "string");
			},
		},
		frameRate: {
			type: Number,
			default: 20, // 默认20FPS
		},
		autoStart: {
			type: Boolean,
			default: true, // 默认自动播放
		},
		imageContainerStyle: {
			type: Object,
			default() {
				return { width: "30px", height: "30px" };
			},
		},
	},
	data() {
		return {
			currentIndex: 0,
			intervalId: null,
			isPlaying: false,
		};
	},
	watch: {
		frames: {
			immediate: true,
			handler(newVal) {
				if (!newVal || newVal.length === 0) {
					console.warn("⚠️ 警告：未检测到有效图片序列");
				}
			},
		},
	},
	computed: {
		currentFrame() {
			return this.frames[this.currentIndex];
		},
	},
	methods: {
		start() {
			if (this.intervalId || !this.frames?.length) return;

			this.isPlaying = true;
			this.intervalId = setInterval(() => {
				this.currentIndex = (this.currentIndex + 1) % this.frames.length;
			}, 1000 / this.frameRate);
		},
		stop() {
			clearInterval(this.intervalId);
			this.intervalId = null;
			this.isPlaying = false;
		},
		reset() {
			this.stop();
			this.currentIndex = 0;
		},
		jumpTo(index) {
			if (index >= 0 && index < this.frames.length) {
				this.currentIndex = index;
			}
		},
	},
	created() {},
	mounted() {
		if (this.autoStart) this.start();
	},
	beforeDestroy() {
		this.stop();
	},
};
</script>

<style lang="less" scoped>
.sequence-player {
  display: flex;
  justify-content: center;
  align-items: center;
}
.sequence-img {
  height: 100%;
  width: 100%;
  image-rendering: high-quality;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: opacity 0.3s ease; /* 可选：添加淡入淡出效果 */
}
</style>