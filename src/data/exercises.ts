import { ExerciseTemplate } from '../types';

// MET-based kcal values for 70kg person
// kcal = MET × 70kg × hours
// MET sources: Compendium of Physical Activities, 2011

const exercises: ExerciseTemplate[] = [
  { id: 'e1', name: '跑步30分钟', aliases: ['跑步', '慢跑', 'jogging', 'running'], kcal: 210, category: '有氧', source: 'builtin' },
  { id: 'e2', name: '跑步10分钟', aliases: ['跑步', '慢跑', 'jogging'], kcal: 70, category: '有氧', source: 'builtin' },
  { id: 'e3', name: '快走30分钟', aliases: ['快走', '健走', 'brisk walk'], kcal: 120, category: '有氧', source: 'builtin' },
  { id: 'e4', name: '快走1小时', aliases: ['快走', '健走', '步行'], kcal: 240, category: '有氧', source: 'builtin' },
  { id: 'e5', name: '散步30分钟', aliases: ['散步', '慢走', 'walk'], kcal: 70, category: '有氧', source: 'builtin' },
  { id: 'e6', name: '骑行30分钟', aliases: ['骑车', '自行车', 'cycling', '骑行'], kcal: 190, category: '有氧', source: 'builtin' },
  { id: 'e7', name: '骑行1小时', aliases: ['骑车', '自行车', '骑行'], kcal: 380, category: '有氧', source: 'builtin' },
  { id: 'e8', name: '游泳30分钟', aliases: ['游泳', 'swimming'], kcal: 210, category: '有氧', source: 'builtin' },
  { id: 'e9', name: '跳绳15分钟', aliases: ['跳绳', 'jump rope', 'skipping'], kcal: 175, category: '有氧', source: 'builtin' },
  { id: 'e10', name: '跳绳30分钟', aliases: ['跳绳', 'jump rope'], kcal: 350, category: '有氧', source: 'builtin' },
  { id: 'e11', name: 'HIIT20分钟', aliases: ['HIIT', '高强度间歇', 'hiit'], kcal: 230, category: '有氧', source: 'builtin' },
  { id: 'e12', name: '瑜伽1小时', aliases: ['瑜伽', 'yoga'], kcal: 175, category: '柔韧', source: 'builtin' },
  { id: 'e13', name: '力量训练30分钟', aliases: ['力量', '举铁', 'weight training', '器械'], kcal: 175, category: '力量', source: 'builtin' },
  { id: 'e14', name: '力量训练1小时', aliases: ['力量', '举铁', '力量训练'], kcal: 350, category: '力量', source: 'builtin' },
  { id: 'e15', name: '普拉提1小时', aliases: ['普拉提', 'pilates'], kcal: 245, category: '柔韧', source: 'builtin' },
  { id: 'e16', name: '篮球30分钟', aliases: ['篮球', 'basketball', '打球'], kcal: 225, category: '球类', source: 'builtin' },
  { id: 'e17', name: '足球30分钟', aliases: ['足球', 'football', 'soccer'], kcal: 245, category: '球类', source: 'builtin' },
  { id: 'e18', name: '羽毛球30分钟', aliases: ['羽毛球', 'badminton'], kcal: 155, category: '球类', source: 'builtin' },
  { id: 'e19', name: '乒乓球30分钟', aliases: ['乒乓球', 'table tennis'], kcal: 140, category: '球类', source: 'builtin' },
  { id: 'e20', name: '网球30分钟', aliases: ['网球', 'tennis'], kcal: 210, category: '球类', source: 'builtin' },
  { id: 'e21', name: '爬山1小时', aliases: ['爬山', '登山', 'hiking', '攀山'], kcal: 315, category: '有氧', source: 'builtin' },
  { id: 'e22', name: '跳舞30分钟', aliases: ['跳舞', '舞蹈', 'dance'], kcal: 155, category: '有氧', source: 'builtin' },
  { id: 'e23', name: '划船机30分钟', aliases: ['划船', 'rowing', '划船机'], kcal: 175, category: '有氧', source: 'builtin' },
  { id: 'e24', name: '爬楼梯15分钟', aliases: ['爬楼梯', '楼梯', 'stairs'], kcal: 105, category: '有氧', source: 'builtin' },
  { id: 'e25', name: '椭圆机30分钟', aliases: ['椭圆机', 'elliptical'], kcal: 175, category: '有氧', source: 'builtin' },
  { id: 'e26', name: '动感单车30分钟', aliases: ['动感单车', 'spinning', '单车课'], kcal: 245, category: '有氧', source: 'builtin' },
  { id: 'e27', name: '拉伸15分钟', aliases: ['拉伸', '伸展', 'stretching'], kcal: 35, category: '柔韧', source: 'builtin' },
  { id: 'e28', name: '太极30分钟', aliases: ['太极', '太极拳', 'taichi'], kcal: 105, category: '柔韧', source: 'builtin' },
  { id: 'e29', name: '拳击30分钟', aliases: ['拳击', 'boxing'], kcal: 245, category: '有氧', source: 'builtin' },
  { id: 'e30', name: '滑冰30分钟', aliases: ['滑冰', '溜冰', 'skating'], kcal: 175, category: '有氧', source: 'builtin' },
  { id: 'e31', name: '滑雪1小时', aliases: ['滑雪', 'skiing'], kcal: 350, category: '有氧', source: 'builtin' },
  { id: 'e32', name: '游泳1小时', aliases: ['游泳', 'swimming'], kcal: 420, category: '有氧', source: 'builtin' },
  { id: 'e33', name: '跑步1小时', aliases: ['跑步', '慢跑', 'running'], kcal: 420, category: '有氧', source: 'builtin' },
];

export default exercises;

export function searchExerciseTemplates(query: string, maxResults = 10): ExerciseTemplate[] {
  if (!query.trim()) return [];
  const q = query.trim().toLowerCase();
  const results: ExerciseTemplate[] = [];
  for (const e of exercises) {
    if (
      e.name.toLowerCase().includes(q) ||
      e.aliases.some(a => a.toLowerCase().includes(q))
    ) {
      results.push(e);
      if (results.length >= maxResults) break;
    }
  }
  return results;
}
