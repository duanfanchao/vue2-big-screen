<!--
  * @projectName: 
  * @desc: 
  * @author: duanfanchao
  * @date: 2024/06/20 10:00:00
-->
<template>
	<div class="car-tabs">
		<div class="tab-list">
			<div
				class="tab-name"
				v-for="item in tabData"
				:key="item.value"
				:class="{ 'tab-name-active': item.value === activeTab }"
				@click="changeTab(item)"
			>
				{{ item.label }}
			</div>
		</div>
		<div class="total">
			<span class="total-label">{{ itemName }}：</span>
			<span class="total-num">{{ totalNum }}</span>
		</div>
	</div>
</template>

<script>
export default {
	name: "",
	components: {},
	props: {
		tabData: {
			type: Array,
			default: () => [],
		},
		itemName: {
			type: String,
			default: "",
		},
		totalNum: {
			type: Number,
			default: 0,
		},
		moduleName: {
			type: Number,
		},
    activeTab: {
      type: Number,
      default: 0,
    },
	},
	data() {
		return {};
	},
	computed: {},
	methods: {
		changeTab({ label, value }) {
      this.$emit('tab-change', {
        name: this.moduleName,
        value,
      })
		},
	},
	created() {},
	mounted() {},
};
</script>

<style lang="less" scoped>
.car-tabs {
	height: 22px;
	width: 100%;
	display: flex;
	margin-top: 10px;
	padding: 0 16px;
	justify-content: space-between;
	.tab-list {
		width: 204px;
		height: 22px;
		display: flex;
		.tab-name {
			width: 44px;
			height: 22px;
			line-height: 20px;
			text-align: center;
			border-radius: 2px 2px 2px 2px;
			border: 1px solid rgba(255, 255, 255, 0.3);
			margin-right: 8px;
			cursor: pointer;
      font-size: 12px;
			&-active {
				border-color: #26fff1;
				color: #26fff1;
			}
		}
	}
	.total {
		width: 130px;
		height: 22px;
		display: flex;
		align-items: center;
		font-size: 14px;
		.total-label {
			color: #fff;
		}
		.total-num {
			color: #26fff1;
		}
	}
}
</style>