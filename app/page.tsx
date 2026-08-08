"use client";

import { useMemo, useState } from "react";

type District = {
  name: string;
  en: string;
  type: "中心城区" | "西部新城" | "东部滨江" | "北部水岸";
  number: string;
  tagline: string;
  description: string;
  highlights: string[];
  dishes: { name: string; note: string }[];
  mood: string;
  color: string;
  dark: boolean;
};

const districts: District[] = [
  { name: "黄浦", en: "HUANGPU", type: "中心城区", number: "01", tagline: "上海的第一眼", description: "外滩的万国建筑、豫园的江南烟火与新天地的里弄更新，在这里浓缩成一部可步行阅读的城市史。", highlights: ["外滩", "豫园", "新天地"], dishes: [{ name: "南翔小笼馒头", note: "皮薄汁丰，趁热提起一口吃" }, { name: "排骨年糕", note: "酥香排骨配软糯年糕，甜咸浓郁" }], mood: "初访必到", color: "#d94b32", dark: true },
  { name: "静安", en: "JING'AN", type: "中心城区", number: "02", tagline: "繁华，也可以很从容", description: "百年张园、苏河湾与南京西路并置。梧桐树影下，老上海的精致和当代商业自然衔接。", highlights: ["张园", "苏河湾", "静安寺"], dishes: [{ name: "鲜肉月饼", note: "酥皮层层，肉馅滚烫鲜甜" }, { name: "海派蝴蝶酥", note: "焦糖香脆，适合配一杯咖啡" }], mood: "都市漫步", color: "#b78c49", dark: true },
  { name: "徐汇", en: "XUHUI", type: "中心城区", number: "03", tagline: "梧桐深处有艺术", description: "从衡复风貌区到西岸美术馆群，徐汇既保留洋房街区的尺度，也打开面向黄浦江的艺术岸线。", highlights: ["武康路", "西岸", "徐家汇"], dishes: [{ name: "本帮红烧肉", note: "浓油赤酱，肥而不腻的经典本帮味" }, { name: "葱油拌面", note: "葱香与酱油交叠，简单却耐吃" }], mood: "文艺生活", color: "#405f51", dark: true },
  { name: "长宁", en: "CHANGNING", type: "中心城区", number: "04", tagline: "国际感藏在日常里", description: "虹桥门户连接世界，新华路和愚园路保留安静生活感。不同语言、风味与社区在这里轻松相遇。", highlights: ["愚园路", "新华路", "虹桥"], dishes: [{ name: "白斩鸡", note: "皮爽肉嫩，蘸上葱姜酱油更鲜" }, { name: "油爆虾", note: "壳脆肉嫩，甜咸酱汁十分下饭" }], mood: "国际社区", color: "#7c7bb0", dark: true },
  { name: "普陀", en: "PUTUO", type: "中心城区", number: "05", tagline: "沿着苏州河读工业往事", description: "半马苏河串联纺织工业遗存、创意园区和亲水步道，城市更新保留了这里真实又粗粝的底色。", highlights: ["半马苏河", "M50", "真如"], dishes: [{ name: "真如羊肉", note: "酥烂不膻，是古镇传下来的时令味" }, { name: "草头圈子", note: "酒香草头衬肥糯大肠，浓淡相宜" }], mood: "河畔新生", color: "#7491a8", dark: true },
  { name: "虹口", en: "HONGKOU", type: "中心城区", number: "06", tagline: "海派文学的发生地", description: "山阴路的砖墙、四川北路的往事与北外滩的新天际线，让文学记忆和航运未来隔街相望。", highlights: ["北外滩", "山阴路", "多伦路"], dishes: [{ name: "粢饭糕", note: "外脆内糯，是老上海早餐的满足感" }, { name: "本帮熏鱼", note: "鱼块酥香，甜咸卤汁充分入味" }], mood: "人文寻踪", color: "#386d80", dark: true },
  { name: "杨浦", en: "YANGPU", type: "中心城区", number: "07", tagline: "知识与工业共同生长", description: "百年大学、百年工业与滨江公共空间构成独特气质。老厂房不只被保存，也被重新投入城市生活。", highlights: ["杨浦滨江", "复旦大学", "大学路"], dishes: [{ name: "锅贴", note: "底壳焦脆、肉汁饱满，学生街人气之选" }, { name: "辣肉面", note: "大块辣肉浇头，咸鲜微辣又扎实" }], mood: "青年活力", color: "#2f6470", dark: true },
  { name: "浦东", en: "PUDONG", type: "东部滨江", number: "08", tagline: "向未来生长的天际线", description: "陆家嘴、张江与临港勾勒出上海面向世界的一面；摩天楼、科技园与辽阔海岸都有自己的节奏。", highlights: ["陆家嘴", "张江", "临港"], dishes: [{ name: "三林塘肉皮", note: "泡发肉皮吸足汤汁，是浦东老味道" }, { name: "浦东老八样", note: "扣三丝、走油肉等组成乡宴记忆" }], mood: "未来之城", color: "#135d72", dark: true },
  { name: "闵行", en: "MINHANG", type: "西部新城", number: "09", tagline: "多中心的丰盛生活", description: "七宝古镇、虹桥前湾与紫竹科创区分布在广阔版图上，传统水乡和现代产业在这里并行。", highlights: ["七宝", "前湾", "浦江郊野"], dishes: [{ name: "七宝羊肉", note: "酥嫩鲜香，热切冷切各有风味" }, { name: "七宝方糕", note: "米香软糯，内馅甜而不腻" }], mood: "宜居多元", color: "#6d8050", dark: true },
  { name: "宝山", en: "BAOSHAN", type: "北部水岸", number: "10", tagline: "从钢铁港口到艺术现场", description: "吴淞口见证江海交汇，工业遗存化作艺术空间，邮轮港与滨江岸线展现上海北门户的新面貌。", highlights: ["吴淞口", "美兰湖", "上海玻璃博物馆"], dishes: [{ name: "罗店鱼圆", note: "口感细嫩弹滑，汤清味鲜" }, { name: "吴淞江鲜", note: "因时取材，突出江海交汇的鲜味" }], mood: "硬核浪漫", color: "#5d6670", dark: true },
  { name: "嘉定", en: "JIADING", type: "西部新城", number: "11", tagline: "古城文脉遇见速度", description: "孔庙、古猗园延续江南文脉，安亭汽车城则代表现代工业的速度。古今反差形成鲜明辨识度。", highlights: ["州桥老街", "古猗园", "汽车城"], dishes: [{ name: "南翔小笼", note: "十八道褶的薄皮包住鲜甜汤汁" }, { name: "嘉定白切羊肉", note: "肉质紧实鲜嫩，蘸酱后香气更足" }], mood: "古今交响", color: "#8b5147", dark: true },
  { name: "金山", en: "JINSHAN", type: "西部新城", number: "12", tagline: "海风吹过田园与古镇", description: "城市沙滩、枫泾古镇和农民画共同组成轻松明亮的近郊图景，适合放慢脚步过一个周末。", highlights: ["城市沙滩", "枫泾古镇", "农民画村"], dishes: [{ name: "枫泾丁蹄", note: "色泽红亮，酥而不烂、咸甜入味" }, { name: "金山海鲜", note: "清蒸或白灼，吃的是近海本味" }], mood: "滨海度假", color: "#d6a74a", dark: false },
  { name: "松江", en: "SONGJIANG", type: "西部新城", number: "13", tagline: "上海之根，山水之间", description: "广富林遗址讲述上海文明源流，佘山和辰山打开久违的山林尺度，大学城则带来年轻气息。", highlights: ["广富林", "佘山", "辰山植物园"], dishes: [{ name: "松江鲈鱼", note: "肉质细嫩鲜美，承载千年莼鲈之思" }, { name: "叶榭软糕", note: "松软细腻，米香里带着淡淡甜味" }], mood: "寻根山水", color: "#58754c", dark: true },
  { name: "青浦", en: "QINGPU", type: "西部新城", number: "14", tagline: "水乡的另一种现代性", description: "朱家角、淀山湖与西岑科创中心相邻。桥港水巷的慢生活，也能和开放创新的节奏共存。", highlights: ["朱家角", "淀山湖", "蟠龙天地"], dishes: [{ name: "朱家角扎肉", note: "稻草扎起五花肉，酥香软糯" }, { name: "练塘茭白", note: "清炒爽嫩，最能尝到水乡时鲜" }], mood: "水乡慢游", color: "#51908a", dark: true },
  { name: "奉贤", en: "FENGXIAN", type: "东部滨江", number: "15", tagline: "海湾、森林与新城", description: "奉贤新城以开阔生态空间见长，海湾国家森林公园、碧海金沙让南上海拥有鲜明的自然度假感。", highlights: ["海湾森林", "碧海金沙", "上海之鱼"], dishes: [{ name: "庄行羊肉", note: "白切鲜嫩、红烧醇厚，各有拥趸" }, { name: "奉贤黄桃", note: "盛夏果香浓郁，甜中带一点清爽" }], mood: "自然呼吸", color: "#68aeb1", dark: false },
  { name: "崇明", en: "CHONGMING", type: "北部水岸", number: "16", tagline: "长江口的生态岛屿", description: "湿地、森林与乡野构成上海最辽阔的留白。候鸟迁徙、骑行绿道和本地农味，让时间真正慢下来。", highlights: ["东滩湿地", "东平森林", "长兴岛"], dishes: [{ name: "崇明糕", note: "糯米与果仁蒸出节庆里的香甜" }, { name: "崇明白山羊", note: "肉质鲜嫩少膻，红烧最显醇香" }], mood: "生态远行", color: "#8aaa62", dark: false },
];

const filters = ["全部", "中心城区", "西部新城", "东部滨江", "北部水岸"] as const;

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("全部");
  const [selected, setSelected] = useState<District | null>(null);

  const visible = useMemo(
    () => districts.filter((district) => filter === "全部" || district.type === filter),
    [filter]
  );

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="申城十六面，返回顶部">
          <span className="brand-mark">沪</span>
          <span>申城十六面</span>
        </a>
        <nav aria-label="主导航">
          <a href="#districts">十六区</a>
          <a href="#guide">怎么逛</a>
          <a href="#about">关于上海</a>
        </nav>
        <a className="header-cta" href="#districts">开始探索 <span>↘</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>31°14′N · 121°29′E</span><span>SHANGHAI, CHINA</span></p>
          <h1>一座上海，<br /><em>十六种脾气。</em></h1>
          <p className="hero-lead">从梧桐掩映的老街，到海风吹拂的湿地。<br />越过熟悉的天际线，认识上海真正丰富的每一面。</p>
          <a href="#districts" className="explore-link"><span>探索十六区</span><b>↓</b></a>
        </div>
        <div className="hero-poster" aria-label="上海城市气质海报">
          <div className="poster-grid" aria-hidden="true">
            {districts.map((district) => <i key={district.name} style={{ background: district.color }} />)}
          </div>
          <div className="poster-type"><span>海上</span><strong>SH</strong><span>之城</span></div>
          <div className="poster-caption"><span>江 / 海 / 城 / 人</span><span>16 DISTRICTS</span></div>
        </div>
        <p className="hero-index">VOL. 01&nbsp;&nbsp; 城市漫游指南</p>
      </section>

      <section className="ticker" aria-label="上海印象关键词">
        <div>江海交汇 <span>✦</span> 海派文化 <span>✦</span> 梧桐街区 <span>✦</span> 水乡古镇 <span>✦</span> 未来新城 <span>✦</span> 江海交汇</div>
      </section>

      <section className="district-section" id="districts">
        <div className="section-heading">
          <div><p className="kicker">THE 16 DISTRICTS</p><h2>上海的十六种打开方式</h2></div>
          <p>每个区，都是一座城中之城。<br />选择一种气质，找到今天想去的上海。</p>
        </div>

        <div className="filters" role="group" aria-label="按区域筛选">
          {filters.map((item) => (
            <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>

        <div className="district-grid">
          {visible.map((district) => (
            <article className="district-card" key={district.name} style={{ "--district": district.color } as React.CSSProperties}>
              <button onClick={() => setSelected(district)} aria-label={`查看${district.name}区详情`}>
                <div className={`card-poster ${district.dark ? "is-dark" : ""}`}>
                  <span className="card-number">{district.number}</span>
                  <span className="card-en">{district.en}</span>
                  <strong>{district.name}</strong>
                  <span className="card-mood">{district.mood}</span>
                  <div className="card-orbit" aria-hidden="true" />
                </div>
                <div className="card-copy">
                  <p>{district.tagline}</p>
                  <span>展开探索 ↗</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="guide" id="guide">
        <div className="guide-title"><p className="kicker">A LOCAL&apos;S NOTE</p><h2>别急着<br />打卡。</h2></div>
        <blockquote>“上海不仅有纸醉金迷。上海最好看的地方，常常在两个目的地之间。”</blockquote>
        <div className="guide-tips">
          <div><span>01</span><h3>沿一条路走</h3><p>从建筑、树影和店铺变化里，读懂街区的生活肌理。</p></div>
          <div><span>02</span><h3>搭一次轮渡</h3><p>花两元穿过黄浦江，把城市天际线换一个方向看。</p></div>
          <div><span>03</span><h3>留半天给郊区</h3><p>水乡、湿地、山林与海岸，也是上海不可替代的一面。</p></div>
        </div>
      </section>

      <section className="about" id="about">
        <p>SHANGHAI / 上海</p>
        <h2>江海在这里相遇，<br />世界也在这里相遇。</h2>
        <div className="about-stats"><span><b>16</b> 个市辖区</span><span><b>6340.5</b> 平方公里</span><span><b>∞</b> 种生活方式</span></div>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark">沪</span><span>申城十六面</span></div>
        <p>一份写给城市漫游者的上海区县指南</p>
        <a href="#top">回到顶部 ↑</a>
      </footer>

      {selected && (
        <div className="modal-backdrop">
          <button className="modal-dismiss" onClick={() => setSelected(null)} aria-label="关闭详情" />
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" style={{ "--district": selected.color } as React.CSSProperties}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="关闭详情">×</button>
            <div className={`modal-poster ${selected.dark ? "is-dark" : ""}`}>
              <span>{selected.number} / 16</span><strong>{selected.name}</strong><i>{selected.en}</i>
            </div>
            <div className="modal-copy">
              <p className="kicker">{selected.type} · {selected.mood}</p>
              <h2 id="modal-title">{selected.tagline}</h2>
              <p>{selected.description}</p>
              <div className="modal-places" aria-label="推荐去处">
                <span className="detail-label">去哪里</span>
                <div className="modal-tags">{selected.highlights.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
              <div className="dish-section" aria-label={`${selected.name}区特色菜推荐`}>
                <div className="dish-heading"><span className="detail-label">吃什么</span><small>LOCAL FLAVOURS</small></div>
                <div className="dish-list">
                  {selected.dishes.map((dish, index) => (
                    <div className="dish-item" key={dish.name}>
                      <span>0{index + 1}</span>
                      <div><strong>{dish.name}</strong><p>{dish.note}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <button className="next-button" onClick={() => setSelected(districts[(districts.indexOf(selected) + 1) % districts.length])}>下一站：{districts[(districts.indexOf(selected) + 1) % districts.length].name} →</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
