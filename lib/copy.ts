// Product copy from Preston's "Online Products" document (Dec 2026).
// Overrides the Shopify description for display only; prices and checkout still come from Shopify.
// null ingredients = left blank in the document (or awaiting confirmation), so the page shows "ask us".

export type Copy = {
  title?: string;
  description: string;
  ingredients?: string | null;
  allergens?: string;
  size?: string;
};

const HANDCRAFTED = "Handcrafted in small batches in Burlingame, California.";
const VEGAN = "Vegan-friendly and handcrafted in small batches in Burlingame, California.";
const FACILITY = "Made in a facility that also processes milk, eggs, peanuts, tree nuts and wheat.";
const DARK63 = "63% bittersweet chocolate (cacao beans, pure cane sugar, cocoa butter, soy lecithin, vanilla beans)";
const MILK = "Milk chocolate (cane sugar, cocoa butter, full cream milk, cacao beans, sunflower lecithin, vanilla beans)";
const BITTER = "Bittersweet chocolate (cacao beans, pure cane sugar, cocoa butter, sunflower lecithin, vanilla beans)";
const MARSHMALLOW = "marshmallow (cane sugar, glucose syrup, invert sugar syrup, honey, gelatin, vanilla beans, corn starch)";

const ROCKY_ROAD: Copy = {
  title: "Chocolate Rocky Road with Almonds",
  description: `An American classic, made the old-fashioned way. We combine our handmade honey marshmallow with freshly roasted almonds and rich chocolate for a delicious contrast of soft, fluffy marshmallow and nutty crunch. Available in creamy milk chocolate or rich dark chocolate. ${HANDCRAFTED}`,
  ingredients: `Dark chocolate: ${BITTER}, ${MARSHMALLOW}, almonds. Milk chocolate: ${MILK}, ${MARSHMALLOW}, almonds.`,
  allergens: `Dark chocolate contains tree nuts (almonds). Milk chocolate contains milk and tree nuts (almonds). Made in a facility that also processes milk, soy, eggs, peanuts, tree nuts and wheat.`,
};

const PECAN: Copy = {
  description: `A classic combination we never tire of. We top pecan pieces with a layer of smooth, creamy caramel and finish them with a coating of our rich chocolate. Sweet, buttery and nutty in every bite. Available in milk or dark chocolate. ${HANDCRAFTED}`,
  ingredients: `${BITTER}, cream, corn syrup, cane sugar, pecans, evaporated milk (milk, dipotassium phosphate, carrageenan, vitamin D3), coconut oil, fleur de sel.`,
  allergens: "Contains milk and tree nuts (pecans). Made in a facility that also makes products containing milk, soy, eggs, peanuts, tree nuts and wheat.",
  size: "2 pieces",
};

export const COPY: Record<string, Copy> = {
  "5x-very-berry": {
    description: `Rich 63% dark chocolate paired with dried raspberries, blueberries, cherries and raisins. A delicious balance of sweet, tart and bittersweet flavors in every bite. ${VEGAN}`,
    ingredients: `${DARK63}, dried raisins, raspberries, blueberries and cherries.`,
    allergens: `Contains soy. ${FACILITY}`,
  },
  "apricot-bliss-chocolate-bar": {
    description: `Our rich 63% dark chocolate paired with sweet, tangy Blenheim apricots. The bright fruit flavors and tender pieces of dried apricot beautifully complement the richness of the dark chocolate. ${HANDCRAFTED}`,
    ingredients: `${DARK63}, dried apricots (apricots, sulfur).`,
    allergens: `Contains soy. ${FACILITY}`,
  },
  "black-sesame-pine-nut": {
    description: `Black sesame seeds, buttery pine nuts and freshly roasted pepitas paired with our rich 63% dark chocolate. A wonderfully nutty combination with a satisfying crunch. ${VEGAN}`,
    ingredients: `${DARK63}, pine nuts, black sesame seeds.`,
    allergens: `Contains soy, sesame and tree nuts (pine nuts). ${FACILITY}`,
  },
  "cherrylicious-delight": {
    title: "Cherrylicious Delight Dark Chocolate Bar",
    description: `We pair organic sour cherries and caramelized almonds with our rich 63% dark chocolate. The tartness of the cherries complements the sweet crunch of the almonds, making this bar a treat for fruit and chocolate lovers alike. ${HANDCRAFTED}`,
    ingredients: `${DARK63}, pure cane sugar, dried sour cherries, almonds, cocoa butter.`,
    allergens: `Contains soy and tree nuts (almonds). ${FACILITY}`,
  },
  "ginger-valencia-delight": {
    title: "Ginger & Valencia Delight Dark Chocolate Bar",
    description: `For those who enjoy a little spice with their chocolate, we combine crystallized ginger and sweet candied Valencia orange peel with our smooth 63% dark chocolate. We love how the warmth of the ginger brings out the bright citrus flavor. ${HANDCRAFTED}`,
    ingredients: `${DARK63}, crystallized ginger, candied orange peel (orange peel, glucose-fructose syrup, sugar).`,
    allergens: `Contains soy. ${FACILITY}`,
  },
  "glazed-cocoa-nib-pomegranate": {
    title: "Glazed Cocoa Nib & Pomegranate Dark Chocolate Bar",
    description: `We bring together the rich flavor and crunch of glazed cocoa nibs with the fruity tartness of pomegranate in our 63% dark chocolate. A delicious contrast of flavors and textures for those who enjoy something a little different. ${HANDCRAFTED}`,
    ingredients: `${DARK63}, cocoa nibs, pure cane sugar, glucose, pomegranate seeds.`,
    allergens: `Contains soy. ${FACILITY}`,
  },
  "glazed-sesame-pecan": {
    title: "Glazed Sesame Pecan Milk Chocolate Bar",
    description: `We glaze our sesame pecans with golden maple syrup and a touch of chile before pairing them with creamy milk chocolate. Sweet, nutty and wonderfully crunchy, with a subtle hint of spice. ${HANDCRAFTED}`,
    ingredients: `${MILK}, pecans, sesame, maple syrup, salt, chile powder.`,
    allergens: "Contains milk, sesame and tree nuts (pecans). Made in a facility that also processes soy, eggs, peanuts, tree nuts and wheat.",
  },
  "tropical-milk-chocolate-bar": {
    description: `We pair our creamy milk chocolate with maple-glazed macadamia nuts and sweet pineapple for a taste of the tropics. The buttery crunch of the macadamias complements the bright, fruity sweetness of the pineapple. ${HANDCRAFTED}`,
    ingredients: `${MILK}, maple syrup, macadamia nuts, pineapple.`,
    allergens: "Contains milk and tree nuts (macadamia nuts). Made in a facility that also processes soy, eggs, peanuts, tree nuts and wheat.",
  },
  "all-natural-dark-chocolate-bar-collection": {
    title: "Chocolate Bar Collection",
    description: `Can't decide on just one? Enjoy our chocolate bars in one delicious collection. From rich dark chocolate with sweet and tangy fruits to creamy milk chocolate with glazed nuts and a touch of spice, this assortment is a wonderful way to discover our signature flavor combinations. Perfect for gifting, sharing or finding your new favorite. ${HANDCRAFTED}`,
  },
  "viral-dubai-bar": {
    title: "Dubai Pistachio Chocolate Bar",
    description: `Our version of the popular Dubai chocolate bar features rich bittersweet chocolate filled with a smooth pistachio and white chocolate cream, complemented by the delicate crunch of kataifi pastry. A little taste of Dubai, made right here at Preston's. ${HANDCRAFTED}`,
    ingredients: "Bittersweet chocolate 65% cacao (cacao beans, cane sugar, cocoa butter, sunflower lecithin, vanilla beans), pistachios, powdered sugar, kataifi (wheat flour), white chocolate.",
    allergens: "Contains milk, tree nuts (pistachios) and wheat. Made in a facility that also makes products containing milk, soy, eggs, peanuts, tree nuts and wheat.",
    size: "2 bars, 2.5 oz (72 g)",
  },
  "smore-bar-with-milk-chocolate": {
    title: "Milk Chocolate S'more Bar",
    description: `A campfire classic with a Preston's touch. We bring together soft, fluffy marshmallow and crunchy graham crackers, all coated in smooth milk chocolate. All the familiar flavors of a traditional s'more, no campfire needed. ${HANDCRAFTED}`,
    ingredients: "Semisweet chocolate (chocolate liquor, sugar, cocoa butter, butter oil, sunflower emulsifier), pure vanilla, graham crackers, sugar, corn syrup, honey, invert sugar, gelatin.",
    allergens: `Contains milk. ${FACILITY}`,
  },
  honeycomb: {
    description: `A Preston's favorite since 1946. We still make our honeycomb the old-fashioned way, using our original recipe. With its light, airy crunch and rich molasses flavor, each piece is coated in bittersweet or silky milk chocolate for a sweet tradition enjoyed by generations. ${HANDCRAFTED}`,
    ingredients:
      "Dark: bittersweet chocolate (cane sugar, cocoa butter, sunflower lecithin, vanilla beans), cane sugar, corn syrup, water. Contains 2% or less of: bicarbonate of soda, powdered sugar, natural flavors, salt. Milk: milk chocolate (cane sugar, cocoa butter, full cream milk, cacao beans), cane sugar, corn syrup, molasses, powdered sugar. Contains 2% or less of bicarbonate of soda.",
    allergens: "Contains milk and soy. Made in a facility that also processes milk, soy, eggs, peanuts, tree nuts and wheat.",
  },
  "milk-chocolate-almond-toffee": {
    description: `Our classic chocolate butter crunch features rich, buttery toffee coated in silky milk chocolate and covered with almonds. A delicious combination of caramelized sweetness, creamy chocolate and a satisfying crunch. ${HANDCRAFTED}`,
    // TODO(Preston's): the document's list was the Peanut Brittle's (confirmed by text); real toffee ingredients still needed
    ingredients: null,
    allergens: "Made in a facility that also processes milk, soy, eggs, peanuts, tree nuts and wheat.",
  },
  "peanut-brittle": {
    description: `We still make our peanut brittle the old-fashioned way, using Preston's original copper candy-making pots. Golden, buttery and filled with peanuts, our brittle has that unmistakable crunch that makes this timeless candy a favorite across generations. ${HANDCRAFTED}`,
    ingredients: "Roasted peanuts, butter, sugar, glucose, Himalayan salt, baking soda.",
    allergens: FACILITY,
  },
  "vegan-brittle": {
    description: `Our take on brittle for dark chocolate lovers. We pair freshly roasted pepitas, pine nuts and sesame seeds with rich 63% dark chocolate for a wonderfully nutty flavor and just the right amount of crunch. ${VEGAN}`,
    ingredients: "Vegan dark chocolate (63% unsweetened cocoa, sugar, sunflower lecithin, vanilla), pepitas (pumpkin seeds), pine nuts, sesame seeds.",
    allergens: "Contains sesame and tree nuts (pine nuts). Made in a facility that also processes milk, soy, eggs, peanuts, tree nuts and wheat.",
  },
  "chocolate-rocky-road-with-almond": { ...ROCKY_ROAD, size: "1 piece" },
  "chocolate-rocky-road-with-almonds-party-size": { ...ROCKY_ROAD, title: "Chocolate Rocky Road with Almonds, Party Size" },
  "peppermint-chews": {
    description: `A Preston's classic since 1946. We still make our peppermint chews using our original recipe, carrying on a tradition enjoyed by generations. Soft, light and melt-in-your-mouth smooth, with a refreshing peppermint finish. ${HANDCRAFTED}`,
    ingredients: "Sugar, corn syrup, water, salt, vanilla, peppermint oil, egg albumen, powdered sugar.",
    allergens: FACILITY,
  },
  "molasses-chews": {
    description: `An old-fashioned candy with the rich, caramel-like sweetness of molasses and a hint of vanilla. We make our molasses chews with a soft, airy texture that melts in your mouth. A classic for those who appreciate the simple pleasures of traditional candy making. ${HANDCRAFTED}`,
    ingredients: "Sugar, corn syrup, water, salt, vanilla, coconut oil, egg albumen, molasses, powdered sugar.",
    allergens: FACILITY,
  },
  "milk-pecan-patty": PECAN,
  "dark-pecan-patty": PECAN,
  "caramel-fleur-de-sel": {
    description: `There's something special about the combination of caramel, chocolate and sea salt. We dip our soft, chewy caramels in smooth chocolate and finish each piece with a sprinkle of fleur de sel, bringing out the rich, buttery flavor of our caramel. Available in creamy milk chocolate or rich dark chocolate. ${HANDCRAFTED}`,
    ingredients:
      "Dark chocolate: bittersweet chocolate (cacao beans, cane sugar, cocoa butter, sunflower lecithin, vanilla beans), cream, corn syrup, cane sugar, evaporated milk (milk, dipotassium phosphate, carrageenan, vitamin D3), coconut oil, fleur de sel. Milk chocolate: milk chocolate (cane sugar, cocoa butter, full cream milk, cacao beans, sunflower lecithin, vanilla beans), cream, corn syrup, cane sugar, evaporated milk (milk, dipotassium phosphate, carrageenan, vitamin D3), coconut oil, fleur de sel.",
    allergens: `Both varieties contain milk. ${FACILITY}`,
  },
  "truffle-collection": {
    description: `Our truffle collection brings together fine chocolate, fruits, herbs, fresh cream and butter. We carefully craft each truffle to showcase its individual flavor, from rich chocolate notes to bright fruit and delicate herbal accents. ${HANDCRAFTED}`,
    ingredients: `${BITTER}, milk chocolate (pure cane sugar, full cream milk, cacao beans, cocoa butter, sunflower lecithin, vanilla beans), cream, glucose, butter, infused with these flavors: banana rum raisin, chai, champagne, ginger, 64%, port, mocha, Mayan Quest, whiskey, espresso, fresh mint and raspberry.`,
    allergens: FACILITY,
  },
  "chocolate-marzipan": {
    description: `A timeless confection for almond lovers. We coat our sweet, smooth almond marzipan in rich bittersweet chocolate, bringing together the delicate flavor of almonds and the deep cocoa notes of dark chocolate. ${HANDCRAFTED}`,
    ingredients: "Bittersweet chocolate (cane sugar, cocoa butter, sunflower lecithin, vanilla beans), cane sugar, almonds, water, invert sugar syrup, natural flavors.",
    allergens: "Contains tree nuts (almonds).",
    size: "6 pieces",
  },
  "assorted-truffles": {
    description: `A selection of our handcrafted truffles, made with fine chocolate, fruits, herbs, fresh cream and butter. From the bold flavor of espresso to the refreshing taste of fresh mint, each truffle has a character of its own. Flavors: raspberry, espresso, fresh mint, almond, blueberry and Grand Marnier. ${HANDCRAFTED}`,
    // TODO(Preston's): the document's list here was Javier's Assorted (confirmed by text); real ingredients still needed
    ingredients: null,
    allergens: FACILITY,
    size: "About 6 pieces",
  },
  meltaways: {
    description: `True to their name, our meltaways have a wonderfully smooth texture that melts in your mouth. We combine rich chocolate with flavors of mint, vanilla and mocha for a delicate, creamy confection. ${HANDCRAFTED}`,
    ingredients: `${BITTER}, milk chocolate (pure cane sugar, full cream milk, cacao beans, cocoa butter, sunflower lecithin, vanilla beans), coconut oil, kaloa, mint, fresh vanilla, mocha.`,
    allergens: "Contains milk. Made in a facility that also processes soy, eggs, peanuts, tree nuts and wheat.",
    size: "6 pieces",
  },
  "javier-assorted": {
    title: "Javier's Assorted Chocolates",
    description: `A selection of our most popular chocolates, handcrafted by our chocolatier, Javier Santiago. This assortment brings together a variety of flavors and textures in rich dark chocolate and creamy milk chocolate. ${HANDCRAFTED}`,
    ingredients: `${BITTER}, milk chocolate (pure cane sugar, full cream milk, cacao beans, cocoa butter, sunflower lecithin, vanilla beans), gelatin, cream, glucose, butter, infused with these flavors: caramel, clusters, cream, marshmallow, peanut, nuggets, mixed fruits and soft caramel coffee.`,
    allergens: FACILITY,
  },
  "the-box-club": {
    title: "Box of the Month",
    description:
      "A sweet surprise every month. Discover a special selection of chocolates, candies and other delicious treats, personally chosen by our chocolatier, Javier Santiago. Each month, we put together a different assortment featuring Preston's classics, seasonal favorites, new creations and exclusive treats. It's our way of sharing what we've been making, what we're excited about and a few of our favorite things. Enjoy a one-time box or subscribe to receive a new selection delivered to your door each month.",
  },
};
