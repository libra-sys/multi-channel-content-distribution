const pptxgen = require("pptxgenjs");const pres=new pptxgen();pres.layout="LAYOUT_16x9";
const T={primary:"ff9f1c",secondary:"2ec4b6",accent:"ff9f1c",light:"ffbf69",bg:"FFFFFF",dark:"023047"};
function B(s,n){s.addShape(pres.shapes.OVAL,{x:9.3,y:5.1,w:0.4,h:0.4,fill:{color:T.secondary}});s.addText(String(n),{x:9.3,y:5.1,w:0.4,h:0.4,fontSize:12,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle"})}
function Tb(s,t){s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:1.05,fill:{color:T.dark}});s.addText(t,{x:0.6,y:0.12,w:8.8,h:0.8,fontSize:30,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true})}
// Slide 1
(()=>{const s=pres.addSlide();s.background={color:T.dark};
s.addShape(pres.shapes.RECTANGLE,{x:0,y:4.6,w:10,h:0.06,fill:{color:T.accent}});
s.addText("多渠道内容分发优化器",{x:0.7,y:1.2,w:8.6,h:1.4,fontSize:40,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true});
s.addText("Multi-Channel Content Distributor",{x:0.7,y:2.5,w:8.6,h:0.5,fontSize:18,fontFace:"Arial",color:T.accent});
s.addShape(pres.shapes.LINE,{x:0.7,y:3.2,w:2.5,h:0,line:{color:T.light,width:3}});
s.addText("一键适配 6 大主流平台 · 公众号/小红书/抖音/B站/知乎/微博",{x:0.7,y:3.5,w:8.6,h:0.5,fontSize:15,fontFace:"Microsoft YaHei",color:T.secondary});
s.addText("内容自适应 | 标题优化 | 配图建议 | 标签策略 | v1.0.0",{x:0.7,y:4.9,w:8.6,h:0.4,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary});
})();
// Slide 2
(()=>{const s=pres.addSlide();s.background={color:T.bg};Tb(s,"6 大平台覆盖");B(s,2);
["微信 ","小红书","抖音","B站","知乎","微博"].forEach((p,i)=>{const c=["2ecc71","e74c3c","00b4d8","fb7299","0077b6","e63946"];const x=0.3+i*1.58;s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y:1.5,w:1.4,h:3.5,fill:{color:c[i]},rectRadius:0.1});s.addText(p,{x,y:2.5,w:1.4,h:1.5,fontSize:28,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true,align:"center",valign:"middle",rotate:270})});
s.addText("输入一篇核心内容 → 自动适配 6 大平台 → 输出优化版本 + 发布建议",{x:0.5,y:5,w:9,h:0.4,fontSize:14,fontFace:"Microsoft YaHei",color:T.dark,bold:true,align:"center"});
})();
// Slide 3
(()=>{const s=pres.addSlide();s.background={color:T.bg};Tb(s,"五步工作流程");B(s,3);
["内容分析","平台适配","格式转换","内容优化","交付输出"].forEach((st,i)=>{const x=0.3+i*1.95,y=2.2;s.addShape(pres.shapes.OVAL,{x:x+0.3,y,w:0.9,h:0.9,fill:{color:i%2?T.secondary:T.accent}});s.addText(String(i+1),{x:x+0.3,y,w:0.9,h:0.9,fontSize:24,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle"});if(i<4)s.addShape(pres.shapes.LINE,{x:x+1.25,y:y+0.45,w:0.73,h:0,line:{color:T.secondary,width:2}});s.addText(st,{x,y:y+1.1,w:1.6,h:0.4,fontSize:14,fontFace:"Microsoft YaHei",color:T.dark,bold:true,align:"center"});
});
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.5,y:3.7,w:9,h:1.2,fill:{color:T.dark},rectRadius:0.08});
s.addText(["Step 1: 识别主题/受众/类型，提取3-7个关键信息点 → 输出适配评分","Step 2: 按平台画像深度改编，保真核心观点 → 调整表述结构","Step 3: 字数控制/标题备选/配图建议/标签策略 → 自动化生成","Step 4: 钩子检测/CTA优化/敏感词检查/可读性评估 → 质量保障","Step 5: 各平台全文+标题列表+配图建议+排期 → 一键交付"].join("\n\n"),{x:0.7,y:3.8,w:8.6,h:1,fontSize:10,fontFace:"Microsoft YaHei",color:"FFFFFF",lineSpacingMultiple:1.3});
})();
// Slide 4
(()=>{const s=pres.addSlide();s.background={color:T.bg};Tb(s,"平台适配矩阵");B(s,4);
[{p:"微信公众号",s:"长图文",w:"1500-3000字",f:"深度分析 · 结构化排版",c:"2ecc71"},{p:"小红书",s:"图文笔记",w:"300-800字",f:"视觉优先 · Emoji装饰",c:"e74c3c"},{p:"抖音",s:"短视频脚本",w:"100-300字",f:"前3秒钩子 · 口语化",c:"00b4d8"},{p:"B站",s:"中长视频脚本",w:"800-2000字",f:"知识丰富 · 弹幕互动",c:"fb7299"},{p:"知乎",s:"深度文章",w:"2000-5000字",f:"数据支撑 · 引用标注",c:"0077b6"},{p:"微博",s:"短图文",w:"100-300字",f:"话题标签 · 传播性强",c:"e63946"}].forEach((pp,i)=>{const y=1.35+i*0.65;s.addShape(pres.shapes.RECTANGLE,{x:0.4,y,w:7,h:0.6,fill:{color:i%2?T.bg:"fafafa"}});s.addShape(pres.shapes.RECTANGLE,{x:0.4,y,w:0.06,h:0.6,fill:{color:pp.c}});s.addText(pp.p,{x:0.6,y,w:1.6,h:0.6,fontSize:14,fontFace:"Microsoft YaHei",color:T.dark,bold:true,valign:"middle"});s.addText(pp.s,{x:2.3,y,w:1.4,h:0.6,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary,valign:"middle"});s.addText(pp.w,{x:3.8,y,w:1.6,h:0.6,fontSize:11,fontFace:"Arial",color:T.secondary,valign:"middle"});s.addText(pp.f,{x:5.5,y,w:1.9,h:0.6,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary,valign:"middle"});
});s.addText("config.json 驱动配置 · 新增平台零代码 · 自定义标签库和标题模板",{x:0.5,y:5.15,w:9,h:0.3,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary,italic:true,align:"center"});
})();
// Slide 5
(()=>{const s=pres.addSlide();s.background={color:T.bg};Tb(s,"技术亮点");B(s,5);
[{icon:"🛡",title:"内容保真",desc:"不改变核心观点和\n关键数据"},{icon:"⚙",title:"零代码扩展",desc:"config.json驱动\n新增平台即插即用"},{icon:"📉",title:"智能降级",desc:"适配评分小于40分\n仅输出2个最优平台"},{icon:"🏷",title:"标签策略",desc:"平台规则自动匹配\n热门+垂直标签"},{icon:"🔍",title:"敏感词检查",desc:"标记平台敏感词\n建议替换方案"},{icon:"⏰",title:"排期优化",desc:"基于各平台流量高峰\n推荐发布时间"}].forEach((h,i)=>{const c=i%3,r=Math.floor(i/3),x=0.4+c*3.1,y=1.4+r*2.0;s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:2.9,h:1.8,fill:{color:r%2?T.secondary:T.accent},rectRadius:0.08});s.addText(h.icon,{x,y:y+0.05,w:2.9,h:0.5,fontSize:26,align:"center"});s.addText(h.title,{x:x+0.12,y:y+0.6,w:2.66,h:0.4,fontSize:16,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true,align:"center"});s.addText(h.desc,{x:x+0.12,y:y+1.05,w:2.66,h:0.65,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.3});
})})();
// Slide 6
(()=>{const s=pres.addSlide();s.background={color:T.dark};B(s,6);
s.addShape(pres.shapes.RECTANGLE,{x:0,y:4.6,w:10,h:0.06,fill:{color:T.accent}});
s.addText("多渠道内容分发优化器",{x:0.7,y:0.6,w:8.6,h:0.8,fontSize:34,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true});
s.addShape(pres.shapes.LINE,{x:0.7,y:1.5,w:2.5,h:0,line:{color:T.accent,width:3}});
[["一键分发","一篇核心内容秒级适配\n6大主流平台"],[ "智能优化","平台算法偏好自适应\n钩子+CTA+敏感词"],[ "质量保障","内容保真、格式规范\n边界情况全覆盖"],[ "效率倍增","减少80%人工适配时间\n专注内容创作"]].forEach((v,i)=>{const c=i%2,r=Math.floor(i/2),x=0.7+c*4.8,y=1.9+r*1.6;s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:0.5,h:0.5,fill:{color:T.accent},rectRadius:0.05});s.addText(String(i+1),{x,y,w:0.5,h:0.5,fontSize:16,fontFace:"Arial",color:T.dark,bold:true,align:"center",valign:"middle"});s.addText(v[0],{x:x+0.65,y,w:3.5,h:0.5,fontSize:18,fontFace:"Microsoft YaHei",color:T.accent,bold:true,valign:"middle"});s.addText(v[1],{x:x+0.65,y:y+0.5,w:4,h:0.9,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary,lineSpacingMultiple:1.3});
});
s.addText("GitHub: github.com/libra-sys/multi-channel-content-distribution",{x:0.7,y:5.1,w:8.6,h:0.3,fontSize:10,fontFace:"Arial",color:T.secondary});
})();
pres.writeFile({fileName:"./output/multi-channel-content-distribution.pptx"}).then(()=>console.log("PPTX done")).catch(e=>console.error(e));
