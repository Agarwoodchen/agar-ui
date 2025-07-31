// packages/hooks/useNamespace.js

export const defaultNamespace = 'agar'

const _bem = (namespace, block, blockSuffix, element, modifier) => {
  let cls = `${namespace}-${block}`
  if (blockSuffix) cls += `-${blockSuffix}`
  if (element) cls += `__${element}`
  if (modifier) cls += `--${modifier}`
  return cls
}

export const useNamespace = (block = 'unknown') => {
  const namespace = defaultNamespace

  const b = (blockSuffix = '') => _bem(namespace, block, blockSuffix)
  const e = (element) => element ? _bem(namespace, block, '', element) : ''
  const m = (modifier) => modifier ? _bem(namespace, block, '', '', modifier) : ''
  const be = (blockSuffix, element) =>
    blockSuffix && element ? _bem(namespace, block, blockSuffix, element) : ''
  const em = (element, modifier) =>
    element && modifier ? _bem(namespace, block, '', element, modifier) : ''
  const bm = (blockSuffix, modifier) =>
    blockSuffix && modifier ? _bem(namespace, block, blockSuffix, '', modifier) : ''
  const bem = (blockSuffix, element, modifier) =>
    blockSuffix && element && modifier ? _bem(namespace, block, blockSuffix, element, modifier) : ''

  const is = (name, state) => name && state ? `is-${name}` : ''
  const isName = is // 别名支持

  const modifierName = (name, value) =>
    name && value ? `${b()}--${name}-${value}` : ''

  /**
   * 自动生成 class 列表
   * @param {Object} options { m, is, modifier }
   * @returns string[]
   */
  const toClass = (options = {}) => {
    const cls = [b()]
    if (options.m) cls.push(m(options.m))
    if (options.modifier) {
      Object.entries(options.modifier).forEach(([k, v]) => {
        if (v) cls.push(modifierName(k, v))
      })
    }
    if (options.is) {
      Object.entries(options.is).forEach(([k, v]) => {
        if (v) cls.push(is(k, v))
      })
    }
    return cls.filter(Boolean)
  }

  return {
    namespace,
    b,
    e,
    m,
    be,
    em,
    bm,
    bem,
    is,
    isName,
    modifierName,
    toClass,
  }
}
