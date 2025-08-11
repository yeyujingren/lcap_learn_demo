import Component from '../index';

export default {
  id: 'my-card-examples',
  title: '组件列表/MyCard/示例',
  component: Component,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'padded',
  },
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
};

export const Example1 = {
  name: '基本用法',
  render: (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    template: `<my-card v-bind="$props">
      <template #extra>
        more
      </template>
      <p>card content</p>
      <p>card content</p>
      <p>card content</p>
    </my-card>`,
  }),
}; 