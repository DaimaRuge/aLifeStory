/**
 * 浮光掠影 — Demo Character Data
 * Complete profile of 林远山 (1948–2024)
 * Used by the Epitaph view and other views that need full character metadata
 */

export const demoCharacter = {
  // --- Identity ---
  family_name: '林',
  given_name: '远山',
  courtesy_name: '望岳',
  posthumous_title: '文毅',

  // --- Dates ---
  birth_year: 1948,
  birth_date: '戊子年三月十五',
  death_year: 2024,
  death_date: '甲辰年九月初七',
  lifespan: '1948–2024',
  age_at_death: 76,

  // --- Places ---
  ancestral_home: '安徽桐城',
  birth_place: '安徽桐城孔城镇',
  death_place: '安徽桐城故宅',

  // --- Family ---
  spouse: '赵淑兰',
  spouse_dates: '1950–',
  marriage_year: 1980,
  children: [
    { name: '林嘉文', relation: '子', note: '留学海外，从事科研' },
    { name: '林雅芝', relation: '女', note: '承父志，执教乡里' },
  ],
  grandchildren: [
    { name: '林思远', relation: '孙', parent: '林嘉文' },
    { name: '林诗涵', relation: '孙女', parent: '林嘉文' },
    { name: '周以宁', relation: '外孙女', parent: '林雅芝' },
  ],

  // --- Ancestors ---
  paternal_grandfather: { name: '林鹤亭', note: '前清秀才，桐城文派传人' },
  paternal_grandmother: { name: '王氏', note: '桐城望族之女' },
  maternal_grandfather: { name: '张伯年', note: '乡中私塾先生' },
  maternal_grandmother: { name: '陈氏', note: '知书达理' },
  father: { name: '林守诚', note: '乡村教师，博览群书' },
  mother: { name: '张淑贞', note: '勤俭持家，纺织养蚕' },

  // --- Career ---
  occupation: '中学语文教师',
  institution: '安徽桐城中学',
  education: '安徽师范大学古典文学',
  notable_works: ['《桐城方言辞典》', '桐城文脉口述史项目'],

  // --- Epitaph: 志 (Record) ---
  epitaph_zhi: `公讳远山，字望岳，安徽桐城人也。世居龙眠山下，家学渊源。祖鹤亭公，前清秀才，通经史百家之学。父守诚公，执教乡里三十载，以清白传家。

公生于戊子年三月，幼而聪颖，过目成诵。六岁入私塾，从祖父习古文辞章。及长，文思敏捷，下笔千言，有桐城前辈之风。

丙午之变，公方弱冠，学业中断，下放皖南山区。十年间，劳作于田畴，而读书之志不废。暗藏典籍于土墙，借灯抄录残本，不令斯文坠地。有欲陷害师友者，公力为周旋保全，不著一字检举，其正直如此。

丁巳年，国家恢复高考，公以十年积学，入安徽师范大学。卒业后归桐城执教，教授国文。其课堂旁征博引，不拘一格，学生如坐春风。三十年间，门墙桃李遍天下，其中不乏通儒硕学。然公从不自矜，常言："师者，不过点灯人耳。"

庚申年，与赵氏淑兰结缡，伉俪情深，相敬如宾。育子嘉文、女雅芝，皆有成就。

公退休后，以余年投身桐城文化保护。编纂《桐城方言辞典》，历时八载，收方言三千余条。又创"桐城文脉"口述史项目，访耄耋百余位，抢救民间记忆。晚年虽患沉疴，手不能执笔，仍以口述继续，令女雅芝代录，其志不衰如此。

甲辰年秋，公于桐城故宅安然辞世，享年七十有六。临终执女之手曰："文章千古事，莫让它断了。"闻者无不泫然。`,

  // --- Epitaph: 铭 (Verse) ---
  epitaph_ming: `龙眠苍苍，菜子湖长。
钟灵毓秀，是生远山。

幼承庭训，诵读经章。
及遭世变，沉默如钢。

十年磨砺，不改其芳。
春风化雨，桃李成行。

编纂方言，传承文章。
一生正直，百世流芳。

桐城松柏，风雨不伤。
斯人已逝，文脉悠长。`,
};
