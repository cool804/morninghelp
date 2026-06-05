/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OutfitItem, BreakfastOption, ClothingCombo, ClothingStyle } from '../types';

// Let's create realistic items that can show stylized icons or text categories
export const CLOTHING_ITEMS: OutfitItem[] = [
  // --- SIMPLE 早八簡約風 (Chic college basics) ---
  { id: 't_simple_1', name: '落肩寬鬆針織衫', category: 'top', image: '🧶' },
  { id: 't_simple_2', name: '法式輕奢條紋襯衫', category: 'top', image: '👔' },
  { id: 't_simple_3', name: '質感素雅短版純白T', category: 'top', image: '👚' },
  
  { id: 'p_simple_1', name: '高腰遮肉寬腿西裝褲', category: 'pants', image: '👖' },
  { id: 'p_simple_2', name: '莫代爾極簡傘擺長裙', category: 'pants', image: '👗' },
  { id: 'p_simple_3', name: '直筒微高腰水洗牛仔褲', category: 'pants', image: '👖' },

  { id: 's_simple_1', name: '極簡軟皮小白鞋', category: 'shoes', image: '👟' },
  { id: 's_simple_2', name: '復古漆皮瑪莉珍鞋', category: 'shoes', image: '🥿' },
  { id: 's_simple_3', name: '英倫焦糖經典樂福鞋', category: 'shoes', image: '👞' },

  { id: 'a_simple_1', name: '純棉文青帆布腋下包', category: 'accessory', image: '👜' },
  { id: 'a_simple_2', name: '珍珠抓夾蓬鬆馬尾夾', category: 'accessory', image: '🎀' },
  { id: 'a_simple_3', name: '休閒防曬百搭遮陽帽', category: 'accessory', image: '👒' },

  // --- VINTAGE 日系森系風 (Vintage Mori/Academia) ---
  { id: 't_vintage_1', name: '純白蕾絲蕾邊雕花襯衫', category: 'top', image: '👚' },
  { id: 't_vintage_2', name: '麻花編織文青針織馬甲', category: 'top', image: '🧶' },
  { id: 't_vintage_3', name: '大地橘落肩長版衛衣', category: 'top', image: '🍁' },

  { id: 'p_vintage_1', name: '英倫紅蘇格蘭格子裙', category: 'pants', image: '👗' },
  { id: 'p_vintage_2', name: '深褐燈芯絨微寬A字裙', category: 'pants', image: '👗' },
  { id: 'p_vintage_3', name: '原色丹寧復古直筒牛仔裙', category: 'pants', image: '👗' },

  { id: 's_vintage_1', name: '復古焦糖綁帶短靴', category: 'shoes', image: '👢' },
  { id: 's_vintage_2', name: '森系手工真皮平底圓頭鞋', category: 'shoes', image: '🥿' },
  { id: 's_vintage_3', name: '深灰厚底日系學生皮鞋', category: 'shoes', image: '👞' },

  { id: 'a_vintage_1', name: '英倫赫本風羊毛貝雷帽', category: 'accessory', image: '👒' },
  { id: 'a_vintage_2', name: '琥珀質感細框裝飾眼鏡', category: 'accessory', image: '👓' },
  { id: 'a_vintage_3', name: '經典復古牛皮劍橋斜背包', category: 'accessory', image: '💼' },

  // --- STREET 個性街頭風 (Cool Street/Techwear girl) ---
  { id: 't_street_1', name: '美式做舊短版合身印花T', category: 'top', image: '👚' },
  { id: 't_street_2', name: '歐美辣妹拉鍊高領短版衣', category: 'top', image: '👕' },
  { id: 't_street_3', name: 'Oversized原宿塗鴉連帽衫', category: 'top', image: '🧥' },

  { id: 'p_street_1', name: '美式復古微喇牛仔長褲', category: 'pants', image: '👖' },
  { id: 'p_street_2', name: '機能口袋尼龍工裝半身裙', category: 'pants', image: '👗' },
  { id: 'p_street_3', name: '不對稱酷妹抽繩降落傘褲', category: 'pants', image: '👖' },

  { id: 's_street_1', name: '厚底漆皮黑切爾西中筒靴', category: 'shoes', image: '👢' },
  { id: 's_street_2', name: '撞色解構老爹潮流運動鞋', category: 'shoes', image: '👟' },
  { id: 's_street_3', name: '經典街頭黑白滑板帆布鞋', category: 'shoes', image: '👟' },

  { id: 'a_street_1', name: '前衛暗黑系工裝尼龍斜背包', category: 'accessory', image: '🎒' },
  { id: 'a_street_2', name: '工業重金屬風銀色耳骨夾', category: 'accessory', image: '⛓️' },
  { id: 'a_street_3', name: '高街刺繡水洗遮陽鴨舌帽', category: 'accessory', image: '🧢' },

  // --- SPORTY 活力運動風 (Athleisure/Tennis) ---
  { id: 't_sporty_1', name: '專業高彈拼色防震運動Bra', category: 'top', image: '🎽' },
  { id: 't_sporty_2', name: '透氣拉鍊馬卡龍色防風外套', category: 'top', image: '🧥' },
  { id: 't_sporty_3', name: '藍白極簡美式網球POLO衫', category: 'top', image: '👕' },

  { id: 'p_sporty_1', name: '裸感塑形提臀高腰瑜珈褲', category: 'pants', image: '👖' },
  { id: 'p_sporty_2', name: '美式復古百褶運動短防走光裙', category: 'pants', image: '👗' },
  { id: 'p_sporty_3', name: '輕盈速乾機能抽繩束口慢跑褲', category: 'pants', image: '👖' },

  { id: 's_sporty_1', name: '減震全掌氣墊透氣慢跑鞋', category: 'shoes', image: '👟' },
  { id: 's_sporty_2', name: '超軟極簡避震休閒老爹鞋', category: 'shoes', image: '👟' },
  { id: 's_sporty_3', name: '厚底雙帶潮流運動防滑涼鞋', category: 'shoes', image: '👡' },

  { id: 'a_sporty_1', name: '櫻花粉防汗矽膠智能手圈', category: 'accessory', image: '⌚' },
  { id: 'a_sporty_2', name: '馬卡龍大容量雙層保溫吸管杯', category: 'accessory', image: '🥤' },
  { id: 'a_sporty_3', name: '速乾導汗高彈針織戶外髮帶', category: 'accessory', image: '🎗️' }
];

export const STYLE_LITERALS: Record<ClothingStyle, { title: string; desc: string }> = {
  SIMPLE: { title: '早八簡約風', desc: '極簡百搭，清新純淨的秒出門感' },
  VINTAGE: { title: '日系森系風', desc: '知性文青，溫柔典雅的純淨質感' },
  STREET: { title: '個性街頭風', desc: '辣妹酷女孩，展現街頭高調態度' },
  SPORTY: { title: '活力運動風', desc: '元氣健康，朝氣動感的美式休閒' }
};

export const getComboByStyle = (style: ClothingStyle): ClothingCombo => {
  const prefix = style.toLowerCase();
  
  const tops = CLOTHING_ITEMS.filter(i => i.category === 'top' && i.id.includes(prefix));
  const pants = CLOTHING_ITEMS.filter(i => i.category === 'pants' && i.id.includes(prefix));
  const shoes = CLOTHING_ITEMS.filter(i => i.category === 'shoes' && i.id.includes(prefix));
  const accessories = CLOTHING_ITEMS.filter(i => i.category === 'accessory' && i.id.includes(prefix));

  return {
    top: tops[0] || CLOTHING_ITEMS[0],
    pants: pants[0] || CLOTHING_ITEMS[3],
    shoes: shoes[0] || CLOTHING_ITEMS[6],
    accessory: accessories[0] || CLOTHING_ITEMS[9]
  };
};

export const getRandomComboByStyle = (style: ClothingStyle): ClothingCombo => {
  const prefix = style.toLowerCase();
  
  const tops = CLOTHING_ITEMS.filter(i => i.category === 'top' && i.id.includes(prefix));
  const pants = CLOTHING_ITEMS.filter(i => i.category === 'pants' && i.id.includes(prefix));
  const shoes = CLOTHING_ITEMS.filter(i => i.category === 'shoes' && i.id.includes(prefix));
  const accessories = CLOTHING_ITEMS.filter(i => i.category === 'accessory' && i.id.includes(prefix));

  const randomT = tops[Math.floor(Math.random() * tops.length)];
  const randomP = pants[Math.floor(Math.random() * pants.length)];
  const randomS = shoes[Math.floor(Math.random() * shoes.length)];
  const randomA = accessories[Math.floor(Math.random() * accessories.length)];

  return {
    top: randomT || tops[0],
    pants: randomP || pants[0],
    shoes: randomS || shoes[0],
    accessory: randomA || accessories[0]
  };
};

export const BREAKFAST_DEFAULTS: BreakfastOption[] = [
  {
    food: '法式爆漿起司牛肉丹麥堡',
    drink: '皇家絲襪特調奶茶',
    storeName: '萊姆斯早午餐',
    distance: '150m',
    walkTime: 3,
    coupon: '萊姆斯早午餐 點套餐免費升級中杯鮮奶茶',
    isCouponClaimed: false
  },
  {
    food: '黑胡椒鐵板麵加嫩煎豬排與荷包蛋',
    drink: '溫潤大杯溫心冰奶茶',
    storeName: '惟客美而美',
    distance: '80m',
    walkTime: 2,
    coupon: '惟客美而美 滿 $70 送香脆薯餅乙塊',
    isCouponClaimed: false
  },
  {
    food: '大口法式蕈菇牛肉堡飯糰',
    drink: "Let's Café 大杯經典美式",
    storeName: '全家便利商店',
    distance: '120m',
    walkTime: 3,
    coupon: '全家 購買指定餐點搭指定飲料省 $10',
    isCouponClaimed: false
  },
  {
    food: '紐奧良風味烤雞夾心土司',
    drink: 'CITY CAFE 大杯拿鐵咖啡',
    storeName: '7-11 統一超商',
    distance: '100m',
    walkTime: 2,
    coupon: '7-11 指定三明治搭飲料享現折優惠',
    isCouponClaimed: false
  },
  {
    food: '經典現煎厚牛肉美式起司堡',
    drink: '無糖焙茶歐蕾',
    storeName: '喜樂廚房',
    distance: '180m',
    walkTime: 4,
    coupon: '喜樂廚房 憑學生證內用享九折優惠',
    isCouponClaimed: false
  },
  {
    food: '招牌爆汁手工打牛肉蛋吐司',
    drink: '現磨特濃美式咖啡',
    storeName: '吃找餐',
    distance: '130m',
    walkTime: 3,
    coupon: '吃找餐 消費滿百贈黄金金脆薯一份',
    isCouponClaimed: false
  },
  {
    food: '超人氣薯餅蛋塔與黃金脆薯',
    drink: '招牌錫蘭鮮奶茶',
    storeName: '麥味登',
    distance: '210m',
    walkTime: 4,
    coupon: '麥味登 點精選特餐即贈中杯冰紅茶',
    isCouponClaimed: false
  },
  {
    food: '手作厚切豬排嫩蛋丹麥土司',
    drink: '榛果黑糖熱拿鐵',
    storeName: '哈堡堡輕食早午餐',
    distance: '160m',
    walkTime: 3,
    coupon: '哈堡堡 滿 $150 贈檸檬紅茶一杯',
    isCouponClaimed: false
  }
];

export const STORE_LOCATIONS = [
  { name: '萊姆斯早午餐', shortName: '萊姆斯', dist: '150m', status: '營業中', active: true, x: 25, y: 35 },
  { name: '惟客美而美', shortName: '惟客美美', dist: '80m', status: '營業中', active: true, x: 45, y: 25 },
  { name: '全家便利商店', shortName: '全家', dist: '120m', status: '營業中', active: true, x: 65, y: 15 },
  { name: '7-11 統一超商', shortName: '7-11', dist: '100m', status: '營業中', active: true, x: 35, y: 65 },
  { name: '喜樂廚房', shortName: '喜樂廚房', dist: '180m', status: '營業中', active: true, x: 55, y: 75 },
  { name: '吃找餐', shortName: '吃找餐', dist: '130m', status: '營業中', active: true, x: 75, y: 55 },
  { name: '麥味登', shortName: '麥味登', dist: '210m', status: '營業中', active: true, x: 15, y: 45 },
  { name: '哈堡堡輕食早午餐', shortName: '哈堡堡', dist: '160m', status: '營業中', active: true, x: 85, y: 35 }
];
