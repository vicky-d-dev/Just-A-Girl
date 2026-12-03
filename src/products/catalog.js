import image1 from '../assets/glow-room/skin1.jpg';
import image2 from '../assets/glow-room/skin2.jpg';
import image3 from '../assets/glow-room/skin3.jpg';
import image4 from '../assets/glow-room/skin4.jpg';
import image5 from '../assets/glow-room/skin5.jpg';

import image6 from '../assets/glow-room/skin6.jpg';
import image7 from '../assets/glow-room/skin7.webp';
import image8 from '../assets/glow-room/skin8.jpg';
import image9 from '../assets/glow-room/skin9.jpg';
import image10 from '../assets/glow-room/skin10.jpg';
import image11 from '../assets/glow-room/skin11.webp';
import image12 from '../assets/glow-room/skin12.jpg';
import image13 from '../assets/glow-room/skin13.jpeg';
import image14 from '../assets/glow-room/skin14.jpg';
import image15 from '../assets/glow-room/skin15.webp';
import image16 from '../assets/glow-room/skin16.jpg';
import image17 from '../assets/accessories/brac1.jpg'
import image18 from '../assets/accessories/brac2.jpg';
import image19 from '../assets/accessories/brac3.jpg';
import image20 from '../assets/accessories/brac4.jpg';
import image21 from '../assets/accessories/brac5.jpg';
import image22 from '../assets/accessories/brac6.jpg';
import image23 from '../assets/accessories/brac7.jpg';
import image24 from '../assets/accessories/clip1.jpg';
import image25 from '../assets/accessories/clip2.jpg';
import image26 from '../assets/accessories/ear1.jpg';
import image27 from '../assets/accessories/clip3.jpg';
import image28 from '../assets/accessories/neck1.jpg';
import image29 from '../assets/accessories/neck2.jpg';
import image30 from '../assets/accessories/neck3.jpg';
import image31 from '../assets/accessories/ear2.jpg';
import image32 from '../assets/accessories/neck4.jpg';
import image33 from '../assets/accessories/clip4.jpg';
import image34 from '../assets/accessories/clip5.jpg';
import image35 from '../assets/accessories/ear3.jpg';
import image36 from '../assets/accessories/ear4.jpg';
import image37 from '../assets/accessories/eye1.jpg';
import image38 from '../assets/accessories/neck5.jpg';
import image39 from '../assets/accessories/neck6.jpg';
import image41 from '../assets/accessories/neck7.jpg';
import image40 from '../assets/accessories/ear5.jpg';
import image42 from '../assets/accessories/clip6.jpg';
import image43 from '../assets/accessories/clip7.jpg';
import image44 from '../assets/accessories/glass1.jpg';
import image45 from '../assets/accessories/glass2.jpg';
import image46 from '../assets/accessories/glass3.jpg';
import image47 from '../assets/accessories/tie4.jpg';
import image48 from '../assets/accessories/tie2.jpg';
import image49 from '../assets/accessories/scarf1.jpg';
import image50 from '../assets/accessories/scarf2.jpg';
import image51 from '../assets/accessories/clip8.jpg';
import image52 from '../assets/accessories/glass4.jpg';
import image53 from '../assets/accessories/scarf3.avif';
import image54 from '../assets/accessories/glass5.jpg';
import image55 from '../assets/accessories/scarf5.avif';
import image56 from '../assets/accessories/scarf6.avif';
import image57 from '../assets/fashion/bag1.jpg';
import image58 from '../assets/fashion/bag2.jpg';
import image59 from '../assets/fashion/bag3.jpg';
import image60 from '../assets/fashion/heels1.jpg';
import image61 from '../assets/fashion/heels2.jpg';
import image62 from '../assets/fashion/heels3.jpg';
import image63 from '../assets/fashion/heels4.jpg';
import image64 from '../assets/fashion/bag4.jpg';
import image65 from '../assets/fashion/bag5.jpg';
import image66 from '../assets/fashion/bag6.jpg';
import image67 from '../assets/fashion/heels5.jpg';
import image68 from '../assets/fashion/heels6.jpg';
import image69 from '../assets/fashion/heels7.jpg';
import image70 from '../assets/fashion/bag7.jpg';
import image71 from '../assets/fashion/heels8.jpg';
import image72 from '../assets/girly-decor/2in1_Pray_for_surf_frame.jpg';
import image73 from '../assets/girly-decor/deco1.jpg';
import image74 from '../assets/girly-decor/Girl power frame set.avif';
import image75 from '../assets/girly-decor/green_wall_leaves_deco.webp';
import image76 from '../assets/girly-decor/Macramwallhanger.jpeg';
import image77 from '../assets/girly-decor/Mushroomframeset .webp';
import image78 from '../assets/girly-decor/60cm_Mirror.jpg';

const products = [
  // D'Glow Rooms
  {
    id: 1,
    image: image1,
    name: "Anua Niacinamide 10% + TXA 4% Serum",
    category: "D'Glow Rooms",
    description: "Brightens complexion and fades dark spots with niacinamide and tranexamic acid. Reveal radiant, even-toned skin daily.",
    price: "18,000.00",
    buttonText: "Add to cart",
  },
  {
    id: 2,
    image: image2,
    name: "LA Roche Posay 400 Invisible Fluid SPF50+",
    category: "D'Glow Rooms",
    description: "Ultra-light sunscreen with high SPF protection that leaves no white cast. Perfect daily defense for all skin types.",
    price: "36,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 3,
    image: image3,
    name: "Skin Aqua Sunscreen",
    category: "D'Glow Rooms",
    description: "Hydrating sunscreen that protects and nourishes skin. Keeps your skin soft and shielded all day.",
    price: "18,000",
    buttonText: "Add to cart",
  },
  {
    id: 4,
    image: image4,
    name: "Isitree Green-tea Serum",
    category: "D'Glow Rooms",
    description: "Soothes and calms sensitive skin with antioxidant-rich green tea extract. Refreshes and hydrates deeply.",
    price: "20,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 5,
    image: image5,
    name: "Anua Heartleaf Soothing Tone",
    category: "D'Glow Rooms",
    description: "Gentle toner that hydrates and refreshes skin. Enriched with Heartleaf extract for a calming effect.",
    price: "24,000",
    buttonText: "Add to cart",
  },
  {
    id: 6,
    image: image6,
    name: "Abib-Heartleaf Spot Pad",
    category: "D'Glow Rooms",
    description: "Spot treatment pads infused with Heartleaf extract to calm blemishes. Targets irritation while soothing skin.",
    price: "32,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 7,
    image: image7,
    name: "Face fact Niacinamide Serum",
    category: "D'Glow Rooms",
    description: "Brightening serum with niacinamide to improve texture and minimize pores. Smooths skin for a flawless look.",
    price: "4,500",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 8,
    image: image8,
    name: "Anua Quercitinol Deep Pores Cleansing Foam",
    category: "D'Glow Rooms",
    description: "Deep-cleansing foam that clears pores and removes impurities. Leaves skin fresh and purified.",
    price: "19,000",
    buttonText: "Add to cart",
     topSelling: true,
     hotSearch: true,
  },
  {
    id: 9,
    image: image9,
    name: "Good-Molecule Correcting Serum",
    category: "D'Glow Rooms",
    description: "Powerful serum that corrects uneven tone and texture. Helps brighten and renew skin.",
    price: "18,500",
    buttonText: "Add to cart",
  },
  {
    id: 10,
    image: image10,
    name: "Tretinoin Gel",
    category: "D'Glow Rooms",
    description: "Effective gel for acne and anti-aging. Promotes clearer, smoother skin with regular use.",
    price: "8,500",
    buttonText: "Add to cart",
  },
  {
    id: 11,
    image: image11,
    name: "Face Fact Salicylic Serum",
    category: "D'Glow Rooms",
    description: "Targets blemishes with salicylic acid for clearer skin. Reduces oil and smooths texture.",
    price: "4,500",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 12,
    image: image12,
    name: "Abib Heartleaf Teca Capsule Serum",
    category: "D'Glow Rooms",
    description: "Capsule serum enriched with Heartleaf to soothe and hydrate. Ideal for sensitive skin.",
    price: "33,000",
    buttonText: "Add to cart",
  },
  {
    id: 13,
    image: image13,
    name: "Eos 24hrs Strawberry Lotion",
    category: "D'Glow Rooms",
    description: "Light strawberry-scented lotion that hydrates all day. Leaves skin soft and glowing.",
    price: "26,000",
    buttonText: "Add to cart",
  },
  {
    id: 14,
    image: image14,
    name: "Ceramide Blemish Gel-Moisturizer",
    category: "D'Glow Rooms",
    description: "Gel moisturizer that calms blemishes and strengthens skin barrier. Lightweight and soothing.",
    price: "9,500",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 15,
    image: image15,
    name: "Acwell Licorice Ph-Balancing Toner",
    category: "D'Glow Rooms",
    description: "Balances skin pH and brightens with licorice extract. Leaves skin fresh and radiant.",
    price: "19,000",
    buttonText: "Add to cart",
  },
  {
    id: 16,
    image: image16,
    name: "Mixsion Centella Asiatica Toner",
    category: "D'Glow Rooms",
    description: "Calming toner infused with Centella to soothe redness and hydrate. Perfect for sensitive skin.",
    price: "20,000",
    buttonText: "Add to cart",
    
  },

  // Accessory Vault
  {
    id: 17,
    image: image17,
    name: "Charm Cuddle",
    category: "Accessory Vault",
    description: "Delicate bracelet with subtle sparkle. Perfect for everyday elegance.",
    price: "5,000",
    buttonText: "Add to cart",
  },
  {
    id: 18,
    image: image18,
    name: "Pearl Hug",
    category: "Accessory Vault",
    description: "Classic pearl accessory offering timeless elegance. A must-have staple.",
    price: "5,000",
    buttonText: "Add to cart",
    
  },
  {
    id: 19,
    image: image19,
    name: "Dainty Glint",
    category: "Accessory Vault",
    description: "Light and shiny piece that adds subtle glam to any outfit. Delicate and charming.",
    price: "7,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 20,
    image: image20,
    name: "Rose Wrap",
    category: "Accessory Vault",
    description: "Romantic rose-inspired wrap bracelet for feminine flair. Adds a soft touch.",
    price: "10,000",
    buttonText: "Add to cart",
  },
  {
    id: 21,
    image: image21,
    name: "Luxe Link",
    category: "Accessory Vault",
    description: "Elegant chain bracelet with luxe finish. Ideal for layering or solo wear.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 22,
    image: image22,
    name: "Glow Chain",
    category: "Accessory Vault",
    description: "Shiny chain necklace adding subtle glow to any look. Sleek and modern.",
    price: "12,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 23,
    image: image23,
    name: "ROSE Wrap",
    category: "Accessory Vault",
    description: "Stylish rose-inspired wrap that complements any outfit. Feminine and trendy.",
    price: "7,500",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 24,
    image: image24,
    name: "Petal Pin",
    category: "Accessory Vault",
    description: "Pretty floral hairpin for a soft, romantic touch. Easy to wear every day.",
    price: "6,000",
    buttonText: "Add to cart",
  },
  {
    id: 25,
    image: image25,
    name: "Glossy Grip",
    category: "Accessory Vault",
    description: "Sleek hair clip with a glossy finish. Holds hair stylishly and comfortably.",
    price: "5,000",
    buttonText: "Add to cart",
  },
  {
    id: 26,
    image: image26,
    name: "Twinkle Studs",
    category: "Accessory Vault",
    description: "Sparkling stud earrings for a subtle shine. Perfect for day or night.",
    price: "6,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 27,
    image: image27,
    name: "Twinkle Tuck",
    category: "Accessory Vault",
    description: "Chic hair tuck clip with a touch of sparkle. Adds elegance effortlessly.",
    price: "8,000",
    buttonText: "Add to cart",
  },
  {
    id: 28,
    image: image28,
    name: "Gloss Drop",
    category: "Accessory Vault",
    description: "Shiny pendant necklace with sleek design. A modern accessory for any look.",
    price: "10,000",
    buttonText: "Add to cart",
     topSelling: true,
     hotSearch: true,
  },
  {
    id: 29,
    image: image29,
    name: "Whisper Chain",
    category: "Accessory Vault",
    description: "Delicate chain necklace with a soft glow. Perfect for layering or solo wear.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 30,
    image: image30,
    name: "Charm Drip",
    category: "Accessory Vault",
    description: "Elegant charm necklace with a trendy drip design. Makes a stylish statement.",
    price: "25,000",
    buttonText: "Add to cart",
  },
  {
    id: 31,
    image: image31,
    name: "Velvet Drop",
    category: "Accessory Vault",
    description: "Soft velvet-textured drop earrings for a luxurious feel. Adds subtle glam.",
    price: "7,000",
    buttonText: "Add to cart",
  },
  {
    id: 32,
    image: image32,
    name: "Sugar Drop",
    category: "Accessory Vault",
    description: "Sparkling drop earrings with a sweet design. Perfect for special occasions.",
    price: "36,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 33,
    image: image33,
    name: "Velvet Clip",
    category: "Accessory Vault",
    description: "Velvet-textured hair clip for a soft and elegant hold. Stylish and comfy.",
    price: "3,000",
    buttonText: "Add to cart",
  },
  {
    id: 34,
    image: image34,
    name: "Heartbite Clip",
    category: "Accessory Vault",
    description: "Cute heart-shaped clip with a trendy vibe. Adds charm to any hairstyle.",
    price: "10,000",
    buttonText: "Add to cart",
  },
  {
    id: 35,
    image: image35,
    name: "Drop Flicks",
    category: "Accessory Vault",
    description: "Lightweight drop earrings with subtle movement. Perfect for everyday glam.",
    price: "8,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 36,
    image: image36,
    name: "Charm Twist",
    category: "Accessory Vault",
    description: "Twisted charm bracelet for a stylish, modern look. Easy to pair with other pieces.",
    price: "6,000",
    buttonText: "Add to cart",
  },
  {
    id: 37,
    image: image37,
    name: "Spec 1.0",
    category: "Accessory Vault",
    description: "Trendy glasses with sleek frames. Perfect for everyday wear with style.",
    price: "5,000",
    buttonText: "Add to cart",
  },
  {
    id: 38,
    image: image38,
    name: "Love Twist",
    category: "Accessory Vault",
    description: "Elegant twisted necklace symbolizing love. A perfect gift or treat.",
    price: "12,000",
    buttonText: "Add to cart",
  },
  {
    id: 39,
    image: image39,
    name: "Locked Heart",
    category: "Accessory Vault",
    description: "Heart-shaped necklace with a lock design. Romantic and stylish accessory.",
    price: "20,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 40,
    image: image40,
    name: "Mini Heart",
    category: "Accessory Vault",
    description: "Small and sweet heart earrings. Adds a gentle touch to your look.",
    price: "4,500",
    buttonText: "Add to cart",
  },
  {
    id: 41,
    image: image41,
    name: "Heartstring Halo",
    category: "Accessory Vault",
    description: "Delicate halo necklace with heart details. Feminine and elegant.",
    price: "8,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 42,
    image: image42,
    name: "Pearl 2in1",
    category: "Accessory Vault",
    description: "Versatile pearl accessory that can be worn multiple ways. Classic and chic.",
    price: "6,000",
    buttonText: "Add to cart",
  },
  {
    id: 43,
    image: image43,
    name: "Twinkle Pearl",
    category: "Accessory Vault",
    description: "Sparkling pearl necklace with a touch of shimmer. Perfect for special moments.",
    price: "12,000",
    buttonText: "Add to cart",
  },
  {
    id: 44,
    image: image44,
    name: "Crystal Vision",
    category: "Accessory Vault",
    description: "Clear crystal frame glasses adding a touch of elegance. Trendy and bold.",
    price: "15,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 45,
    image: image45,
    name: "Blue Vision",
    category: "Accessory Vault",
    description: "Blue-tinted glasses for a cool and stylish look. Perfect for sunny days.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 46,
    image: image46,
    name: "Red Vision",
    category: "Accessory Vault",
    description: "Bold red frames to make a fashion statement. Eye-catching and trendy.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 47,
    image: image47,
    name: "Tie Charm 1",
    category: "Accessory Vault",
    description: "Stylish tie clip with elegant charm details. Perfect for a polished look.",
    price: "5,000",
    buttonText: "Add to cart",
  },
  {
    id: 48,
    image: image48,
    name: "Tie Charm 2",
    category: "Accessory Vault",
    description: "Sleek tie clip that adds sophistication to any outfit. Minimal and modern.",
    price: "5,000",
    buttonText: "Add to cart",
  },
  {
    id: 49,
    image: image49,
    name: "Silk Scarf 1",
    category: "Accessory Vault",
    description: "Soft silk scarf with delicate patterns. Adds luxury to your ensemble.",
    price: "8,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 50,
    image: image50,
    name: "Silk Scarf 2",
    category: "Accessory Vault",
    description: "Elegant silk scarf perfect for all seasons. Lightweight and stylish.",
    price: "8,000",
    buttonText: "Add to cart",
  },
  {
    id: 51,
    image: image51,
    name: "Velvet Clip 2",
    category: "Accessory Vault",
    description: "Velvet-textured hair clip for chic hold and style. Soft and trendy.",
    price: "4,000",
    buttonText: "Add to cart",
  },
  {
    id: 52,
    image: image52,
    name: "Clear Vision",
    category: "Accessory Vault",
    description: "Clear frame glasses with a modern look. Everyday wear with style.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 53,
    image: image53,
    name: "Scarf Floral",
    category: "Accessory Vault",
    description: "Floral-patterned scarf for feminine flair. Soft and pretty accessory.",
    price: "9,000",
    buttonText: "Add to cart",
  },
  {
    id: 54,
    image: image54,
    name: "Crystal Clear Vision",
    category: "Accessory Vault",
    description: "Clear crystal glasses for an elegant and bold look. Stylish and sleek.",
    price: "20,000",
    buttonText: "Add to cart",
  },
  {
    id: 55,
    image: image55,
    name: "Silky Soft Scarf",
    category: "Accessory Vault",
    description: "Luxurious scarf with silky texture. Adds elegance to any outfit.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 56,
    image: image56,
    name: "Soft Shine Scarf",
    category: "Accessory Vault",
    description: "Soft scarf with a subtle shine. Perfect to brighten any look.",
    price: "13,000",
    buttonText: "Add to cart",
  },

  // Fashion Lounge
  {
    id: 57,
    image: image57,
    name: "Bella Bag",
    category: "Fashion Lounge",
    description: "Sleek and spacious bag for everyday essentials. Stylish and functional.",
    price: "45,000",
    buttonText: "Add to cart",
  },
  {
    id: 58,
    image: image58,
    name: "Cherry Tote Set",
    category: "Fashion Lounge",
    description: "Vibrant cherry-silver bag   + royal blue heelsfor a pop of color. Perfect for any outfit.",
    price: "50,000",
    buttonText: "Add to cart",
  },
  {
    id: 59,
    image: image59,
    name: "Grace Satchel",
    category: "Fashion Lounge",
    description: "Classic satchel with elegant design. A versatile addition to your collection.",
    price: "55,000",
    buttonText: "Add to cart",
  },
  {
    id: 60,
    image: image60,
    name: "Rose Heels",
    category: "Fashion Lounge",
    description: "Chic rose heels that add a touch of elegance to any outfit. Comfortable and stylish for all-day wear.", // Updated description to match the product's modified name
    price: "65,000",
    buttonText: "Add to cart",
  },
  {
    id: 61,
    image: image61,
    name: "Classic Choco Heels",
    category: "Fashion Lounge",
    description: "Timeless choco heels that match any outfit. Elegant and comfortable.",
    price: "70,000",
    buttonText: "Add to cart",
     topSelling: true,
     hotSearch: true,
  },
  {
    id: 62,
    image: image62,
    name: "Black Panther Heels",
    category: "Fashion Lounge",
    description: "Bold black heels with a sleek finish. Perfect for confident steps.",
    price: "60,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 63,
    image: image63,
    name: "Strappy Silver Heels",
    category: "Fashion Lounge",
    description: "Glamorous Silver strappy heels for special occasions. Sparkle and shine.",
    price: "80,000",
    buttonText: "Add to cart",
  },
  {
    id: 64,
    image: image64,
    name: "Royal Majesty Bag",
    category: "Fashion Lounge",
    description: " Luxurious royal  handbag that exudes elegance. Perfect for any vip occasion.",
    price: "48,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 65,
    image: image65,
    name: "Velvet Clutch",
    category: "Fashion Lounge",
    description: "Soft velvet clutch leather perfect for offial evenings meetings. Chic and compact.",
    price: "35,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },
  {
    id: 66,
    image: image66,
    name: "Pyramid Bag",
    category: "Fashion Lounge",
    description: "Sophisticated handbag for everyday elegance. Durable and stylish.",
    price: "60,000",
    buttonText: "Add to cart",
  },
  {
    id: 67,
    image: image67,
    name: "Ruby Flats",
    category: "Fashion Lounge",
    description: "Vibrant flats to turn heads. Comfortable and stylish for all-day wear.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 68,
    image: image68,
    name: "Peach Heels",
    category: "Fashion Lounge",
    description: "Soft peach-colored heels for feminine charm. Light and elegant.",
    price: "50,000",
    buttonText: "Add to cart",
  },
  {
    id: 69,
    image: image69,
    name: "Champagne Heels",
    category: "Fashion Lounge",
    description: "Sparkling champagne heels for festive vibes. Perfect for special nights.",
    price: "85,000",
    buttonText: "Add to cart",
  },
  {
    id: 70,
    image: image70,
    name: "Taupe Bag Set",
    category: "Fashion Lounge",
    description: "Neutral taupe handbag set for versatile styling. Includes matching heels.",
    price: "55,000",
    buttonText: "Add to cart",
  },
  {
    id: 71,
    image: image71,
    name: "Confidentee Heels",
    category: "Fashion Lounge",
    description: " Elegant heels that boost your confidence. Perfect for any occasion.",
    price: "45,000",
    buttonText: "Add to cart",
    hotSearch: true,
  },

  // Girly Heaven (Room Décor)
  {
    id: 72,
    image: image72,
    name: "Pray for Surf Frame",
    category: "Girly Heaven",
    description: "Inspirational frame with coastal vibes. Adds positivity to your space.",
    price: "15,000",
    buttonText: "Add to cart",
  },
  {
    id: 73,
    image: image73,
    name: "Pastel Art Deco",
    category: "Girly Heaven",
    description: "Soft pastel wall art for a calming room aesthetic. Feminine and soothing.",
    price: "18,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
  {
    id: 74,
    image: image74,
    name: "Girl Power Frame Set",
    category: "Girly Heaven",
    description: "Empowering framed prints for a bold feminine statement. Perfect for your space.",
    price: "25,000",
    buttonText: "Add to cart",
  },
  {
    id: 75,
    image: image75,
    name: "Green Leaf Wall Art",
    category: "Girly Heaven",
    description: "Lush green leaves print to add fresh vibes. Natural and vibrant décor.",
    price: "20,000",
    buttonText: "Add to cart",
  },
  {
    id: 76,
    image: image76,
    name: "Macrame Wall Hanger",
    category: "Girly Heaven",
    description: "Handwoven macrame adding cozy boho vibes. Perfect for warm, textured walls.",
    price: "12,000",
    buttonText: "Add to cart",
  },
  {
    id: 77,
    image: image77,
    name: "Mushroom Frame Set",
    category: "Girly Heaven",
    description: "Cute mushroom-themed prints for whimsical charm. Adds playful energy to rooms.",
    price: "18,000",
    buttonText: "Add to cart",
  },
  {
    id: 78,
    image: image78,
    name: "60cm Standing Mirror",
    category: "Girly Heaven",
    description: "Elegant full-length mirror brightens and opens any space. Chic addition for girly vibes.",
    price: "35,000",
    buttonText: "Add to cart",
     topSelling: true,
  },
];

export default products;





