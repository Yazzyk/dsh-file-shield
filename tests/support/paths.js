/**
 * 路径断言在两种平台上的统一写法。
 *
 * 插件内部比较路径时先用 `toPosix` 归一化，所以断言也让实际值走同一套归一化：同一条
 * 用例在 POSIX 与 Windows 上检验的是同一个不变式，而不是宿主拼出来的分隔符。
 *
 * 只归一化**宿主动态拼出来**的那一侧（`join`、`resolve`、`~` 展开、`process.cwd()`）；
 * 用例里写死的 `/ws/...` 字面量本来就在 `/` 拼法上，过不过都一样。
 *
 * @module dsh-file-shield/tests/support/paths
 */

import { toPosix } from '../../src/host/rules.js'

/**
 * 把一个绝对路径归一化成断言所用的 `/` 拼法。
 *
 * @param {string} value - 宿主拼出来的路径。
 * @returns {string} 以 `/` 分隔的同一路径。
 */
export function posixPath(value) {
  return toPosix(value)
}

/**
 * 逐项归一化一个路径列表。
 *
 * @param {readonly string[]} values - 宿主拼出来的路径列表。
 * @returns {string[]} 以 `/` 分隔的同一批路径。
 */
export function posixPaths(values) {
  return values.map(posixPath)
}
