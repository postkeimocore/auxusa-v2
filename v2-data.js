/* AUX product family, collection and editorial content data.
   jp: Japanese names; | marks where a Japanese heading may wrap (phrase boundaries). */
window.AUX_DATA = {
  assetBase:"./assets/photos/",
  /* One price for every tool (USD). */
  price:20,
  /* "Most popular" order. Production: page views. Until there are page views, AUX's 3-year unit sales
     (13商品 3年実績.xlsx, 2023-2025); Scoop Tongs is not in that sheet and goes last. */
  popular:["fingertip","whisk","garnish","fry","long","grating","serving","basting","noodle","finetip","mini","bread","scoop"],
  products:[
    {id:"mini",name:"Leye Mini Tongs",jp:"ミニ|ゆびさき|トング",family:"tongs",uses:["table"],image:"mini-card.webp",thumb:"mini-thumb.webp",thumbScene:"mini-1.webp",scene:"mini-1.webp",photos:{single:"mini-single.webp",scenes:["mini-1.webp"],uses:["mini-use1.webp","mini-use2.webp"],detail:"mini-contact.webp",form:"mini-form.webp"},size:"size-mini.webp",feature:"7 cm / light touch"},
    {id:"garnish",name:"Leye Garnish Tongs",jp:"ごはんの|おとも|トング",family:"tongs",uses:["table"],image:"garnish-card.webp",thumb:"garnish-thumb.webp",thumbScene:"garnish-1.webp",scene:"garnish-1.webp",photos:{single:"garnish-single.webp",scenes:["garnish-1.webp","garnish-2.webp"],uses:["garnish-use1.webp","garnish-use2.webp"],detail:"garnish-contact.webp",form:"garnish-form.webp"},size:"size-garnish.webp",feature:"Slim tips"},
    {id:"fingertip",name:"Leye Fingertip Tongs",jp:"ゆびさき|トング®",family:"tongs",uses:["table","serve"],image:"fingertip-card.webp",thumb:"fingertip-thumb.webp",thumbScene:"fingertip-2.webp",scene:"fingertip-1.webp",photos:{single:"fingertip-single.webp",scenes:["fingertip-1.webp","fingertip-2.webp"],uses:["fingertip-use1.webp","fingertip-use2.webp"],detail:"fingertip-contact.webp",form:"fingertip-form.webp"},size:"size-fingertip.webp",feature:"Fingertip-like tips / soft spring"},
    {id:"scoop",name:"Leye Scoop Tongs",jp:"すくえる|アイス|トング",family:"tongs",uses:["table","serve"],image:"scoop-card.webp",thumb:"scoop-thumb.webp",thumbScene:"scoop-1.webp",scene:"scoop-1.webp",photos:{single:"scoop-single.webp",scenes:["scoop-1.webp"],uses:["scoop-use1.webp","scoop-use2.webp"],detail:"scoop-contact.webp",form:"scoop-form.webp"},size:"size-scoop.webp",feature:"Grip one / scoop a few"},
    {id:"serving",name:"Leye Serving Tongs",jp:"ゆびさき|サーバー|トング",family:"tongs",uses:["serve","table"],image:"serving-card.webp",thumb:"serving-thumb.webp",thumbScene:"serving-2.webp",scene:"serving-1.webp",photos:{single:"serving-single.webp",scenes:["serving-1.webp","serving-2.webp"],uses:["serving-use1.webp","serving-use2.webp"],detail:"serving-contact.webp",form:"serving-form.webp"},size:"size-serving.webp",feature:"Form / reach / tip alignment"},
    {id:"fry",name:"Leye Fry Tongs",jp:"あげもの|トング",family:"tongs",uses:["cook"],image:"fry-card.webp",thumb:"fry-thumb.webp",thumbScene:"fry-1.webp",scene:"fry-1.webp",photos:{single:"fry-single.webp",scenes:["fry-1.webp","fry-2.webp"],uses:["fry-use1.webp"],detail:"fry-contact.webp",form:"fry-form.webp"},size:"size-fry.webp",feature:"Drain openings"},
    {id:"finetip",name:"Leye Fine Tip Tongs",jp:"おきラク|焼き肉|トング",family:"tongs",uses:["cook"],image:"finetip-card.webp",thumb:"finetip-thumb.webp",thumbScene:"finetip-1.webp",scene:"finetip-1.webp",photos:{single:"finetip-single.webp",scenes:["finetip-1.webp","finetip-2.webp"],uses:["finetip-use1.webp","finetip-use2.webp"],detail:"finetip-contact.webp",form:"finetip-form.webp"},size:"size-finetip.webp",feature:"Fine tips / built-in rest"},
    {id:"long",name:"Leye Long Tongs",jp:"もりつけ|トング",family:"tongs",uses:["serve"],image:"long-card.webp",thumb:"long-thumb.webp",thumbScene:"long-1.webp",scene:"long-1.webp",photos:{single:"long-single.webp",scenes:["long-1.webp","long-2.webp"],uses:["long-use1.webp","long-use2.webp"],detail:"long-contact.webp",form:"long-form.webp"},size:"size-long.webp",feature:"Extended reach / narrow tips"},
    {id:"noodle",name:"Leye Noodle Tongs",jp:"しっかり|めん|トング",family:"tongs",uses:["cook"],image:"noodle-card.webp",thumb:"noodle-thumb.webp",thumbScene:"noodle-2.webp",scene:"noodle-1.webp",photos:{single:"noodle-single.webp",scenes:["noodle-1.webp","noodle-2.webp"],uses:["noodle-use1.webp","noodle-use2.webp"],detail:"noodle-contact.webp",form:"noodle-form.webp"},size:"size-noodle.webp",feature:"Alternating teeth"},
    {id:"bread",name:"Leye Bread Tongs",jp:"ふんわり|パン|トング",family:"tongs",uses:["table","serve"],image:"bread-card.webp",thumb:"bread-thumb.webp",thumbScene:"bread-2.webp",scene:"bread-1.webp",photos:{single:"bread-single.webp",scenes:["bread-1.webp","bread-2.webp"],uses:["bread-use1.webp","bread-use2.webp"],detail:"bread-contact.webp",form:"bread-form.webp"},size:"size-bread.webp",feature:"Bread-edge tip"},
    {id:"basting",name:"Leye Basting Tongs",jp:"ソースも|すくえる|ガッシリ|トング",family:"tongs",uses:["cook","serve"],image:"basting-card.webp",thumb:"basting-thumb.webp",thumbScene:"basting-1.webp",scene:"basting-1.webp",photos:{single:"basting-single.webp",scenes:["basting-1.webp","basting-2.webp"],uses:["basting-use1.webp"],detail:"basting-contact.webp",form:"basting-form.webp"},size:"size-basting.webp",feature:"Deep, spoon-shaped tips"},
    {id:"whisk",name:"Leye Mini Whisk",jp:"計量|みそ|マドラー",family:"tools",uses:["cook"],image:"whisk-card.webp",thumb:"whisk-thumb.webp",thumbScene:"whisk-1.webp",scene:"whisk-1.webp",photos:{single:"whisk-single.webp",scenes:["whisk-1.webp"],uses:["whisk-use1.webp","whisk-use2.webp"],detail:"whisk-contact.webp",form:"whisk-form.webp"},size:"size-whisk.webp",feature:"Two wire ends"},
    {id:"grating",name:"Leye Grating Spoon",jp:"おろし|スプーン",family:"tools",uses:["cook"],image:"grating-card.webp",thumb:"grating-thumb.webp",thumbScene:"grating-1.webp",scene:"grating-1.webp",photos:{single:"grating-single.webp",scenes:["grating-1.webp"],uses:["grating-use1.webp","grating-use2.webp","grating-use3.webp"],detail:"grating-contact.webp",form:"grating-form.webp"},size:"size-grating.webp",feature:"Grating teeth / spoon basin"}
  ],
  collections:{
    cook:{name:"COOK",photo:"basting-1.webp",lead:["Tools for every stage of cooking","料理のさまざまな場面で使える道具です。"],body:["Gripping, turning, lifting, and draining. The tools are uniquely shaped to suit each stage of cooking.","食材をつかむ、返す、持ち上げる、油を切る。作業に合わせて先端や形状を工夫しています。"],scene:"noodle-1.webp",feature:["A little more control, in the middle of cooking.","調理中の小さな動きを、より自然に。"]},
    serve:{name:"SERVE",photo:"serving-2.webp",lead:["Made for sharing and serving.","盛り付けや取り分けに。"],body:["From serving family-style dishes to delicate arrangements, each tong is designed for easy handling.","大皿料理の取り分けから繊細な盛り付けまで、食材を扱いやすい形状を揃えています。"],scene:"serving-1.webp",feature:["Pass the dish. Keep the moment.","取り分ける動作で、食卓の流れを止めない。"]},
    table:{name:"TABLE",photo:"mini-1.webp",lead:["One more tool for the table.","食卓に、もうひとつの道具。"],body:["For picking up small bites or serving dishes, tongs belong at the table alongside your knife and fork.","小さな食材をつまむときも料理を取り分けるときも、トングをナイフやフォークと一緒に食卓で使えます。"],scene:"lineup.webp",feature:["Knife. Fork. Tongs.","Knife. Fork. Tongs."]}
  },
  moments:[
    {id:"everyday",title:"EVERYDAY TABLE",strap:"For everyday meals, made a little better.",jp:"なんでもない日の|食卓",jpStrap:"いつもの食事を少しだけ心地よく。",body:["Tools for everyday meals, from morning fruit to weeknight pasta and salads.","朝食のフルーツや平日の夕食に作るサラダ・パスタなど、毎日の食事で使いやすい商品をご紹介します。"],photo:"noodle-2.webp",products:["noodle","whisk","fingertip"]},
    {id:"together",title:"TOGETHER AT THE TABLE",strap:"For meals shared with the people who matter.",jp:"大切な人との|食事",jpStrap:"大切な人と食卓を囲む時間に。",body:["For meals shared with family and friends. Serve from large platters while the conversation flows.","家族や友人と囲む食卓に。大皿料理を取り分けるときも、会話を楽しみながら使えます。"],photo:"garnish-2.webp",products:["fingertip","serving","long"]},
    {id:"hosting",title:"HOSTING AT HOME",strap:"For welcoming friends and family to your table.",jp:"人を招く日の|食卓",jpStrap:"友人や家族を招く食事に。",body:["For weekend dinners, lunches with friends, and casual gatherings at home. Serve platters and salads as you welcome your guests.","週末のディナーや友人とのランチ、自宅での気軽な集まりに。大皿料理やサラダを取り分けて、ゲストをもてなすときに使えます。"],photo:"long-2.webp",products:["serving","bread","scoop"]},
    {id:"special",title:"SPECIAL OCCASIONS",strap:"For moments worth celebrating.",jp:"特別な日",jpStrap:"お祝いしたい日に。",body:["For birthdays, anniversaries, and other special occasions. Helpful when you want to plate and serve with extra care.","誕生日や記念日など少し特別な食事に。料理の盛り付けや取り分けを丁寧に仕上げたいときにも役立ちます。"],photo:"finetip-1.webp",products:["fingertip","long","basting"]}
  ],
  businesses:[
    {id:"restaurants",title:"RESTAURANTS",jp:"レストラン",photo:"istock-479169402.webp",body:["Precise tips for plating garnishes and slices, and tongs that rest level so the tips stay clean between orders.","付け合わせやスライスを正確に盛れる先端と、水平に置けて先端が汚れない形。"],products:["finetip","long","serving"]},
    {id:"hotels",title:"HOTELS & HOSPITALITY",jp:"ホテル・|宿泊施設",photo:"istock-2172505701.webp",body:["Made for the breakfast buffet: easy for every guest, tidy stations, nothing to come loose, one finish across every station.","朝食ビュッフェのために。どんなゲストにも使いやすく、台が汚れにくく、外れる部品がなく、全ステーションの見た目をそろえられる。"],products:["scoop","serving","fingertip"]},
    {id:"cafes",title:"CAFÉS & BAKERIES",jp:"カフェ・|ベーカリー",photo:"istock-1839957842-clean.webp",body:["Gentle on bread and pastries, quick at the counter, easy to keep clean.","パンやペストリーをつぶさず、カウンターでもさっと使えて、清潔に保てる。"],products:["bread","mini","garnish"]},
    {id:"catering",title:"CATERING & EVENTS",jp:"ケータリング・|イベント",photo:"istock-1388916470.webp",body:["Durable through daily transport and washing, stackable for storage, refined enough for any event.","毎日の運搬や洗浄にも強く、重ねて収納でき、どんなイベントにも合う見た目。"],products:["serving","long","fry"]},
    {id:"retail",title:"RETAIL & DISTRIBUTION",jp:"小売・|卸売",photo:"lineup.webp",body:["A Japanese best seller with a clear story: 3.4M+ sold, made in Tsubame-Sanjo. For kitchenware stores, knife shops, ice and bar suppliers, and department stores.","日本で340万本以上・燕三条製というストーリー。キッチン用品店、刃物店、氷・バー用品店、百貨店などに。"],products:["fingertip","mini","whisk"]}
  ]
};
window.AUX_DATA.compare = {
 mini:{best:"Small bites at the table",moment:"Everyday Table",jpBest:"食卓で小さなものをつまむ",jpMoment:"なんでもない日の食卓"},
 garnish:{best:"Tea bags, olives and small bites",moment:"Everyday Table",jpBest:"ティーバッグ・オリーブ・小さなもの",jpMoment:"なんでもない日の食卓"},
 fingertip:{best:"Small and thin foods, at the table",moment:"Together at the Table",jpBest:"小さなもの・薄いものを食卓で",jpMoment:"大切な人との食事"},
 scoop:{best:"Ice: one cube or a scoop",moment:"Hosting at Home",jpBest:"氷をつまむ・すくう",jpMoment:"人を招く日の食卓"},
 serving:{best:"Salads and delicate slices",moment:"Hosting at Home",jpBest:"サラダ・生ハム",jpMoment:"人を招く日の食卓"},
 fry:{best:"Lifting and draining fried food",moment:"Everyday Table",jpBest:"揚げ物をつかむ・油を切る",jpMoment:"なんでもない日の食卓"},
 finetip:{best:"Sliced steak and roast beef",moment:"Special Occasions",jpBest:"スライスしたステーキ・ローストビーフ",jpMoment:"特別な日"},
 long:{best:"Plating salads and roasts",moment:"Special Occasions",jpBest:"サラダ・焼いたお肉の盛り付け",jpMoment:"特別な日"},
 noodle:{best:"Noodles, down to the last strand",moment:"Everyday Table",jpBest:"麺を最後の1本までつかむ",jpMoment:"なんでもない日の食卓"},
 bread:{best:"Toast, open sandwiches, croissants",moment:"Hosting at Home",jpBest:"トースト・具をのせたパン・クロワッサン",jpMoment:"人を招く日の食卓"},
 basting:{best:"Large foods, plus a spoonful of sauce",moment:"Special Occasions",jpBest:"大きな食材とソース",jpMoment:"特別な日"},
 whisk:{best:"Dressings, sauces and eggs",moment:"Everyday Table",jpBest:"ドレッシング・ソース・卵",jpMoment:"なんでもない日の食卓"},
 grating:{best:"Grating citrus, ginger and garlic",moment:"Everyday Table",jpBest:"柑橘・しょうが・にんにくをおろす",jpMoment:"なんでもない日の食卓"}
};
/* Product page copy and specifications, one entry per product.
   Facts come from the current AUX site (aux-ltd.co.jp product pages), the product spec sheet
   (weights; 18-8 + nylon for the Mini Whisk) and the Tong Encyclopedia (Scoop Tongs uses).
   Every text block that sits next to a photo names that photo, and says what the photo shows:
   primary and each of uses / details are [photo, heading EN, heading JA, text EN, text JA].
   lead/proof: under the product name (next to the gallery). specs: cm and g (inches and ounces
   are computed when shown). care: care and precautions. */
window.AUX_DATA.pdp = {
 mini:{
  lead:["A compact 7 cm version of our Fingertip Tongs, made for the table.","ゆびさきトングを全長7cmにしたミニサイズです。ナイフやフォークと一緒に食卓に置いて使えます。"],
  primary:["mini-1.webp","Pick up one small bite.","小さな食材をつまむ","The fingertip-shaped tips pick up a single berry at the table.","ベリーなど小さな食材も1粒ずつつまめます。"],
  uses:[["mini-use1.webp","From a shared plate","盛り合わせから取り分ける","Take an olive or a piece of cheese without touching the food.","オリーブやチーズも、指で触れずに取れます。"],
        ["mini-use2.webp","Beside the cutlery","カトラリーの横に","At 7 cm, it sits with the knife and fork without getting in the way.","全長7cmなので、ナイフやフォークの横に置いても邪魔になりません。"],
        ["mini-contact.webp","Small, round foods","小さく丸いものも","The tips close like two fingertips and hold a single olive firmly.","先端が指先のように合わさり、オリーブひと粒もしっかりつかめます。"]],
  detailsLead:["The shape of our Fingertip Tongs, scaled down to 7 cm.","ゆびさきトングと同じ先端形状を全長7cmに収めました。"],
  details:[["mini-detail1.webp","Fingertip-shaped tips","指先のような先端","The same tip shape as the Fingertip Tongs, in a smaller size.","ゆびさきトングと同じ先端形状を採用しています。"],
           ["mini-detail2.webp","Patented spring design","特許技術のバネ","A patented spring design lets you grip with a light touch.","特許技術によるバネ構造で、軽い力でつかめます。"],
           ["mini-detail3.webp","Tips stay off the table","先端が浮く置き方","Turn it over and the tips stay off the table.","裏返して置くと、先端がテーブルに触れない構造です。"]],
  specs:{length:7,height:3.3,weight:12,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 garnish:{
  lead:["Slim tongs for tea bags, olives and other small things at the table.","ティーバッグやオリーブなどをつまみやすい細身のトングです。"],
  primary:["garnish-1.webp","Pick up one piece, even from a narrow jar.","瓶から|1つずつ取り出す","The slim, gap-free tips pick up small, slippery foods from jars and small bowls.","先端が細く、すき間なく閉じるので、口の狭い瓶からもオリーブを1つずつつまめます。"],
  uses:[["garnish-use2.webp","Tea bags","ティーバッグに","Lift a tea bag out of the pot or cup without touching it.","ポットやカップからティーバッグを手で触れずに取り出せます。"],
        ["garnish-use1.webp","Olives and pickles","オリーブやピクルスに","Lift olives one at a time, even from a narrow jar.","口の狭い瓶からも、オリーブを1つずつ取り出せます。"],
        ["garnish-2.webp","Toppings for bread","パンにのせる具に","Add toppings to bread a piece at a time.","パンにのせる具材を、1つずつつまんで盛り付けられます。"]],
  detailsLead:["A 13.5 cm pair of tongs designed for the table.","食卓で使いやすい全長13.5cmのトングです。"],
  details:[["garnish-detail1.webp","Gap-free tips","すき間なく閉じる先端","The tips close fully, so small and thin pieces don't slip out.","先端がすき間なく閉じるので、小さなものや薄いものもつまめます。"],
           ["garnish-detail2.webp","Light grip","やわらかな握り心地","A gentle squeeze is enough to hold small foods securely.","やわらかな握り心地で、軽い力でつかめます。"],
           ["garnish-detail3.webp","Tips stay off the table","先端が浮く置き方","Turn it over and the tips stay off the table.","裏返して置くと、先端がテーブルに触れない構造です。"]],
  specs:{length:13.5,height:2.5,weight:28,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 fingertip:{
  lead:["Fingertip-like control, with a form designed to belong at the table.","指先のように繊細につまめる、食卓でも使いやすいトングです。"],
  primary:["fingertip-2.webp","Set it beside the knife and fork.","ナイフとフォークの横に置く。","Small and simple enough to stay on the table with the cutlery, ready to share food during the meal.","小さくシンプルなので、カトラリーと並べて食卓に置き、食事中の取り分けに使えます。"],
  uses:[["fingertip-1.webp","Sharing a salad","サラダを取り分ける","Serve salad from the middle of the table to each plate.","テーブル中央のサラダを、それぞれの皿へ取り分けられます。"],
        ["fingertip-use1.webp","Thin slices","薄いものも","The tapered tips pick up thin slices of prosciutto.","先端が細いので、生ハムのような薄いものもつまめます。"],
        ["fingertip-contact.webp","A light hold","やさしくつかむ","A soft spring helps you hold delicate foods with a light touch.","やわらかいバネで、繊細な食材もやさしくつかめます。"]],
  detailsLead:["Palm-sized, with a soft spring and tips that taper like fingertips.","手のひらに収まるサイズに、指先のような先端と軽いバネ構造を備えています。"],
  details:[["fingertip-detail1.webp","Tapered tips","細い先端","The tips taper like fingertips, for quick, precise handling.","先端が細いので、小さな食材もつまみやすくなっています。"],
           ["fingertip-detail2.webp","Patented bending process","特許取得の曲げ加工","A patented bending process gives a soft spring, so a small squeeze is enough.","特許取得の曲げ加工により、軽い力でつかめます。"],
           ["fingertip-detail3.webp","Tips stay off the table","先端が浮く置き方","Turn it over and the tips lift off the table.","裏返して置くと先端がテーブルに触れず、清潔に使える構造です。"]],
  specs:{length:14.7,height:4.5,weight:60,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 scoop:{
  lead:["Open to grip a single ice cube. Close to scoop several at once.","開くと氷を1つずつつまめて、閉じると複数の氷をすくえます。"],
  primary:["scoop-1.webp","Ice for a tall glass.","グラスに氷を入れる","Squeeze it closed to scoop ice, then pour it into a tall glass through the narrow tip.","閉じて氷をすくい、細い先端からロンググラスへそのまま入れられます。"],
  uses:[["scoop-use2.webp","One piece","ひとつ取る","Open, it works as tongs: pick up a single piece of ice.","開けばトング。氷を1つつまめます。"],
        ["scoop-use1.webp","Several at once","まとめてすくう","Closed, it becomes a scoop for several pieces at once.","閉じればスコップ。氷をまとめてすくえます。"],
        ["scoop-contact.webp","Large pieces too","大きな氷も","Serrated tips give a secure grip on larger pieces of ice.","先端のギザギザで、大きめの氷もしっかりつかめます。"]],
  detailsLead:["Ice tongs and an ice scoop in one 16.6 cm tool.","全長16.6cmの1本で、氷をつまむ・すくうの両方に対応します。"],
  details:[["scoop-detail1.webp","Serrated tips","ギザギザの先端","The serrated edge grips ice so it doesn't slip.","先端のギザギザ形状で、氷をしっかりつかめます。"],
           ["scoop-detail2.webp","A scoop-shaped side","スコップ形の片側","One side is shaped like a scoop, so the closed tongs collect several ice cubes at once.","片側がスコップ状になっており、閉じると氷をまとめてすくえます。"],
           ["scoop-detail3.webp","Strong stainless steel","丈夫なステンレス","Sturdy stainless steel helps separate cubes that have lightly stuck together in the ice maker.","製氷機の中で軽くくっついた氷も離せる、丈夫なステンレス製です。"]],
  specs:{length:16.6,width:5.3,height:2.7,closed:true,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"],
        ["If kept in the ice maker, the tongs become very cold. Take care when holding them with wet hands.","製氷機内に長時間保管すると本体が冷たくなります。濡れた手で持つ際はご注意ください。"],
        ["Do not use them to break up blocks of ice. A strong impact can damage or bend the tongs.","氷のかたまりを砕くような強い衝撃を与えると、本体が破損・変形する恐れがあります。"]]
 },
 serving:{
  lead:["Serve salad while seated, and lift delicate slices of prosciutto gently.","座ったままサラダを取り分けられる形状です。ちぎれやすい生ハムもやさしくつかめます。"],
  primary:["serving-1.webp","Serve without standing up.","座ったまま取り分ける。","The curve from handle to tip is angled for serving while seated, so you can pass salad from the shared dish to a plate without getting up.","持ち手から先端までのカーブを、イスに座ったまま取り分けやすい角度にしています。"],
  uses:[["serving-use1.webp","A generous portion","たっぷりつかむ","Takes a full serving of salad in one grip.","サラダを一度にたっぷりつかめます。"],
        ["serving-2.webp","Delicate slices","ちぎれやすいものも","The tips lift thin slices of prosciutto gently, helping keep them intact.","ちぎれやすい生ハムも、やさしく持ち上げられます。"],
        ["serving-use2.webp","Onto each plate","取り皿へ","Place salad neatly on each plate.","大皿から取り皿へスムーズに取り分けられます。"]],
  detailsLead:["Tips that meet exactly, finished by craftspeople in Tsubame-Sanjo.","燕三条の職人技でつくる、ぴたりと合わさる先端。"],
  details:[["serving-detail1.webp","Gentle on leaves","葉物をやさしく","The tips grip leafy greens gently, helping prevent bruising.","食材を包み込むようにつかむので、レタスなどの葉物も傷めにくくなっています。"],
           ["serving-detail2.webp","Precisely matched tips","ぴたりと合う刃先","Craftspeople in Tsubame-Sanjo finish the tips so they meet exactly.","燕三条の職人技で、刃先がぴったり合わさります。"],
           ["serving-detail3.webp","Patented spring design","特許取得のバネ","A patented spring design gives a soft, gentle hold.","特許取得のバネで、やわらかくつかめます。"]],
  specs:{length:21,height:5.2,weight:85,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 fry:{
  lead:["Grip fried food and let the oil drain through.","揚げ物をつかんだまま油を切れるトングです。"],
  primary:["fry-1.webp","Lift it, drain it.","つかんだまま油を切る","The ring-shaped tips are open in the middle, so oil runs off while you lift a cutlet from the pan.","先端の大きな穴から油が落ちるので、カツレツを持ち上げたまま油を切れます。"],
  uses:[["fry-use1.webp","Over the pot","鍋の上で","Hold fried food over the oil for a moment and let it drip.","揚げたものを鍋の上で持ったまま、油を切れます。"],
        ["fry-2.webp","Serving at the table","食卓で取り分ける","The open-ring tips touch less of the food, so softer vegetables and salads release easily.","リング状の先端は食材に触れる面が少なく、やわらかい野菜もくっつきにくい設計です。"],
        ["fry-contact.webp","Heavy pieces","重いものも","The ring-shaped tips grip larger or irregularly shaped fried foods securely.","大きな揚げ物や形の不揃いな食材も、しっかりつかめます。"]],
  detailsLead:["Openings to drain oil, and a spring that stays soft in the hand.","油を切りやすい先端と軽い握り心地が特徴です。"],
  details:[["fry-detail1.webp","Large openings","大きな穴","The open rings let oil drain as soon as you lift.","大きな穴から油がよく切れます。"],
           ["fry-detail2.webp","Patented spring design","特許取得のバネ","An easy opening angle and a patented spring design keep the grip soft.","開く角度と特許取得のバネ構造により、軽い力で開閉できます。"],
           ["fry-detail3.webp","One-piece stainless steel","ステンレス一体成形","Formed from a single piece of stainless steel, with no joints to clean around.","ステンレス一体成形で継ぎ目がなく、洗いやすい構造です。"]],
  specs:{length:23,height:4,weight:45,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 finetip:{
  lead:["Fine tips for sliced steak and roast beef, from the board to each plate.","細い先端でスライスしたステーキやローストビーフをつかみ、取り皿へ移せます。"],
  primary:["finetip-1.webp","Serve sliced meat at the table.","切り分けた肉を取り分ける","The fine tips pick up one slice of steak or roast beef at a time and hold it securely.","細い先端で、ステーキやローストビーフを一切れずつしっかりつかめます。"],
  uses:[["finetip-use1.webp","From the board","まな板から","Pick up a slice of steak straight from the cutting board.","まな板の上で切ったステーキも、そのままつかめます。"],
        ["finetip-2.webp","Plating","盛り付けに","Place shrimp and other small pieces exactly where you want them on the plate.","えびなどの小さな具材も、皿の上の狙った位置に盛り付けられます。"],
        ["finetip-use2.webp","Resting between dishes","食器のそばに置く","Set the tongs down and the raised tips stay clear of the plate.","お皿に置いても先端が浮いて、食器に当たりません。"]],
  detailsLead:["Fine tips that stay aligned when gripping, and stay raised when set down.","つかむときにズレにくく、置いたときは先端が浮く構造です。"],
  details:[["finetip-detail1.webp","Aligned fine tips","ズレにくい細い先端","A patented design keeps the fine tips aligned as they close, so even a thin slice is held steadily.","閉じたときに先端がズレにくい特許技術で、薄い一切れも安定してつかめます。"],
           ["finetip-detail2.webp","Raised tips","高く浮く先端","Set down, the tips sit high enough to clear the plate and the table.","置いたときに先端が浮き、皿やテーブルに触れにくい設計です。"],
           ["finetip-detail3.webp","A simple form","シンプルな形","A simple shape that sits comfortably in the hand and rinses clean.","手になじむシンプルな形状で、汚れも落としやすくなっています。"]],
  specs:{length:24,height:6.3,weight:62,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 long:{
  lead:["A 25 cm pair of tongs with fine tips for neatly plating salads and sliced roasts.","全長25cmのトングです。細い先端でサラダやスライスしたロースト肉を盛り付けられます。"],
  primary:["long-1.webp","Plate a salad neatly.","サラダを狙った位置に盛り付ける","The fine tips place each piece exactly where you want it on the plate.","先端が細いので、サラダの具を狙った位置に盛り付けられます。"],
  uses:[["long-2.webp","Sliced roasts","ロースト肉の盛り付けに","Arrange sliced roast beef on the plate.","ローストビーフなどの焼いたお肉も、盛り付けやすい長さです。"],
        ["long-use1.webp","From a large bowl","大きな器から","At 25 cm, it reaches into a large salad bowl.","全長25cmなので、大きな器のサラダにも届きます。"],
        ["long-use2.webp","Onto each plate","取り皿へ","Place soft leaves gently on each plate.","やわらかな葉物もつぶしにくく、取り皿へ丁寧に移せます。"]],
  detailsLead:["A light feel with a secure hold.","軽い握り心地で食材をしっかりつかめます。"],
  details:[["long-detail1.webp","Gentle tips","やさしい先端","The fine tips hold a single leaf gently.","細い先端で、葉一枚もやさしくつかめます。"],
           ["long-detail2.webp","Patented spring design","特許取得のバネ","A patented spring design holds firmly with little force.","特許取得のやわらかいバネで、少しの力でしっかりつかめます。"],
           ["long-detail3.webp","Tips stay off the table","先端が浮く置き方","Turn it over and the tips stay off the table.","裏返して置くと、先端がテーブルに触れない構造です。"]],
  specs:{length:25,height:3.8,weight:77,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 noodle:{
  lead:["Lift a full portion of noodles, down to the last strand.","たっぷりの麺から鍋に残った最後の1本までつかめます。"],
  primary:["noodle-1.webp","From a full portion to the last strand.","ひと束から最後の1本まで","The tips meet exactly, so you can pick up a full portion of pasta or the last strand left in the pan.","先端がぴったり合うので、たっぷりの麺も最後の1本までつかめます。"],
  uses:[["noodle-use1.webp","Straight from the pot","鍋から直接","The longer handle gives your hand more room when lifting noodles from boiling water.","柄が長く、熱い鍋から麺を引き上げる際も手元に余裕が生まれます。"],
        ["noodle-2.webp","Plating","盛り付けに","The smooth upper part keeps pasta from tangling, so it slides neatly onto the plate.","先端の上部がなめらかで麺が絡みにくく、皿に移しやすい設計です。"],
        ["noodle-contact.webp","A full grip","たっぷりつかむ","Staggered serrations hold a large amount of noodles at once.","互い違いのギザギザで、たっぷりの麺をしっかりつかめます。"]],
  detailsLead:["Tips that grip pasta, then let it go cleanly.","麺をつかみやすく、離しやすい先端です。"],
  details:[["noodle-detail1.webp","Shallow serrations","浅めのギザギザ","Shallow serrations make the tips easy to rinse after cooking.","浅めのギザギザ形状で、使用後も洗いやすい設計です。"],
           ["noodle-detail2.webp","Patented spring design","特許取得のバネ","A patented spring design lets you grip with a light touch.","特許取得のバネで、軽い力でつかめます。"],
           ["noodle-detail3.webp","Tips stay off the counter","先端が浮く置き方","Turn it over and the tips stay off the counter.","裏返して置くと、先端が調理台に触れない構造です。"]],
  specs:{length:25,height:4,weight:81,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 bread:{
  lead:["Grips bread by the edge, helping keep the toppings in place.","パンの端をつかむことで、具材を崩しにくいトングです。"],
  primary:["bread-2.webp","Lift toast without touching the toppings.","具材に触れずに|トーストを|持ち上げる","The shaped tips grip the edge of the bread, helping keep the toppings in place.","パンの端をつかむ形状で、トーストやオープンサンドの具材を崩しにくくなっています。"],
  uses:[["bread-use2.webp","Open sandwiches","具をのせたパンに","Pick up an open sandwich by the crust, without touching the topping.","具材に触れずに、パンの端をつかめます。"],
        ["bread-use1.webp","Croissants","クロワッサンに","The shaped tips gently grip different breads, including croissants.","クロワッサンなど、どんな形のパンもやさしく掴めます。"],
        ["bread-1.webp","From the board","ボードから","Serve open sandwiches from a board onto plates.","ボードに並べたパンも取り皿へ移しやすくなっています。"]],
  detailsLead:["A head shaped around the bread.","パンの端をつかみやすい先端形状です。"],
  details:[["bread-detail1.webp","Tips shaped for bread","パンに合わせた先端","The tip shape follows the curve of the bread.","パンの形にしっかりフィットする先端です。"],
           ["bread-detail2.webp","Easy opening angle","使いやすい開き角度","Opens to a width that suits bread.","パンをつかみやすい開き角度にこだわりました。"],
           ["bread-detail3.webp","Patented spring design","特許技術のバネ","A patented spring design lets you grip with a light touch.","特許技術のバネ構造で、軽い力でつかめます。"]],
  specs:{length:25,height:3.5,weight:81,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 basting:{
  lead:["Grip large cuts, then spoon sauce over them with the same tool.","大きな食材をつかみ、ソースもすくえるトングです。"],
  primary:["basting-1.webp","Grip it, then spoon the sauce.","つかんでソースをかける","One side is deep enough to hold about a tablespoon, so you can spoon sauce over food in the pan without switching tools.","片側が深くなっていて約大さじ1すくえるので、道具を持ち替えずにフライパンの中でソースをかけられます。"],
  uses:[["basting-2.webp","Large, heavy pieces","大きく重いものも","Holds a thick cut of meat securely.","厚切りのお肉も、ガッシリつかめます。"],
        ["basting-use1.webp","In the pan","フライパンの中で","The extended, angled handle makes it easier to reach into the pan.","長めのハンドルと角度のついた形状で、フライパンの中へ手を伸ばしやすくしています。"],
        ["basting-contact.webp","Wraps around the food","包みこむようにつかむ","The head closes around the food and holds it from both sides.","食材を包み込むようにつかみます。"]],
  detailsLead:["A deep, spoon-shaped side for sauce, and an extended handle for the stove.","ソースをすくえる片側の深さと、加熱調理で扱いやすい長めのハンドルが特徴です。"],
  details:[["basting-detail1.webp","A deep side for sauce","ソースをすくう深さ","One side is shaped like a spoon and holds about 1 tablespoon.","片側が深くなっていて、約大さじ1すくえます。"],
           ["basting-detail2.webp","Patented spring design","特許取得のバネ","A patented spring design gives a soft grip.","特許取得のバネでやわらかくつかめます。"],
           ["basting-detail3.webp","Tips stay off the counter","先端が浮く置き方","Turn it over and the tips stay off the counter.","裏返して置くと、先端が調理台に触れない構造です。"]],
  specs:{length:25.7,height:4.9,weight:105,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 whisk:{
  lead:["A small whisk for dressings, sauces and a single egg.","ドレッシングやソース、卵1個を混ぜるのに適した小さな泡立て器です。"],
  primary:["whisk-1.webp","Mix it in a small bowl.","小さなボウルで混ぜる","Sized for small bowls: mix a sauce or a dressing.","小さなボウルで、ソースやドレッシングを混ぜられます。"],
  uses:[["whisk-use1.webp","Dressings","ドレッシングに","Mix oil, lemon and seasonings into a dressing.","油やレモン、調味料を混ぜてドレッシングを作れます。"],
        ["whisk-use2.webp","One egg","卵ひとつ","Beat a single egg.","卵1個を溶くときにも使えます。"],
        ["whisk-contact.webp","Small amounts","少量でも","The rounded heads mix small amounts easily in a compact bowl.","丸みのある先端で、少量の材料も小さなボウルで混ぜやすくなっています。"]],
  detailsLead:["Two differently sized heads, with a sealed connection to the handle.","大小2つの先端と、密閉されたハンドル接続部が特徴です。"],
  details:[["whisk-detail1.webp","A head at each end","両端に大小の玉","Choose the larger or smaller end to suit the bowl and the amount you're mixing.","器の大きさや混ぜる量に合わせて、大きい玉と小さい玉を使い分けられます。"],
           ["whisk-detail2.webp","Sealed joint","密閉された接続部","The heads are fixed to the handle with an inner plug and sealed.","計量部とハンドルの接続部分は中栓で固定し、密閉しています。"],
           ["whisk-detail3.webp","Made in Tsubame-Sanjo","燕三条製","Sturdy stainless steel, made in Tsubame-Sanjo.","燕三条でつくられた丈夫なステンレス製です。"]],
  specs:{length:20,diameter:4,weight:20,material:["18-8 stainless steel; inner plug: nylon","18-8ステンレス、中栓：ナイロン"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 },
 grating:{
  lead:["Grate citrus, ginger or garlic into the spoon, then stir it straight into the dish.","柑橘類やしょうが、にんにくをおろし、そのまま料理に混ぜられます。"],
  primary:["grating-1.webp","Grate it over the dish.","料理の上でおろす","Grate lemon peel straight over a salad, only as much as you need.","サラダの上で、レモンの皮を必要な分だけおろせます。"],
  uses:[["grating-use1.webp","A finishing touch","仕上げに","Add fresh zest to pasta just before serving.","パスタの仕上げにレモンの皮をおろして加えられます。"],
        ["grating-use2.webp","Grate, mix, pour","おろす、混ぜる、かける","The spoon holds what you grate, so you can mix it and pour it over the dish.","おろしたものをスプーンで受けて、混ぜて、そのまま料理にかけられます。"],
        ["grating-use3.webp","Garlic","にんにくに","Grate garlic straight into oil or a dressing.","にんにくをおろし、そのまま油やドレッシングに加えられます。"]],
  detailsLead:["Blades set by craftspeople in Tsubame-Sanjo.","燕三条の職人による目立て。"],
  details:[["grating-detail1.webp","60° blades","60度のおろし刃","The blades are raised at a 60° angle to grate smoothly and consistently.","60度に起こしたおろし刃で食材が滑りにくく、スムーズにおろせます。"],
           ["grating-detail2.webp","Easy to rinse","洗い流しやすい刃","Ginger fibers are less likely to catch in the blades, so cleanup is easier.","しょうがなどの繊維が刃に絡みにくく、洗い流しやすい構造です。"],
           ["grating-detail3.webp","Steady handle","安定する柄","The handle lets it rest steadily and is easy to pick up again.","おろした後も安定して置けて、手に取りやすい柄の形状です。"]],
  specs:{length:16.5,width:4,weight:50,material:["18-0 stainless steel","18-0ステンレス"]},
  care:[["Dishwasher safe.","食器洗い乾燥機に対応しています。"]]
 }
};
/* FOR BUSINESS (2026-12-21): copy from the Brewen v6 brief (AUX US EC For Business, 2026-12-20), as written.
   Pairs are [English, Japanese]. A "|" in Japanese headings marks where the line may break (phrase()).
   Rows marked TBC in the brief (stainless grade, food-safety certification, delivery time) are left out. */
window.AUX_DATA.forBusiness = {
 hero:{
  photo:"istock-2233902227-clean.webp",
  eyebrow:["FOR HOTELS & RESTAURANTS","ホテル・レストランの方へ"],
  title:["Less effort.| Yet elegant.","取り分ける、|その手元まで|美しく。"],
  lead:["One-piece serving tongs, forged seamless in Tsubame-Sanjo, Japan's home of fine stainless craft. Chosen by Hoshino Resorts and a Michelin-starred kitchen in Paris, they raise the guest experience, hygiene and back-of-house efficiency — with a single tool.",
        "ステンレス工芸の街・燕三条で、継ぎ目のない一体成型として鍛えられたサービストング。星野リゾートをはじめ、パリのミシュラン一つ星店でも採用されたこの道具が、ゲスト体験・衛生管理・バックヤード効率を、たった一本で引き上げます。"],
  numbers:[["3.4M+","sold in Japan","340万本以上","日本での|累計販売本数"],
           ["~500","hotels & restaurants in Japan","約500店","国内ホテル・|レストランに導入"],
           ["Tsubame-Sanjo","made in Niigata, Japan","燕三条製","新潟・燕三条"],
           ["10 yrs","in commercial dishwashers","10年","業務用|食洗機に耐える"]]
 },
 challenges:{
  title:["No one comes to a buffet to use tongs.","トングを使いに、|ビュッフェへ|来る人はいない。"],
  lead:["Yet the tongs are the one tool every guest touches. Hotels and restaurants keep telling us about the same five challenges.",
        "それでもトングは、すべてのゲストが手に取る唯一の道具です。ホテル・レストランの現場から、同じ5つの課題をよく聞きます。"],
  items:[["Standing apart from the competition.","Generic equipment makes for generic hospitality.","近隣の競合店と|差別化したい。","画一的な備品は、画一的なホスピタリティにしか見えません。"],
         ["Keeping the buffet table clean.","Drips, spills, food that falls apart on the way to the plate, and worn-out tools spoil the impression of the whole spread.","ビュッフェテーブルまわりが|汚れやすい。","垂れ・こぼれ、お皿に移す途中で崩れる料理、使い込まれた道具が、料理全体の印象を損ないます。"],
         ["The constant risk of foreign objects.","Screws and springs on conventional tongs can come loose into food.","異物混入のリスクが|頭から離れない。","従来型トングのネジやバネ部品は、脱落の危険をはらみます。"],
         ["Tools not every guest finds easy.","Awkward tongs are hard for children, older guests, and anyone holding a plate in the other hand — and a hard-to-use tool becomes a barrier to hospitality.","道具が、|すべてのゲストに|使いやすいとは限らない。","扱いにくいトングは、お子さまやご年配の方、片手でお皿を持ったゲストには負担になり、それが「おもてなしの壁」になります。"],
         ["Finding pieces that fit your brand.","One mismatched tool can undo the world your design team has created.","自社ブランドの雰囲気に合う|アイテムが|見つからない。","ひとつの不揃いな道具が、デザインチームが作り上げた世界観を壊します。"]]
 },
 points:{
  photo:"serving-2.webp",
  eyebrow:["FOUR POINTS","FOUR POINTS"],
  title:["We got you.","We got you."],
  lead:["More hotels and restaurants are choosing AUX for four reasons: peace of mind, ease, cleanliness and durability.",
        "ホテル・レストランでの導入が増えています。安心・簡単・清潔・耐久性の4つのポイント。"],
  items:[["Peace of mind","Nothing to come loose.","One piece of stainless steel, so there are no parts that can fall into food and cost you your guests' trust.","安心","外れる部品がない。","ステンレス一体成型。部品が外れて料理に入り、ゲストの信頼を失う心配がありません。"],
         ["Easy","For every guest.","Easy for children, older guests, and anyone serving with one hand while holding a plate, so everyone enjoys the meal — and your brand shines.","簡単","どんなゲストにも。","お子さまやご年配の方、片手でお皿を持ったままでも使いやすく、みんなが快適に食事を楽しめて、ブランドの向上にもつながります。"],
         ["Clean","Holds firmly, releases cleanly.","Food doesn't catch or slip, so the table stays tidy, service improves and cleaning time goes down.","清潔","しっかりつかみ、|すっと離れる。","食材がひっかかりにくく、しっかりつかめるので、テーブルまわりが汚れません。サービスの向上と掃除時間の削減に。"],
         ["Built to last","Ten years in the dishwasher.","Commercial dishwashers are no problem. A simple, timeless design that is both easy to use and durable.","耐久性","食洗機で10年。","業務用の食洗機でも問題なし。飽きのこないシンプルなデザインで、使いやすさと耐久性を両立。"]],
  moreLabel:["OTHER BENEFITS","そのほかのメリット"],
  more:[["Trusted by a growing number of hotels and restaurants","導入多数。特にホテル・レストランでの導入が増えています"],
        ["A refined hairline finish that hides fine scratches","高級感のあるヘアライン仕上げで、傷が目立ちにくい"],
        ["A wide range of sizes to match every dish","サイズが豊富で、料理に合わせて選べる"],
        ["Quick, clean serving keeps the line moving","さっときれいに取れるので、お客様の流れがスムーズに"],
        ["A simple shape that stacks neatly for storage","シンプルな形で、重ねて収納できる"]]
 },
 tsubame:{
  photo:"craft-lineup.webp",
  title:["Made to exacting standards in Tsubame-Sanjo.","燕三条の、|厳しい基準で。"],
  body:["For generations, Tsubame-Sanjo in Niigata has been where Japan makes its finest metal cutlery and tools. AUX has worked here since 1954, forming each tong from a single piece of stainless steel and finishing it to the standards of Japan's most demanding hotels. More than 3.4 million have already been sold in Japan.",
        "新潟・燕三条は、日本の上質な金属カトラリーや道具が生まれてきた街です。オークスは1954年からこの地で、ステンレス一枚からトングを成形し、日本の厳しいホテルの基準に合わせて仕上げてきました。日本ではすでに340万本以上が使われています。"]
 },
 quality:{
  photo:"garnish-1.webp",
  eyebrow:["QUALITY","QUALITY"],
  title:["Raising the value of your brand.","ブランド価値を|高める"],
  body:["Tongs are the only front-of-house item guests pick up and use themselves. The matte texture of stainless steel, tweezer-like tips that pick up even a single garnish, and a weight that conveys quality the moment it's in hand. With six stainless forms in one consistent finish, your whole buffet line speaks one visual language.",
        "トングは、ゲスト自身が手に取って使う唯一の「フロント備品」です。マットなステンレスの質感、一粒の付け合わせまで確実につかむピンセット状の先端、手にした瞬間に品質を伝える重み。6種類のステンレス形状と統一感のある仕上げで、ビュッフェライン全体をひとつのビジュアルランゲージにまとめられます。"],
  small:["3.4M+ sold · About 500 hotels and restaurants in Japan · Featured widely on Japanese TV, magazines, newspapers and web media",
         "累計340万本以上 ・ 国内ホテル・レストラン約500店に導入 ・ テレビCM・雑誌・新聞・Webメディアでも多数紹介"],
  quote:["“They grip food firmly and quickly. Very convenient.”","「食材がしっかり、|さっとつかめて、|大変便利に|使わせて頂いています。」"],
  by:["Koji Aida, Owner-chef, Aida, Paris (Michelin one star since 2008)","相田康次（パリ 割烹「あい田」店主／2008年よりミシュラン一つ星）"]
 },
 safety:{
  photo:"serving-form.webp",
  eyebrow:["SAFETY","SAFETY"],
  title:["Hygiene, built into the design.","衛生管理の思想を|体現する設計"],
  lead:["Formed from a single sheet of steel. Nothing to come off, and nowhere for dirt to gather.","鋼材一枚から生まれる一体成型。外れるものも、汚れの溜まる場所もありません。"],
  items:[["Seamless","A one-piece body with no joins where dirt can collect, so hygiene is easy to manage.","シームレス","継ぎ目のない一体成型。汚れの溜まる隙間がなく、衛生管理が容易です。"],
         ["No parts","No screws, springs or rivets. The biggest foreign-object risk of conventional tongs is removed by design.","部品なし","ネジ・バネ・リベットを使用しない設計。従来型トング最大の異物混入リスクを構造から排除します。"],
         ["Hard to break","Thick stainless steel won't crack or shatter the way plastic can.","破損しにくい","肉厚ステンレスで、プラスチックのように割れません。"],
         ["Stands level","Balanced to rest flat on the table, so the tips never touch the surface.","自己起立","重心バランスに優れ、テーブルに水平に置けて、先端が表面に触れません。"]]
 },
 easy:{
  photo:"case-buffet-line.webp",
  eyebrow:["EASY TO USE","EASY TO USE"],
  title:["Easier behind the scenes, too.","バックヤードも、|もっと楽に。"],
  body:["Ten years in commercial dishwashers, and they still feel the same. At OMO7 Osaka by Hoshino Resorts, Executive Chef Yasuhiro Ito's team gives them a quick rinse, runs them through a high-pressure washer, and lets drying finish automatically — no maintenance, and no spare parts to stock.",
        "業務用食洗機で10年使っても、使い心地はそのまま。星野リゾート OMO7大阪の伊藤康弘総料理長のチームでは、さっと予洗いし、高圧洗浄機にかけ、乾燥まで自動で完了。手入れの手間も、部品在庫の管理も要りません。"],
  items:[["Faster turnaround","Rinse, machine-wash, dry. Setup and breakdown take noticeably less time.","回転の速さ","予洗い → 機械洗浄 → 乾燥。セット・撤収の時間が確実に短くなります。"],
         ["A cleaner line","Food doesn't tangle in the tips, so tools need changing less often during service.","清潔なライン","食材が絡みにくい形で、サービス中の道具交換も減ります。"],
         ["Lower cost of ownership","A higher unit price, but more economical over time than replacing cheap tongs again and again.","TCOの低さ","単価はやや高くても、安いトングを買い替え続けるより長い目で経済的です。"]],
  small:["An easy-to-wash shape where dirt doesn't build up, for hygienic equipment management.","洗いやすく汚れが溜まりにくい形で、衛生的な備品管理を実現。"]
 },
 cases:{
  eyebrow:["CASE STUDIES","CASE STUDIES"],
  title:["Trusted in Japan and Paris.","日本とパリで|選ばれています"],
  lead:["Proven at leading hotels across Japan and at a Michelin-starred kitchen in Paris.","日本の一流ホテルと、パリのミシュラン星付き店での導入事例です。"],
  main:{photo:"case-omo7-osaka.webp",
   name:["OMO7 Osaka by Hoshino Resorts","OMO7大阪 by 星野リゾート"],
   note:["(one of Japan's leading hotel groups)","（日本を代表するホテルグループ）"],
   place:["Breakfast buffet “Morning Specialties”","朝食ビュッフェ「Morning Specialties」"],
   quote:["“The tips catch food at a single point, like tweezers, so even small items are easy to pick up. At a buffet, ease of use for guests matters most. The wide range of sizes and shapes, and being able to unify the finish, raise the quality of the whole buffet.”",
          "「トングの先端がピンセットみたいに点で食材をとらえられるようになっていて、細かいものでもしっかりとつかめる。ビュッフェではお客様が使いやすいことがとても重要です。大きさや形状のバリエーションが豊富で、質感が統一できる点も、ビュッフェ全体のクオリティを高めます。」"],
   by:["Yasuhiro Ito, Executive Chef, OMO7 Osaka by Hoshino Resorts","伊藤康弘（OMO7大阪 by 星野リゾート 総料理長）"],
   body:["At “Morning Specialties,” a live-kitchen breakfast celebrating Osaka's dashi culture, AUX tongs were chosen for guest ease, hygiene and a unified look. The result: less mixing and spilling between dishes, shorter setup time, and no more worry about screws coming loose into food.",
         "大阪の出汁文化を五感で味わうライブキッチン朝食「Morning Specialties」では、ゲストの使いやすさ・衛生面・見た目の統一からオークストングを採用。料理の混在やこぼれの減少、セット時間の短縮、ネジのない構造による異物混入の不安の解消を実現しました。"]},
  more:[["case-omo7-kochi.webp","OMO7 Kochi by Hoshino Resorts","The same Hoshino Resorts standard, brought to a resort-city breakfast buffet, with one finish across every station.","OMO7高知 by 星野リゾート","同じ星野リゾートの基準を、リゾート都市の朝食ビュッフェに。すべてのステーションで仕上げを統一。"],
        ["case-kusatsu.webp","Kusatsu Now Resort Hotel","A hot-spring resort in Gunma, Japan, that uses the full lineup to keep large banquet buffets looking beautiful all day.","草津ナウリゾートホテル","群馬・草津の大規模な宴会ビュッフェを終日美しく保つため、ラインナップを活用している温泉リゾート。"],
        ["case-aida.webp","Aida, Paris (Michelin one star)","A counter-only fine Japanese restaurant, where Leye Fingertip Tongs sit beside the tweezers on a starred plating line.","「あい田」パリ、ミシュラン一つ星","カウンターのみの高級割烹。ゆびさきトング（Leye Fingertip Tongs）が、星付きの盛り付けラインでピンセットの隣に並ぶ。"]]
 },
 voices:{
  eyebrow:["VOICES","VOICES"],
  title:["In their words.","利用者の声"],
  lead:["Used not only to raise the value of the meal, but to shape the atmosphere of the space.","食事の提供価値を高めるだけでなく、雰囲気や空間づくりにも活用されています。"],
  small:["Voices from hotels and restaurants in Japan, translated from Japanese.","日本のホテル・飲食店のお客様の声（日本語から翻訳）"],
  items:[["“Our breakfast buffet is short-staffed. With these tongs, the tables stay cleaner, so we can focus on serving food.”","Hotel industry professional","「朝のビュッフェはスタッフが足りない状況です。このトングならテーブル周りが汚れにくく、料理配膳に注力できます。」","ホテル業界関係者の方"],
         ["“The simple design fits our bar perfectly. We serve them to guests with salads.”","Wine bar manager","「デザインがシンプルでお店の雰囲気にピッタリ。サラダと一緒にお客様へ提供しています。」","ワインバー店長"],
         ["“We've used them for 12 years. They go through the dishwasher constantly, yet they still feel as good as the day we started.”","Restaurant manager","「もう12年使っています。食洗機にもガンガン入れてますが、使い始めと変わらない使い心地がすごいですね。」","飲食店店長"],
         ["“We used the tongs to share a large platter. They pick up a good amount at once, so serving was quick and neat.”","Dining guest","「大皿料理の取り分けにトングを使いました。一度にまとまった量をつかむことができるので取り分けに時間がかからず、きれいに取り分けできたのがよかったです。」","お食事されたお客様"]]
 },
 collection:{
  title:["One collection, every service.","ひとつのコレクションで、|あらゆるサービスを。"],
  body:["Six stainless forms in one consistent finish, chosen to match every dish and every kind of service.","6種類のステンレス形状を統一した仕上げで。料理やサービスに合わせて選べます。"]
 },
 order:{
  eyebrow:["FOR BUSINESS","FOR BUSINESS"],
  title:["Two ways to order.","2つの|ご注文方法"],
  ways:[["New to AUX?","Tell us about your property and the quantities you need, and we'll send you a quote with trade pricing.","quote","初めてのお取引の方","施設の内容と必要な数量をお知らせください。業者用の価格でお見積もりをお送りします。"],
        ["Already working with us?","Use the trade code we've issued to you at checkout, and your trade pricing is applied automatically.","shop","すでにお取引のある方","お渡ししている専用コードを購入画面で入力すると、業者用の価格が自動で適用されます。"]],
  specsLabel:["Specifications","仕様"],
  specs:[["Finish: Hairline","仕上げ：ヘアライン"],["Commercial dishwasher safe","業務用食洗機対応"],["Made in Tsubame-Sanjo, Japan","日本・燕三条製"]],
  faqLabel:["FAQ","よくある質問"],
  faq:[["Do you publish trade pricing?","No. Please request a quote, and we'll send pricing for your quantities.","業者向けの価格表はありますか？","掲載していません。数量に合わせてお見積もりをお送りします。"],
       ["How do I use my trade code?","Add products to your cart and enter the code at checkout.","専用コードはどう使いますか？","商品をカートに入れ、購入画面でコードを入力してください。"],
       ["Can I order small quantities?","Yes, from trial quantities to large orders for multiple properties.","少量でも注文できますか？","お試しから複数施設向けの大量注文まで承ります。"],
       ["Can I try before ordering?","Yes, request samples below.","試してから決められますか？","下のボタンからサンプルをご請求ください。"]]
 },
 close:{
  photo:"fingertip-2.webp",
  title:["Bring Leye to your table.","あなたのテーブルにも、|Leyeを。"],
  small:["Less effort. Yet elegant.","Less effort. Yet elegant."]
 }
};
