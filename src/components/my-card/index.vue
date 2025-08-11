<template>
  <div :class="$style.myCard">
    <div :class="$style.header" v-if="title || $slots.extra">
      <span :class="$style.title">{{ title }}</span>
      <span :class="$style.extra">
        <slot name="extra"></slot>
      </span>
    </div>
    <div :class="$style.body">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'my-card',
  props: {
    title: {
      type: String,
      default: 'MyCard'
    }
  }
};
</script>

<style module>
@import url('./theme/vars.css');
.myCard {
  background: var(--my-card-background-color);
  border: var(--my-card-border);
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.03);
  padding: 0;
  transition: box-shadow 0.3s;
  margin: 16px 0;
}
.myCard:hover {
  box-shadow: var(--my-card-hover-shadow);
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px 0 24px;
  font-size: 16px;
  font-weight: 500;
  border-bottom: var(--my-card-border);
  min-height: 48px;
}
.title {
  color: var(--my-card-title-color);
}
.extra {
  font-size: 14px;
  color: var(--my-card-extra-color);
  cursor: pointer;
}
.body {
  padding: 16px 24px;
}
</style>
