/// <reference types="@nasl/types" />
namespace extensions.learn_demo.viewComponents {
  const { Component, Prop, ViewComponent, Slot, Method, Param, Event, ViewComponentOptions } = nasl.ui;

  @ExtensionComponent({
    type: 'pc',
    ideusage: {
      idetype: 'container',
    }
  })
  @Component({
    title: '卡片组件',
    description: '卡片组件',
  })
  export class MyCard extends ViewComponent {
    constructor(options?: Partial<MyCardOptions>) {
      super();
    }
  }

  export class MyCardOptions extends ViewComponentOptions {
    @Prop({
      title: '内容',
      description: '显示文本',
      setter: {
        concept: 'InputSetter'
      }
    })
    title: any = '';

    @Slot({
      title: '默认插槽',  // 名称
      description: '默认插槽', // 描述
    })
    slotDefault: () => Array<nasl.ui.ViewComponent>;

    @Slot({
      title: '额外插槽',
      description: '额外插槽',
    })
    slotExtra: () => Array<nasl.ui.ViewComponent>;
  }
}
