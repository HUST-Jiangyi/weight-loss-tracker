import { FoodItem } from '../types';

const foods: FoodItem[] = [
  // 主食
  { id: 'f1', name: '白米饭', aliases: ['米饭', '大米饭', '白饭'], kcal: 116, unit: '/100g', category: '主食' },
  { id: 'f2', name: '糙米饭', aliases: ['糙米', '糙米饭'], kcal: 111, unit: '/100g', category: '主食' },
  { id: 'f3', name: '小米粥', aliases: ['小米'], kcal: 46, unit: '/100g', category: '主食' },
  { id: 'f4', name: '白粥', aliases: ['稀饭', '大米粥'], kcal: 46, unit: '/100g', category: '主食' },
  { id: 'f5', name: '馒头', aliases: ['白馒头', '饅頭'], kcal: 221, unit: '/100g', category: '主食' },
  { id: 'f6', name: '全麦面包', aliases: ['全麦', '全麦吐司'], kcal: 246, unit: '/100g', category: '主食' },
  { id: 'f7', name: '白面包', aliases: ['白吐司', '吐司', '切片面包'], kcal: 265, unit: '/100g', category: '主食' },
  { id: 'f8', name: '面条', aliases: ['挂面', '素面', '阳春面'], kcal: 110, unit: '/100g', category: '主食' },
  { id: 'f9', name: '意面', aliases: ['意大利面', '意麵', 'spaghetti'], kcal: 131, unit: '/100g', category: '主食' },
  { id: 'f10', name: '油条', aliases: ['油条'], kcal: 386, unit: '/100g', category: '主食' },
  { id: 'f11', name: '饺子', aliases: ['水饺', '蒸饺'], kcal: 240, unit: '/份', category: '主食' },
  { id: 'f12', name: '包子', aliases: ['肉包', '菜包'], kcal: 200, unit: '/份', category: '主食' },
  { id: 'f13', name: '玉米', aliases: ['甜玉米', '玉米棒'], kcal: 112, unit: '/100g', category: '主食' },
  { id: 'f14', name: '红薯', aliases: ['地瓜', '番薯', '甘薯'], kcal: 86, unit: '/100g', category: '主食' },
  { id: 'f15', name: '土豆', aliases: ['马铃薯', '洋芋', '马铃薯'], kcal: 81, unit: '/100g', category: '主食' },
  { id: 'f16', name: '燕麦', aliases: ['燕麦片', '麦片', '燕麦粥'], kcal: 367, unit: '/100g', category: '主食' },
  { id: 'f17', name: '鸡蛋', aliases: ['蛋', '鸡蛋白煮'], kcal: 72, unit: '/份', category: '肉蛋奶' },
  { id: 'f18', name: '鸡胸肉', aliases: ['鸡胸', '鸡脯'], kcal: 133, unit: '/100g', category: '肉蛋奶' },
  { id: 'f19', name: '鸡腿肉', aliases: ['鸡腿', '鸡大腿'], kcal: 181, unit: '/100g', category: '肉蛋奶' },
  { id: 'f20', name: '牛肉', aliases: ['瘦牛肉', '牛腱子'], kcal: 125, unit: '/100g', category: '肉蛋奶' },
  { id: 'f21', name: '牛腩', aliases: ['牛肋条'], kcal: 215, unit: '/100g', category: '肉蛋奶' },
  { id: 'f22', name: '猪瘦肉', aliases: ['猪肉', '里脊肉', '猪里脊'], kcal: 143, unit: '/100g', category: '肉蛋奶' },
  { id: 'f23', name: '猪五花肉', aliases: ['五花肉', '三层肉'], kcal: 395, unit: '/100g', category: '肉蛋奶' },
  { id: 'f24', name: '排骨', aliases: ['猪小排', '肋排'], kcal: 264, unit: '/100g', category: '肉蛋奶' },
  { id: 'f25', name: '羊肉', aliases: ['瘦羊肉'], kcal: 203, unit: '/100g', category: '肉蛋奶' },
  { id: 'f26', name: '虾', aliases: ['虾仁', '白虾', '基围虾'], kcal: 93, unit: '/100g', category: '肉蛋奶' },
  { id: 'f27', name: '三文鱼', aliases: ['鲑鱼', 'salmon', ' salmon'], kcal: 139, unit: '/100g', category: '肉蛋奶' },
  { id: 'f28', name: '豆腐', aliases: ['白豆腐', '嫩豆腐'], kcal: 81, unit: '/100g', category: '肉蛋奶' },
  { id: 'f29', name: '牛奶', aliases: ['纯牛奶', '鲜牛奶', '全脂牛奶'], kcal: 66, unit: '/100ml', category: '肉蛋奶' },
  { id: 'f30', name: '脱脂牛奶', aliases: ['脱脂奶', '无脂牛奶'], kcal: 35, unit: '/100ml', category: '肉蛋奶' },
  { id: 'f31', name: '酸奶', aliases: ['原味酸奶', '希腊酸奶'], kcal: 72, unit: '/100g', category: '肉蛋奶' },
  { id: 'f32', name: '鸡蛋炒饭', aliases: ['蛋炒饭', '炒饭'], kcal: 180, unit: '/份', category: '主食' },
  { id: 'f33', name: '西兰花', aliases: ['花椰菜', '青花菜', 'broccoli'], kcal: 34, unit: '/100g', category: '蔬菜' },
  { id: 'f34', name: '菠菜', aliases: ['菠菜'], kcal: 23, unit: '/100g', category: '蔬菜' },
  { id: 'f35', name: '生菜', aliases: ['生菜', '莴苣'], kcal: 13, unit: '/100g', category: '蔬菜' },
  { id: 'f36', name: '西红柿', aliases: ['番茄', '蕃茄', '柿子'], kcal: 18, unit: '/100g', category: '蔬菜' },
  { id: 'f37', name: '黄瓜', aliases: ['青瓜', '胡瓜'], kcal: 15, unit: '/100g', category: '蔬菜' },
  { id: 'f38', name: '白菜', aliases: ['大白菜', '小白菜', '娃娃菜'], kcal: 15, unit: '/100g', category: '蔬菜' },
  { id: 'f39', name: '胡萝卜', aliases: ['红萝卜', '胡蘿蔔'], kcal: 37, unit: '/100g', category: '蔬菜' },
  { id: 'f40', name: '芹菜', aliases: ['西芹', '旱芹'], kcal: 14, unit: '/100g', category: '蔬菜' },
  { id: 'f41', name: '茄子', aliases: ['紫茄', '落苏'], kcal: 25, unit: '/100g', category: '蔬菜' },
  { id: 'f42', name: '青椒', aliases: ['甜椒', '灯笼椒', '彩椒'], kcal: 22, unit: '/100g', category: '蔬菜' },
  { id: 'f43', name: '洋葱', aliases: ['洋蔥', '圆葱'], kcal: 40, unit: '/100g', category: '蔬菜' },
  { id: 'f44', name: '蘑菇', aliases: ['口蘑', '白蘑菇', '鲜菇'], kcal: 20, unit: '/100g', category: '蔬菜' },
  { id: 'f45', name: '木耳', aliases: ['黑木耳', '云耳'], kcal: 25, unit: '/100g', category: '蔬菜' },
  { id: 'f46', name: '紫菜', aliases: ['海苔'], kcal: 35, unit: '/100g', category: '蔬菜' },
  { id: 'f47', name: '苹果', aliases: ['apple', 'ap'], kcal: 52, unit: '/100g', category: '水果' },
  { id: 'f48', name: '香蕉', aliases: ['banana'], kcal: 89, unit: '/100g', category: '水果' },
  { id: 'f49', name: '橙子', aliases: ['orange', '甜橙', '脐橙'], kcal: 47, unit: '/100g', category: '水果' },
  { id: 'f50', name: '西瓜', aliases: ['watermelon'], kcal: 30, unit: '/100g', category: '水果' },
  { id: 'f51', name: '葡萄', aliases: ['提子', 'grapes'], kcal: 69, unit: '/100g', category: '水果' },
  { id: 'f52', name: '草莓', aliases: ['strawberry'], kcal: 32, unit: '/100g', category: '水果' },
  { id: 'f53', name: '蓝莓', aliases: ['blueberry'], kcal: 57, unit: '/100g', category: '水果' },
  { id: 'f54', name: '猕猴桃', aliases: ['奇异果', 'kiwi'], kcal: 61, unit: '/100g', category: '水果' },
  { id: 'f55', name: '梨', aliases: ['雪梨', '鸭梨', 'pear'], kcal: 51, unit: '/100g', category: '水果' },
  { id: 'f56', name: '水', aliases: ['白水', '白开水', '纯净水'], kcal: 0, unit: '/杯', category: '饮料' },
  { id: 'f57', name: '可乐', aliases: ['cola', '可口可乐', '百事可乐'], kcal: 43, unit: '/100ml', category: '饮料' },
  { id: 'f58', name: '雪碧', aliases: ['sprite'], kcal: 42, unit: '/100ml', category: '饮料' },
  { id: 'f59', name: '美式咖啡', aliases: ['美式', '黑咖啡', 'Americano'], kcal: 3, unit: '/杯', category: '饮料' },
  { id: 'f60', name: '拿铁咖啡', aliases: ['拿铁', 'latte', 'caffè latte'], kcal: 110, unit: '/杯', category: '饮料' },
  { id: 'f61', name: '绿茶', aliases: ['茶', '清茶'], kcal: 1, unit: '/杯', category: '饮料' },
  { id: 'f62', name: '奶茶', aliases: ['珍珠奶茶', '波霸奶茶', '奶绿'], kcal: 320, unit: '/杯', category: '饮料' },
  { id: 'f63', name: '橙汁', aliases: ['鲜榨橙汁', '果汁'], kcal: 45, unit: '/100ml', category: '饮料' },
  { id: 'f64', name: '啤酒', aliases: ['beer', '瓶酒'], kcal: 43, unit: '/100ml', category: '饮料' },
  { id: 'f65', name: '薯片', aliases: ['薯片', '乐事', 'potato chips'], kcal: 536, unit: '/100g', category: '零食' },
  { id: 'f66', name: '巧克力', aliases: ['chocolate', '朱古力'], kcal: 546, unit: '/100g', category: '零食' },
  { id: 'f67', name: '饼干', aliases: ['曲奇', 'cookie', 'cookies'], kcal: 433, unit: '/100g', category: '零食' },
  { id: 'f68', name: '蛋糕', aliases: ['奶油蛋糕', '蛋糕卷'], kcal: 347, unit: '/100g', category: '零食' },
  { id: 'f69', name: '冰淇淋', aliases: ['冰激凌', 'ice cream', '雪糕'], kcal: 207, unit: '/100g', category: '零食' },
  { id: 'f70', name: '薯条', aliases: ['fries', 'French fries'], kcal: 312, unit: '/份', category: '零食' },
  { id: 'f71', name: '辣条', aliases: ['辣片', '麻辣条'], kcal: 420, unit: '/100g', category: '零食' },
  { id: 'f72', name: '坚果', aliases: ['混合坚果', '每日坚果'], kcal: 560, unit: '/100g', category: '零食' },
  { id: 'f73', name: '方便面', aliases: ['泡面', '方便麵', '速食面'], kcal: 462, unit: '/份', category: '外卖' },
  { id: 'f74', name: '麻辣烫', aliases: ['冒菜'], kcal: 120, unit: '/100g', category: '外卖' },
  { id: 'f75', name: '汉堡', aliases: ['hamburger', 'burger', '牛肉堡'], kcal: 540, unit: '/份', category: '外卖' },
  { id: 'f76', name: '披萨', aliases: ['pizza', 'pizza'], kcal: 250, unit: '/100g', category: '外卖' },
  { id: 'f77', name: '寿司', aliases: ['sushi', '握寿司'], kcal: 200, unit: '/份', category: '外卖' },
  { id: 'f78', name: '沙拉', aliases: ['色拉', '蔬菜沙拉', '凯撒沙拉'], kcal: 60, unit: '/100g', category: '外卖' },
  { id: 'f79', name: '麻辣香锅', aliases: ['香锅'], kcal: 200, unit: '/100g', category: '外卖' },
  { id: 'f80', name: '炸鸡', aliases: ['炸鸡腿', '炸鸡翅', 'KFC'], kcal: 280, unit: '/100g', category: '外卖' },
  { id: 'f81', name: '豆浆', aliases: ['豆奶', '无糖豆浆'], kcal: 31, unit: '/100ml', category: '饮料' },
  { id: 'f82', name: '包子(肉)', aliases: ['鲜肉包', '肉包子'], kcal: 220, unit: '/份', category: '主食' },
  { id: 'f83', name: '包子(素)', aliases: ['素包子', '菜包'], kcal: 170, unit: '/份', category: '主食' },
  { id: 'f84', name: '猕猴桃', aliases: ['奇异果'], kcal: 61, unit: '/100g', category: '水果' },
  { id: 'f85', name: '哈密瓜', aliases: ['甜瓜'], kcal: 34, unit: '/100g', category: '水果' },
  { id: 'f86', name: '芒果', aliases: ['mango'], kcal: 60, unit: '/100g', category: '水果' },
  { id: 'f87', name: '榴莲', aliases: ['durian'], kcal: 147, unit: '/100g', category: '水果' },
];

export default foods;

export function searchFoods(query: string, maxResults = 10): FoodItem[] {
  if (!query.trim()) return [];
  const q = query.trim().toLowerCase();
  const results: FoodItem[] = [];

  for (const f of foods) {
    if (
      f.name.toLowerCase().includes(q) ||
      f.aliases.some(a => a.toLowerCase().includes(q))
    ) {
      results.push(f);
      if (results.length >= maxResults) break;
    }
  }
  return results;
}
