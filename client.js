window.__ModuleLoader__.load({
  id: 'yesgo-dsh-test',
  factory(require) {
    const { createElement: h } = require('react')
    const id = 'yesgo-dsh-test'

    function Icon({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24',
        fill: 'none', stroke: 'currentColor', strokeWidth: 1.7,
        strokeLinejoin: 'round', 'aria-hidden': true,
      }, h('path', { d: 'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10' }))
    }

    function Page() {
      return h('div', {
        style: { display: 'grid', placeItems: 'center', height: '100%', width: '100%' },
      }, '测试界面')
    }

    function apply({ slots }) {
      slots.inject('main', () => slots.register({ name: 'main', key: id }, Page))
      slots.inject('sidebar.panellist', () => slots.register({
        name: 'sidebar.panellist', id, order: 20, label: () => '测试插件',
      }, Icon))
    }

    return { inject: ['slots'], apply }
  },
})
