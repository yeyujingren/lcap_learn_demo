<!-- index.vue -->
<template>
    <my-card />
</template>
<script>
// 默认可使用组件区块实例作为主题配置预览
import createStoriesPreview from '@lcap/builder/input/vue2/stories-preview';
import * as stories from '../stories/block.stories';

const MyCard = createStoriesPreview(stories);

export default {
  components: {
    MyCard,
  },
};
</script>