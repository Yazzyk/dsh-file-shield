/**
 * 路径断言与构造在两种平台上的统一写法。
 *
 * 插件内部比较路径时先用 `toPosix` 归一化，所以断言也让实际值走同一套归一化：同一条
 * 用例在 POSIX 与 Windows 上检验的是同一个不变式，而不是宿主拼出来的分隔符。
 *
 * 另一件容易踩的事是根相对路径：Windows 上 `resolve('/ws')` 会补上当前盘符（`D:\ws`），
 * 所以凡是"产品侧会解析相对路径"的用例，根必须用 {@link hostPath} 构造，否则根停在
 * `/ws`、候选却落在 `D:\ws\...`，两边永远匹配不上。
 *
 * @module dsh-file-shield/tests/support/paths
 */

import { resolve } from 'node:path'
import { toPosix } from '../../src/host/rules.js'

/**
 * 把用例里写的根换成宿主上的绝对路径。
 *
 * @param {string} value - 用例里写的根，例如 `/ws`。
 * @returns {string} 宿主拼法下的同一个根；Windows 上会带上当前盘符。
 */
export function hostPath(value) {
  return resolve(value)
}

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

/**
 * 用例里写的绝对路径按宿主语义解析，再归一化成 `/` 拼法。
 *
 * @param {string} value - 用例里写的绝对路径，例如 `/ws/40`。
 * @returns {string} 断言里可以直接比较的拼法。
 */
export function posixAbsPath(value) {
  return toPosix(resolve(value))
}
