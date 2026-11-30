export const dishes = [
{id:1,name:"Creamy Mushroom Soup",category:"Starters",description:"Wild mushrooms, slow-simmered cream and fresh herbs.",price:350,image:"photo-1547592180-85f173990554"},
{id:2,name:"Garlic Butter Prawns",category:"Starters",description:"Pan-seared prawns with garlic, lemon and parsley.",price:650,image:"photo-1625944525533-473f1a3d54e7"},
{id:3,name:"Grilled Ribeye Steak",category:"Main Course",description:"Char-grilled steak, seasonal vegetables and pepper jus.",price:1850,image:"photo-1544025162-d76694265947"},
{id:4,name:"Herb Roasted Chicken",category:"Main Course",description:"Tender roasted chicken with garden herbs.",price:950,image:"photo-1532550907401-a500c9a57435"},
{id:5,name:"Creamy Alfredo Pasta",category:"Main Course",description:"Silky parmesan sauce, fettuccine and cracked pepper.",price:750,image:"photo-1473093295043-cdd812d0e601"},
{id:6,name:"Chocolate Lava Cake",category:"Desserts",description:"Warm chocolate cake with a molten centre.",price:450,image:"photo-1606313564200-e75d5e30476c"},
{id:7,name:"Classic Cheesecake",category:"Desserts",description:"Baked vanilla cheesecake with berry compote.",price:400,image:"photo-1578985545062-69928b1d9587"},
{id:8,name:"Fresh Lime Mojito",category:"Beverages",description:"Fresh lime, mint and sparkling soda.",price:280,image:"photo-1513558161293-cdaf765edfd4"}];
export const gallery=[{src:"photo-1414235077428-338989a2e8c0",alt:"Elegant fine dining table"},{src:"photo-1517248135467-4c7edcad34c4",alt:"Warm restaurant interior"},{src:"photo-1546549032-9571cd6b27df",alt:"Beautifully plated food"},{src:"photo-1559339352-11d035aa65de",alt:"Restaurant dining room"},{src:"photo-1547592180-85f173990554",alt:"Freshly prepared starter"},{src:"photo-1515003197210-e0cd7184f8b5",alt:"Chef prepared cuisine"}];
export const img=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
export const whatsapp=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"8801XXXXXXXXX";
