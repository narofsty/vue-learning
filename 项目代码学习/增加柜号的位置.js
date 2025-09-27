
const boxNoProps = ['boxNo', 'dhhbh'];
const boxNoIndex = tempList.findIndex(item => boxNoProps.includes(item.prop));

// 依然先判断 session storage
if (window.sessionStorage.getItem("zxbh") === '1234556') {

  // 1. 准备工作
  const cabinetColumn = { prop: 'cabinetnum', label: '柜号' };
  const tempList = this.tableList.filter(item => item.prop !== 'cabinetnum');
  
  // ==================== 主要改动点 ====================
  // 定义“档案盒编号”所有可能的 prop 名称
  const boxNoProps = ['boxNo', 'dhhbh']; 
  // 定义“档案盒名称”所有可能的 prop 名称 (作为示例，您也可以为它定义多个)
  const boxNameProps = ['boxName'];
  // ====================================================

  // 2. 优先级第一：寻找“档案盒编号”的索引
  // 使用 .includes() 来进行灵活匹配
  const boxNoIndex = tempList.findIndex(item => boxNoProps.includes(item.prop));

  let newTableList;

  if (boxNoIndex !== -1) {
    // --- 情况一：找到了“档案盒编号” ---
    console.log("找到了'档案盒编号'，在其右侧插入'柜号'");
    newTableList = [
      ...tempList.slice(0, boxNoIndex + 1),
      cabinetColumn,
      ...tempList.slice(boxNoIndex + 1)
    ];

  } else {
    // --- 情况二：没有找到“档案盒编号”，进入第二优先级 ---
    const boxNameIndex = tempList.findIndex(item => boxNameProps.includes(item.prop));

    if (boxNameIndex !== -1) {
      // --- 情况二(a)：找到了“档案盒名称” ---
      console.log("未找到'档案盒编号'，但找到了'档案盒名称'，在其左侧插入'柜号'");
      newTableList = [
        ...tempList.slice(0, boxNameIndex),
        cabinetColumn,
        ...tempList.slice(boxNameIndex)
      ];
    } else {
      // --- 情况二(b)：备用方案，两者都没找到 ---
      console.log("两者都未找到，在末尾添加'柜号'");
      newTableList = [...tempList, cabinetColumn];
    }
  }

  // 3. 最后一步：用生成的新数组替换旧数组
  this.tableList = newTableList;
}