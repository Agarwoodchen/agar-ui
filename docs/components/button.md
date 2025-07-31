````md
# Button 按钮

常用操作按钮，支持多种类型、尺寸、状态与图标插槽。

## 基础用法

```vue
<template>
  <agar-button>默认按钮</agar-button>
</template>
```
````

## 按钮类型

```vue
<template>
  <agar-button type="primary">主要按钮</agar-button>
  <agar-button type="success">成功按钮</agar-button>
  <agar-button type="warning">警告按钮</agar-button>
  <agar-button type="danger">危险按钮</agar-button>
  <agar-button type="info">信息按钮</agar-button>
  <agar-button type="text">文字按钮</agar-button>
  <agar-button type="link">链接按钮</agar-button>
</template>
```

## 禁用状态

```vue
<template>
  <agar-button disabled>禁用按钮</agar-button>
  <agar-button type="primary" disabled>禁用按钮</agar-button>
</template>
```

## 加载中

```vue
<template>
  <agar-button loading>加载中</agar-button>
</template>
```

支持自定义 loading 插槽：

```vue
<template>
  <agar-button loading>
    <template #loading> 🔄加载中... </template>
  </agar-button>
</template>
```

## 尺寸

```vue
<template>
  <agar-button size="small">小按钮</agar-button>
  <agar-button size="medium">中按钮</agar-button>
  <agar-button size="large">大按钮</agar-button>
</template>
```

## 圆角 & 圆形

```vue
<template>
  <agar-button round>圆角按钮</agar-button>
  <agar-button circle>
    <template #icon>❤️</template>
  </agar-button>
</template>
```

## 块级按钮

```vue
<template>
  <agar-button block type="primary">块级按钮</agar-button>
</template>
```

## 边框按钮

```vue
<template>
  <agar-button border type="primary">边框按钮</agar-button>
</template>
```

## 插槽

| 插槽名  | 说明           |
| ------- | -------------- |
| default | 按钮文字内容   |
| icon    | 图标插槽       |
| loading | 自定义 loading |

---

## Props

| 名称       | 类型      | 默认值      | 说明           |
| ---------- | --------- | ----------- | -------------- |
| `type`     | `string`  | `"default"` | 按钮类型       |
| `size`     | `string`  | `"medium"`  | 按钮尺寸       |
| `disabled` | `boolean` | `false`     | 是否禁用       |
| `loading`  | `boolean` | `false`     | 是否加载中     |
| `round`    | `boolean` | `false`     | 是否为圆角按钮 |
| `circle`   | `boolean` | `false`     | 是否为圆形按钮 |
| `block`    | `boolean` | `false`     | 是否块级显示   |
| `text`     | `boolean` | `false`     | 是否为文字按钮 |
| `link`     | `boolean` | `false`     | 是否为链接按钮 |
| `border`   | `boolean` | `false`     | 是否显示边框   |

---

## 事件

| 事件名  | 说明         |
| ------- | ------------ |
| `click` | 按钮点击事件 |

---
