export type Business={slug:string;name:string;category:string;city:string;province:string;verified:boolean;tier:string;rating:number;description:string;whatsapp:string;phone:string;catalogue:{name:string;price:number}[]};
export const businesses:Business[]=[
{slug:"mzansi-foods",name:"Mzansi Foods",category:"Food",city:"Johannesburg",province:"Gauteng",verified:true,tier:"Premium",rating:4.9,description:"Premium South African restaurant and catering. Taste home, wherever you are.",whatsapp:"27110000001",phone:"+27110000001",catalogue:[{name:"Signature Platter",price:249},{name:"Catering for 50",price:4999},{name:"Private Dining",price:1200}]},
{slug:"golden-thread-fashion",name:"Golden Thread Fashion",category:"Fashion",city:"Johannesburg",province:"Gauteng",verified:true,tier:"Business",rating:4.8,description:"Luxury African fashion, custom garments and ready-to-wear.",whatsapp:"27110000002",phone:"+27110000002",catalogue:[{name:"Custom Dress",price:1800},{name:"Premium Suit",price:3500}]},
{slug:"ubuntu-tech",name:"Ubuntu Tech Solutions",category:"Tech",city:"Pretoria",province:"Gauteng",verified:true,tier:"Business",rating:4.7,description:"Websites, apps and IT support for growing African businesses.",whatsapp:"27110000003",phone:"+27110000003",catalogue:[{name:"Business Website",price:8500},{name:"Monthly IT Support",price:1999}]},
{slug:"safari-royal-travel",name:"Safari Royal Travel",category:"Travel",city:"Cape Town",province:"Western Cape",verified:false,tier:"Free",rating:4.6,description:"Luxury safaris and African travel experiences.",whatsapp:"27210000004",phone:"+27210000004",catalogue:[{name:"Kruger 3-Day Safari",price:12999}]},
{slug:"kasi-fitness",name:"Kasi Fitness Club",category:"Sport",city:"Soweto",province:"Gauteng",verified:true,tier:"Business",rating:4.9,description:"Community gym, personal training and wellness.",whatsapp:"27110000005",phone:"+27110000005",catalogue:[{name:"Monthly Membership",price:399},{name:"Personal Training",price:350}]},
{slug:"royal-properties",name:"Royal Properties",category:"Property",city:"Durban",province:"KwaZulu-Natal",verified:true,tier:"Premium",rating:4.8,description:"Premium homes, rentals and investment property.",whatsapp:"27310000006",phone:"+27310000006",catalogue:[{name:"Property Valuation",price:0},{name:"Rental Listing",price:8500}]},
];
export const videos=[
{id:"v1",title:"Invest in Africa: The Opportunity",creator:"Africa Stream Business",category:"Business",type:"long",views:"128K",businessSlug:"ubuntu-tech"},
{id:"v2",title:"African Music Live Session",creator:"Stream Music",category:"Music",type:"short",views:"342K",businessSlug:null},
{id:"v3",title:"Mzansi Foods Signature Platter",creator:"Mzansi Foods",category:"Food",type:"short",views:"89K",businessSlug:"mzansi-foods"},
{id:"v4",title:"Discover Africa: Cape to Cairo",creator:"Stream TV",category:"Travel",type:"long",views:"210K",businessSlug:"safari-royal-travel"},
{id:"v5",title:"SME Success Stories Ep.1",creator:"Africa Stream",category:"Business",type:"long",views:"76K",businessSlug:"golden-thread-fashion"},
{id:"v6",title:"Golden Thread New Collection",creator:"Golden Thread Fashion",category:"Fashion",type:"short",views:"54K",businessSlug:"golden-thread-fashion"},
];
export const categories=["All","Business","Music","Food","Fashion","Tech","Travel","Sport","Property","Entertainment","Education"];
