/**
 * 列表转树 + 同级排序
 * @param {Array} list          原始扁平数组
 * @param {*} rootValue         根节点的 parent_id 值，默认 null
 * @param {String} idKey        唯一标识字段，默认 'menu_id'
 * @param {String} parentKey    指向父节点的字段，默认 'parent_id'
 * @param {String} childrenKey  存放子节点的字段，默认 'children'
 * @param {String} sortKey      排序依据字段，空/不传则保持原顺序
 * @returns {Array}             树形结构
 */
function arrayToTree(
	list,
	rootValue = null,
	idKey = 'menu_id',
	parentKey = 'parent_id',
	childrenKey = 'children',
	sortKey = 'sort',
	uniqueKey = 'menuId'
) {

	/**
	 * 根据指定字段去重
	 * @param {Array} arr 原始数组
	 * @param {String} key 去重依据的字段名
	 * @returns {Array} 去重后的数组
	 */
	function uniqueByKey(arr, key) {
		const seen = new Map();
		return arr.filter(item => {

			const keyValue = item[key];
			if (seen.has(keyValue)) {
				return false;
			}
			seen.set(keyValue, true);
			return true;
		});
	}

	// 0. 去重处理（如果指定了去重字段）
	list = uniqueByKey(list, uniqueKey);

	// 1. 建立 id -> 节点 映射，并初始化 children
	const map = {};
	list.forEach(item => {
		map[item[idKey]] = {
			...item,
			[childrenKey]: []
		};
	});


	// 2. 挂载到父节点
	const tree = [];
	list.forEach(item => {
		const node = map[item[idKey]];
		const pId = item[parentKey];

		if (pId === rootValue) {
			tree.push(node);
		} else {
			const parent = map[pId];
			if (parent) parent[childrenKey].push(node);
		}
	});

	// 3. 递归排序（只排同级）
	function sortChildren(nodes) {
		if (!sortKey) return; // 没传排序字段直接跳过
		nodes.sort((a, b) => a[sortKey] - b[sortKey]);
		nodes.forEach(n => sortChildren(n[childrenKey]));
	}
	sortChildren(tree);

	return tree;
}



export default {
	arrayToTree
}