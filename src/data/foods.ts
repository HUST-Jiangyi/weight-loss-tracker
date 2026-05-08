import { FoodTemplate } from '../types';

const foods: FoodTemplate[] = [
  // 主食
  { id: 'f1', name: '米饭一碗', aliases: ['白米饭', '大米饭', '白饭', '米饭'], kcal: 232, category: '主食', source: 'builtin' },
  { id: 'f2', name: '糙米饭一碗', aliases: ['糙米', '糙米饭'], kcal: 222, category: '主食', source: 'builtin' },
  { id: 'f3', name: '小米粥一碗', aliases: ['小米', '小米稀饭'], kcal: 115, category: '主食', source: 'builtin' },
  { id: 'f4', name: '白粥一碗', aliases: ['稀饭', '大米粥', '白粥'], kcal: 115, category: '主食', source: 'builtin' },
  { id: 'f5', name: '馒头1个', aliases: ['白馒头', '饅頭', '馒头'], kcal: 221, category: '主食', source: 'builtin' },
  { id: 'f6', name: '全麦面包2片', aliases: ['全麦', '全麦吐司', '全麦面包'], kcal: 148, category: '主食', source: 'builtin' },
  { id: 'f7', name: '白面包2片', aliases: ['白吐司', '吐司', '切片面包', '白面包'], kcal: 160, category: '主食', source: 'builtin' },
  { id: 'f8', name: '面条一碗', aliases: ['挂面', '素面', '阳春面', '面条'], kcal: 275, category: '主食', source: 'builtin' },
  { id: 'f9', name: '意面一份', aliases: ['意大利面', '意麵', 'spaghetti', '意面'], kcal: 328, category: '主食', source: 'builtin' },
  { id: 'f10', name: '油条1根', aliases: ['油条'], kcal: 270, category: '主食', source: 'builtin' },
  { id: 'f11', name: '饺子10个', aliases: ['水饺', '蒸饺', '饺子'], kcal: 240, category: '主食', source: 'builtin' },
  { id: 'f12', name: '肉包子1个', aliases: ['肉包', '鲜肉包', '肉包子'], kcal: 220, category: '主食', source: 'builtin' },
  { id: 'f13', name: '玉米1根', aliases: ['甜玉米', '玉米棒', '玉米'], kcal: 224, category: '主食', source: 'builtin' },
  { id: 'f14', name: '红薯1个', aliases: ['地瓜', '番薯', '甘薯', '红薯'], kcal: 170, category: '主食', source: 'builtin' },
  { id: 'f15', name: '土豆1个', aliases: ['马铃薯', '洋芋', '马铃薯', '土豆'], kcal: 160, category: '主食', source: 'builtin' },
  { id: 'f16', name: '燕麦粥一碗', aliases: ['燕麦片', '麦片', '燕麦粥', '燕麦'], kcal: 180, category: '主食', source: 'builtin' },
  { id: 'f17', name: '鸡蛋1个', aliases: ['蛋', '鸡蛋白煮', '鸡蛋'], kcal: 72, category: '肉蛋奶', source: 'builtin' },
  { id: 'f18', name: '鸡胸肉150g', aliases: ['鸡胸', '鸡脯', '鸡胸肉'], kcal: 200, category: '肉蛋奶', source: 'builtin' },
  { id: 'f19', name: '鸡腿1个', aliases: ['鸡腿', '鸡大腿', '鸡腿肉'], kcal: 180, category: '肉蛋奶', source: 'builtin' },
  { id: 'f20', name: '牛肉100g', aliases: ['瘦牛肉', '牛腱子', '牛肉'], kcal: 125, category: '肉蛋奶', source: 'builtin' },
  { id: 'f21', name: '猪瘦肉100g', aliases: ['猪肉', '里脊肉', '猪里脊', '猪瘦肉'], kcal: 143, category: '肉蛋奶', source: 'builtin' },
  { id: 'f22', name: '排骨200g', aliases: ['猪小排', '肋排', '排骨'], kcal: 530, category: '肉蛋奶', source: 'builtin' },
  { id: 'f23', name: '羊肉100g', aliases: ['瘦羊肉', '羊肉'], kcal: 203, category: '肉蛋奶', source: 'builtin' },
  { id: 'f24', name: '虾仁100g', aliases: ['虾', '白虾', '基围虾', '虾仁'], kcal: 93, category: '肉蛋奶', source: 'builtin' },
  { id: 'f25', name: '三文鱼150g', aliases: ['鲑鱼', 'salmon', '三文鱼'], kcal: 210, category: '肉蛋奶', source: 'builtin' },
  { id: 'f26', name: '豆腐半块', aliases: ['白豆腐', '嫩豆腐', '豆腐'], kcal: 120, category: '肉蛋奶', source: 'builtin' },
  { id: 'f27', name: '牛奶1杯', aliases: ['纯牛奶', '鲜牛奶', '全脂牛奶', '牛奶'], kcal: 165, category: '肉蛋奶', source: 'builtin' },
  { id: 'f28', name: '酸奶1杯', aliases: ['原味酸奶', '希腊酸奶', '酸奶'], kcal: 108, category: '肉蛋奶', source: 'builtin' },
  { id: 'f29', name: '豆浆1杯', aliases: ['豆奶', '无糖豆浆', '豆浆'], kcal: 78, category: '饮料', source: 'builtin' },
  { id: 'f30', name: '蛋炒饭一份', aliases: ['蛋炒饭', '炒饭', '鸡蛋炒饭'], kcal: 450, category: '主食', source: 'builtin' },
  // 蔬菜
  { id: 'f31', name: '西兰花150g', aliases: ['花椰菜', '青花菜', 'broccoli', '西兰花'], kcal: 51, category: '蔬菜', source: 'builtin' },
  { id: 'f32', name: '菠菜200g', aliases: ['菠菜'], kcal: 46, category: '蔬菜', source: 'builtin' },
  { id: 'f33', name: '生菜200g', aliases: ['生菜', '莴苣'], kcal: 26, category: '蔬菜', source: 'builtin' },
  { id: 'f34', name: '西红柿1个', aliases: ['番茄', '蕃茄', '西红柿'], kcal: 27, category: '蔬菜', source: 'builtin' },
  { id: 'f35', name: '黄瓜1根', aliases: ['青瓜', '胡瓜', '黄瓜'], kcal: 30, category: '蔬菜', source: 'builtin' },
  { id: 'f36', name: '白菜200g', aliases: ['大白菜', '小白菜', '娃娃菜', '白菜'], kcal: 30, category: '蔬菜', source: 'builtin' },
  { id: 'f37', name: '胡萝卜1根', aliases: ['红萝卜', '胡蘿蔔', '胡萝卜'], kcal: 55, category: '蔬菜', source: 'builtin' },
  { id: 'f38', name: '茄子1根', aliases: ['紫茄', '落苏', '茄子'], kcal: 50, category: '蔬菜', source: 'builtin' },
  { id: 'f39', name: '青椒1个', aliases: ['甜椒', '灯笼椒', '彩椒', '青椒'], kcal: 30, category: '蔬菜', source: 'builtin' },
  { id: 'f40', name: '蘑菇100g', aliases: ['口蘑', '白蘑菇', '鲜菇', '蘑菇'], kcal: 20, category: '蔬菜', source: 'builtin' },
  { id: 'f41', name: '木耳100g', aliases: ['黑木耳', '云耳', '木耳'], kcal: 25, category: '蔬菜', source: 'builtin' },
  // 水果
  { id: 'f42', name: '苹果1个', aliases: ['apple', '蘋果', '苹果'], kcal: 104, category: '水果', source: 'builtin' },
  { id: 'f43', name: '香蕉1根', aliases: ['banana', '香蕉'], kcal: 107, category: '水果', source: 'builtin' },
  { id: 'f44', name: '橙子1个', aliases: ['orange', '甜橙', '脐橙', '橙子'], kcal: 94, category: '水果', source: 'builtin' },
  { id: 'f45', name: '西瓜300g', aliases: ['watermelon', '西瓜'], kcal: 90, category: '水果', source: 'builtin' },
  { id: 'f46', name: '葡萄200g', aliases: ['提子', 'grapes', '葡萄'], kcal: 138, category: '水果', source: 'builtin' },
  { id: 'f47', name: '草莓200g', aliases: ['strawberry', '草莓'], kcal: 64, category: '水果', source: 'builtin' },
  { id: 'f48', name: '蓝莓100g', aliases: ['blueberry', '蓝莓'], kcal: 57, category: '水果', source: 'builtin' },
  { id: 'f49', name: '猕猴桃1个', aliases: ['奇异果', 'kiwi', '猕猴桃'], kcal: 60, category: '水果', source: 'builtin' },
  { id: 'f50', name: '梨1个', aliases: ['雪梨', '鸭梨', 'pear', '梨'], kcal: 100, category: '水果', source: 'builtin' },
  { id: 'f51', name: '芒果1个', aliases: ['mango', '芒果'], kcal: 120, category: '水果', source: 'builtin' },
  { id: 'f52', name: '榴莲100g', aliases: ['durian', '榴莲'], kcal: 147, category: '水果', source: 'builtin' },
  // 饮料
  { id: 'f53', name: '可乐1罐', aliases: ['cola', '可口可乐', '百事可乐', '可乐'], kcal: 142, category: '饮料', source: 'builtin' },
  { id: 'f54', name: '美式咖啡1杯', aliases: ['美式', '黑咖啡', 'Americano', '美式咖啡'], kcal: 5, category: '饮料', source: 'builtin' },
  { id: 'f55', name: '拿铁咖啡1杯', aliases: ['拿铁', 'latte', 'caffè latte', '拿铁咖啡'], kcal: 110, category: '饮料', source: 'builtin' },
  { id: 'f56', name: '绿茶1杯', aliases: ['茶', '清茶', '绿茶'], kcal: 2, category: '饮料', source: 'builtin' },
  { id: 'f57', name: '奶茶1杯', aliases: ['珍珠奶茶', '波霸奶茶', '奶绿', '奶茶'], kcal: 320, category: '饮料', source: 'builtin' },
  { id: 'f58', name: '啤酒1瓶', aliases: ['beer', '啤酒'], kcal: 142, category: '饮料', source: 'builtin' },
  // 零食
  { id: 'f59', name: '薯片50g', aliases: ['薯片', '乐事', 'potato chips'], kcal: 268, category: '零食', source: 'builtin' },
  { id: 'f60', name: '巧克力50g', aliases: ['chocolate', '朱古力', '巧克力'], kcal: 273, category: '零食', source: 'builtin' },
  { id: 'f61', name: '饼干50g', aliases: ['曲奇', 'cookie', 'cookies', '饼干'], kcal: 216, category: '零食', source: 'builtin' },
  { id: 'f62', name: '蛋糕100g', aliases: ['奶油蛋糕', '蛋糕卷', '蛋糕'], kcal: 347, category: '零食', source: 'builtin' },
  { id: 'f63', name: '冰淇淋1球', aliases: ['冰激凌', 'ice cream', '雪糕', '冰淇淋'], kcal: 150, category: '零食', source: 'builtin' },
  { id: 'f64', name: '坚果30g', aliases: ['混合坚果', '每日坚果', '坚果'], kcal: 168, category: '零食', source: 'builtin' },
  { id: 'f65', name: '辣条50g', aliases: ['辣片', '麻辣条', '辣条'], kcal: 210, category: '零食', source: 'builtin' },
  // 外卖
  { id: 'f66', name: '方便面1包', aliases: ['泡面', '方便麵', '速食面', '方便面'], kcal: 462, category: '外卖', source: 'builtin' },
  { id: 'f67', name: '麻辣烫1份', aliases: ['冒菜', '麻辣烫'], kcal: 400, category: '外卖', source: 'builtin' },
  { id: 'f68', name: '汉堡1个', aliases: ['hamburger', 'burger', '牛肉堡', '汉堡'], kcal: 540, category: '外卖', source: 'builtin' },
  { id: 'f69', name: '披萨2片', aliases: ['pizza', 'pizza', '披萨'], kcal: 500, category: '外卖', source: 'builtin' },
  { id: 'f70', name: '寿司6个', aliases: ['sushi', '握寿司', '寿司'], kcal: 300, category: '外卖', source: 'builtin' },
  { id: 'f71', name: '沙拉1份', aliases: ['色拉', '蔬菜沙拉', '凯撒沙拉', '沙拉'], kcal: 180, category: '外卖', source: 'builtin' },
  { id: 'f72', name: '麻辣香锅1份', aliases: ['香锅', '麻辣香锅'], kcal: 600, category: '外卖', source: 'builtin' },
  { id: 'f73', name: '炸鸡200g', aliases: ['炸鸡腿', '炸鸡翅', 'KFC', '炸鸡'], kcal: 560, category: '外卖', source: 'builtin' },
  { id: 'f74', name: '薯条1份', aliases: ['fries', 'French fries', '薯条'], kcal: 312, category: '零食', source: 'builtin' },
];

export default foods;

export function searchFoodTemplates(query: string, maxResults = 10): FoodTemplate[] {
  if (!query.trim()) return [];
  const q = query.trim().toLowerCase();
  const results: FoodTemplate[] = [];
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
