<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="version-data">
		<div
			class="item"
			v-for="item in versionList"
			:key="item.versionName"
			:class="{ 'name-error': item.versionStatus === 1 }"
		>
			<div class="item-name">{{ item.versionName }}：</div>
			<div class="item-value overflow-hidden" :title="item.version">
				{{ item.version }}
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: "",
	components: {},
	props: {
		versionList: {
			type: Array,
			default: () => [],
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
@import "../../style/mixin.less";

.version-data {
	height: 100%;
	display: flex;
	flex-direction: column;
	font-family: PingFang SC, PingFang SC;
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
	.overflow-hidden {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	.item {
		width: 191px;
		height: 18px;
		font-weight: 500;
		color: #ffffff;
		display: flex;
		align-items: center;
		margin-bottom: 3px;
		.item-name {
			max-width: 150px;
			height: 18px;
			line-height: 18px;
			text-align: right;
      font-size: 12px;
		}
		.item-value {
			flex: 1;
			min-width: 0;
			height: 18px;
			line-height: 18px;
			text-align: left;
		  font-size: 12px;
		}
		&:last-child {
			margin-bottom: 0;
		}
	}
	.name-error {
		color: #ff5a5a;
	}
}
</style>