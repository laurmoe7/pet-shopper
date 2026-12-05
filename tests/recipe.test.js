const test = require('node:test');
const assert = require('node:assert');
require('../recipe.js');
const R = globalThis.Recipe;

test('cleanIngredient drops amounts, units and prep words', () => {
  const c = {
    '2 tbsp finely chopped fresh parsley, plus extra': 'Parsley',
    '1 1/2 cups all-purpose flour': 'All-purpose flour',
    '½ tsp salt': 'Salt',
    '3 large cloves garlic, minced': 'Garlic',
    '400 g tomaten (uit blik)': 'Tomaten',
    '2 eetlepels olijfolie': 'Olijfolie',
    '1 can (400ml) coconut milk': 'Coconut milk',
    '2-3 ripe bananas': 'Bananas',
    '200g butter or margarine': 'Butter',
    'Eggs': 'Eggs',
    'For the sauce:': '',
    '': '',
    '&frac12; cup sugar': 'Sugar',
    '1 lb ground beef': 'Ground beef',
  };
  for (const k of Object.keys(c)) assert.strictEqual(R.cleanIngredient(k), c[k], k);
});

test('parseRecipeHtml reads JSON-LD, also inside @graph and arrays', () => {
  const rec = { '@type': 'Recipe', name: 'Pancakes &amp; syrup', recipeIngredient: ['200 g flour', '2 eggs', '1 cup milk', '200 g sugar'] };
  const page = (data) => '<html><script type="application/ld+json">' + JSON.stringify(data) + '</script></html>';
  for (const data of [rec, [rec], { '@graph': [{ '@type': 'WebPage' }, rec] }, { '@type': ['Recipe', 'Thing'], name: 'x', recipeIngredient: rec.recipeIngredient }]) {
    const r = R.parseRecipeHtml(page(data));
    assert.deepStrictEqual(r.ingredients, [{ name: 'Flour', qty: '200 g' }, { name: 'Eggs', qty: '2' }, { name: 'Milk', qty: '1 cup' }, { name: 'Sugar', qty: '200 g' }]);
  }
  assert.strictEqual(R.parseRecipeHtml(page(rec)).title, 'Pancakes & syrup');
});

test('parseRecipeHtml gives null when there is no recipe', () => {
  assert.strictEqual(R.parseRecipeHtml('<html>nothing</html>'), null);
  assert.strictEqual(R.parseRecipeHtml('<script type="application/ld+json">{bad json</script>'), null);
  assert.strictEqual(R.parseRecipeHtml('<script type="application/ld+json">{"@type":"Article"}</script>'), null);
  assert.strictEqual(R.parseRecipeHtml(''), null);
});

test('recipeFromText and looksLikeUrl', () => {
  assert.deepStrictEqual(R.recipeFromText('- 2 eggs\n\u2022 1 cup milk\r\n\n3 tbsp sugar'), [{ name: 'Eggs', qty: '2' }, { name: 'Milk', qty: '1 cup' }, { name: 'Sugar', qty: '3 tbsp' }]);
  assert.ok(R.looksLikeUrl('https://example.com/recipe'));
  assert.ok(R.looksLikeUrl(' www.example.com/x '));
  assert.ok(!R.looksLikeUrl('2 eggs'));
  assert.ok(!R.looksLikeUrl('https://a.com b'));
});

test('parseIngredient keeps the amount', () => {
  const c = { '2 tbsp finely chopped fresh parsley, plus extra': ['Parsley', '2 tbsp'], '3 large cloves garlic, minced': ['Garlic', '3 cloves'], '\u00bd tsp salt': ['Salt', '\u00bd tsp'], 'Eggs': ['Eggs', ''], '1 1/2 cups flour': ['Flour', '1 1/2 cups'] };
  for (const k of Object.keys(c)) assert.deepStrictEqual([R.parseIngredient(k).name, R.parseIngredient(k).qty], c[k], k);
  assert.strictEqual(R.parseIngredient('For the sauce:'), null);
});

test('the same ingredient twice becomes one with both amounts', () => {
  assert.deepStrictEqual(R.cleanAll(['1 tbsp salt', '1 tsp salt', '2 eggs']), [{ name: 'Salt', qty: '1 tbsp + 1 tsp' }, { name: 'Eggs', qty: '2' }]);
});

test('convertQty goes between metric and US', () => {
  const c = [['200 g', 'us', '7 oz'], ['1 kg', 'us', '2\u00bc lb'], ['500 ml', 'us', '2 cups'], ['100 ml', 'us', '\u00bd cup'], ['10 ml', 'us', '2 tsp'],
    ['1 1/2 cups', 'metric', '360 ml'], ['2 tbsp', 'metric', '30 ml'], ['8 oz', 'metric', '225 g'], ['1 lb', 'metric', '450 g'], ['1 cup', 'metric', '240 ml'],
    ['2-3 cups', 'metric', '475-725 ml'], ['1 tbsp + 1 tsp', 'metric', '20 ml'],
    ['3 cloves', 'us', '3 cloves'], ['pinch', 'metric', 'pinch'], ['2 cups', 'us', '2 cups'], ['200 g', 'metric', '200 g'], ['200 g', '', '200 g'], ['', 'us', '']];
  for (const [q, to, want] of c) assert.strictEqual(R.convertQty(q, to), want, q + ' -> ' + to);
});

test('page-style lines: "1 and 1/2", "peeled and diced", whole wheat, extra virgin', () => {
  const c = {
    '2 and 1/4 cups (281g) all-purpose flour (spooned & leveled)': ['All-purpose flour', '2 1/4 cups'],
    '1 and 1/2 teaspoons ground cinnamon': ['Ground cinnamon', '1 1/2 tsp'],
    '2 cups peeled and diced apples (about 2 large apples)': ['Apples', '2 cups'],
    '1 cup whole wheat flour': ['Whole wheat flour', '1 cup'],
    '2 tbsp extra virgin olive oil': ['Olive oil', '2 tbsp'],
    '1/2 cup (120ml) whole milk, at room temperature': ['Whole milk', '1/2 cup'],
    'walnuts chopped and toasted': ['Walnuts', ''],
    '1 cup, packed brown sugar': ['Brown sugar', '1 cup'],
    '1 cup chopped, toasted walnuts': ['Walnuts', '1 cup'],
  };
  for (const k of Object.keys(c)) assert.deepStrictEqual([R.parseIngredient(k).name, R.parseIngredient(k).qty], c[k], k);
});

test('a comma after a describing word does not cut the name', () => {
  assert.strictEqual(R.cleanIngredient('4 boneless, skinless chicken thighs'), 'Boneless skinless chicken thighs');
  assert.strictEqual(R.cleanIngredient('2 large, ripe bananas'), 'Bananas');
  assert.strictEqual(R.cleanIngredient('3 eggs, separated'), 'Eggs');
});

test('what comes after the name is dropped', () => {
  const c = { '1 tablespoon olive oil, for frying': 'Olive oil', '2 chicken breasts, cut into bite-size pieces': 'Chicken breasts', '200 g spaghetti, cooked according to package directions': 'Spaghetti',
    'boter om in te bakken': 'Boter', '150 gram rode uien, in ringen': 'Rode uien', '1 lemon, zested and juiced': 'Lemon', '3 cloves garlic, minced': 'Garlic' };
  for (const k of Object.keys(c)) assert.strictEqual(R.cleanIngredient(k), c[k], k);
});

test('juice of a lemon is a lemon; half a lemon keeps the half', () => {
  assert.deepStrictEqual(R.parseIngredient('Juice of 1 lemon'), { name: 'Lemon', qty: '1' });
  assert.deepStrictEqual(R.parseIngredient('Juice and zest of 2 limes'), { name: 'Limes', qty: '2' });
  assert.deepStrictEqual(R.parseIngredient('half a lemon'), { name: 'Lemon', qty: '1/2' });
});

test('multipacks and pots', () => {
  assert.deepStrictEqual(R.parseIngredient('1 x 400g tin chickpeas, drained and rinsed'), { name: 'Chickpeas', qty: '400 g tin' });
  assert.deepStrictEqual(R.parseIngredient('2 x 400g blikken tomaten'), { name: 'Tomaten', qty: '2 x 400 g blikken' });
  assert.deepStrictEqual(R.parseIngredient('1 pot pesto'), { name: 'Pesto', qty: '1 pot' });
  assert.deepStrictEqual(R.parseIngredient('2 teentjes knoflook'), { name: 'Knoflook', qty: '2 teentjes' });
});

test('lines about the recipe are not ingredients', () => {
  for (const l of ['Serves 4', 'Makes 12 muffins', 'Yield: 1 loaf', 'Servings: 4', 'For the crust', 'For the sauce:', 'Special equipment: 9x5 loaf pan', 'Voor 4 personen', 'Mix everything well. Then bake it.']) assert.strictEqual(R.parseIngredient(l), null, l);
});

test('optional and for-serving lines are marked optional', () => {
  assert.deepStrictEqual(R.parseIngredient('Optional: chopped nuts for garnish'), { name: 'Nuts', qty: '', optional: true });
  assert.deepStrictEqual(R.parseIngredient('For serving: rice'), { name: 'Rice', qty: '' });   // serving and garnish are still things to buy
  assert.deepStrictEqual(R.parseIngredient('1 cup walnuts (optional)'), { name: 'Walnuts', qty: '1 cup', optional: true });
  assert.strictEqual(R.parseIngredient('2 eggs').optional, undefined);
  // listed twice, once as needed: needed
  assert.strictEqual(R.cleanAll(['1 cup walnuts (optional)', '1 cup walnuts'])[0].optional, undefined);
});

test('salt and pepper are two things, and staples are recognised', () => {
  assert.deepStrictEqual(R.cleanAll(['Salt and pepper, to taste']), [{ name: 'Salt', qty: '' }, { name: 'Pepper', qty: '' }]);
  assert.deepStrictEqual(R.cleanAll(['salt & freshly ground black pepper']).map((x) => x.name), ['Salt', 'Black pepper']);
  assert.deepStrictEqual(R.cleanAll(['zout en peper']).map((x) => x.name), ['Zout', 'Peper']);
  assert.deepStrictEqual(R.cleanAll(['peanut butter and jelly']).map((x) => x.name), ['Peanut butter and jelly']);
  for (const n of ['Salt', 'Sea salt', 'Black pepper', 'Water', 'Ice water', 'Ice cubes', 'Cooking spray', 'Zout']) assert.ok(R.isStaple(n), n);
  for (const n of ['Salted butter', 'Pepper jack cheese', 'Coconut water', 'Flour', 'Eggs', '']) assert.ok(!R.isStaple(n), n);
});

test('prices on a line are not part of the name', () => {
  const c = { '1 lb elbow macaroni ($1.24)': ['Elbow macaroni', '1 lb'], '2 cups sharp cheddar cheese ($2.69**)': ['Sharp cheddar cheese', '2 cups'],
    '1 lb elbow macaroni $1.24)': ['Elbow macaroni', '1 lb'], '8 oz sharp cheddar $2.69**)': ['Sharp cheddar', '8 oz'], '3 Tbsp salted butter ($0.30)': ['Salted butter', '3 Tbsp'],
    '250 g kaas \u20ac 2,50': ['Kaas', '250 g'], '1 can soup 1.99 euro': ['Soup', '1 can'] };
  for (const k of Object.keys(c)) assert.deepStrictEqual([R.parseIngredient(k).name, R.parseIngredient(k).qty], c[k], k);
});

test('metric shows butter, flour and the like in grams', () => {
  const c = [['3 tbsp', 'Salted butter', '45 g'], ['1 cup', 'Butter', '230 g'], ['1 cup', 'Flour', '125 g'], ['1 cup', 'Brown sugar', '215 g'], ['1 cup', 'Milk', '240 ml'], ['1 tsp', 'Garlic powder', '1 tsp'],
    ['2 tbsp', 'Peanut butter', '30 g'], ['1 cup', 'Butter', '1 cup', 'us'], ['200 g', 'Butter', '200 g']];
  for (const [q, n, want, to] of c) assert.strictEqual(R.convertQty(q, to || 'metric', n), want, n);
});

test('"C." is a cup, thyme leaves is thyme, low-sodium is dropped', () => {
  const c = { '3/4 C. low-sodium chicken broth': ['Chicken broth', '3/4 cup'], '1/2 C. finely chopped sun-dried tomatoes': ['Sun-dried tomatoes', '1/2 cup'], '1 Tbsp. fresh thyme leaves': ['Thyme', '1 Tbsp'],
    '3 Tbsp. extra-virgin olive oil, divided': ['Olive oil', '3 Tbsp'], '4 boneless, skinless chicken breasts': ['Boneless skinless chicken breasts', '4'], '2 bay leaves': ['Bay leaves', '2'] };
  for (const k of Object.keys(c)) assert.deepStrictEqual([R.parseIngredient(k).name, R.parseIngredient(k).qty], c[k], k);
  assert.deepStrictEqual(R.parseIngredient('Torn fresh basil, for serving'), { name: 'Basil', qty: '' });
  assert.strictEqual(R.convertQty('3/4 cup', 'metric', 'Chicken broth'), '180 ml');
});

test('"all-purpose or bread flour" keeps both, "butter or margarine" keeps the first', () => {
  assert.deepStrictEqual(R.parseIngredient('4 - 5 1/2 cups all-purpose or bread flour*, (500g-688g)'), { name: 'All-purpose or bread flour', qty: '4 - 5 1/2 cups', alt: '500-688 g' });
  assert.strictEqual(R.parseIngredient('1/4 cup honey or sugar, (85g honey, 50g sugar)').name, 'Honey');
  assert.strictEqual(R.parseIngredient('200g butter or margarine').name, 'Butter');
  assert.strictEqual(R.parseIngredient('1 cup milk or cream').name, 'Milk');
  assert.strictEqual(R.parseIngredient('2 Tablespoons oil (canola or vegetable)').name, 'Oil');
  assert.strictEqual(R.convertQty('4-5 1/2 cups', 'metric', 'All-purpose or bread flour'), '500-675 g');
});

test('cooked chicken, uncooked rice, garnish lines and two-in-one lines', () => {
  assert.deepStrictEqual(R.parseIngredient('3 cups cooked chicken, cut into bite-sized pieces'), { name: 'Chicken', qty: '3 cups' });
  assert.deepStrictEqual(R.parseIngredient('1 1/2 cups uncooked sushi rice or short grain white rice, rinsed and drained'), { name: 'Sushi rice', qty: '1 1/2 cups', or: ['Short grain white rice'] });
  assert.deepStrictEqual(R.parseIngredient('1 cup teriyaki marinade and sauce, plus more for serving, such as Soy Vay Marinade and Sauce'), { name: 'Teriyaki marinade and sauce', qty: '1 cup' });
  assert.deepStrictEqual(R.cleanAll(['sliced green onions and sesame seeds, for garnish']), [{ name: 'Green onions', qty: '' }, { name: 'Sesame seeds', qty: '' }]);
  assert.deepStrictEqual(R.cleanAll(['Sriracha sauce and soy sauce, for serving (optional)']).map((x) => [x.name, x.optional]), [['Sriracha sauce', true], ['Soy sauce', true]]);
  assert.strictEqual(R.cleanAll(['macaroni and cheese'])[0].name, 'Macaroni and cheese');
});

test('a mixed number with a hyphen: 1-3/4 cups', () => {
  assert.deepStrictEqual(R.parseIngredient('1-3/4 cups sliced carrots'), { name: 'Carrots', qty: '1 3/4 cups' });
  assert.deepStrictEqual(R.parseIngredient('1-1/2 cups whole milk'), { name: 'Whole milk', qty: '1 1/2 cups' });
  assert.deepStrictEqual(R.parseIngredient('1-3/4 teaspoons salt'), { name: 'Salt', qty: '1 3/4 tsp' });
  assert.deepStrictEqual(R.parseIngredient('2-3 ripe bananas'), { name: 'Bananas', qty: '2-3' });
  assert.deepStrictEqual(R.parseIngredient('4 cups cubed cooked chicken'), { name: 'Chicken', qty: '4 cups' });
});

test('Fumu remarks on a recipe by its dish, then its food, then its size', () => {
  const { PetLogic } = require('./load');
  const r = () => 0;
  assert.strictEqual(PetLogic.recipeRemark('Crockpot Mac and Cheese', [], r), 'cheesy!! yes please');
  assert.strictEqual(PetLogic.recipeRemark('Chicken Potpie', [], r), 'ooh, chicken!');
  assert.strictEqual(PetLogic.recipeRemark('Homemade Bread', [], r), 'fresh bread\u2026 I can smell it');
  assert.strictEqual(PetLogic.recipeRemark('', [{ name: 'Dark chocolate' }, { name: 'Eggs' }], r), 'chocolate?? lucky you!');
  assert.strictEqual(PetLogic.recipeRemark('', new Array(16).fill({ name: 'Thing' }), r), 'so many things! big cooking day');
  assert.ok(PetLogic.recipeRemark('', [{ name: 'Eggs' }], r).length > 3);
  assert.ok(PetLogic.recipeRemark('Mystery', [{ name: 'a' }, { name: 'b' }, { name: 'c' }, { name: 'd' }, { name: 'e' }, { name: 'f' }]).length > 3);
});

test('metric only turns cups and spoons into ml for liquids', () => {
  const c = [['2 cups', 'Potatoes', '2 cups'], ['1 3/4 cups', 'Carrots', '1 3/4 cups'], ['1 cup', 'Frozen peas', '1 cup'], ['4 cups', 'Chicken', '4 cups'], ['2/3 cup', 'Onion', '2/3 cup'],
    ['3 cups', 'Chicken broth', '725 ml'], ['1 1/2 cups', 'Whole milk', '360 ml'], ['2 tbsp', 'Olive oil', '30 ml'], ['2 cups', 'Water', '475 ml'], ['1 1/2 tsp', 'Salt', '9 g'], ['1/8 tsp', 'Salt', '1/8 tsp'], ['1 tsp', 'Dry yeast', '3 g'], ['1 cup', 'Shredded coconut', '85 g']];
  for (const [q, n, want] of c) assert.strictEqual(R.convertQty(q, 'metric', n), want, n);
});

test('the metric amount a page gives in brackets is used for metric', () => {
  const f = (l) => R.cleanAll([l])[0];
  const conv = (l, to) => { const x = f(l); return R.convertQty(x.qty, to || 'metric', x.name, x.alt); };
  assert.strictEqual(conv('1 cup (120g) flour'), '120 g');
  assert.strictEqual(conv('4 - 5 1/2 cups all-purpose or bread flour*, (500g-688g)'), '500-688 g');
  assert.strictEqual(conv('2 cups warm water (105-115 degrees), (474g)'), '475 ml');          // water stays a volume
  assert.strictEqual(conv('1 cup (120g) flour', 'us'), '1 cup');
  assert.strictEqual(f('2 cans (400g each) tomatoes').alt, undefined);
  assert.strictEqual(f('1 can (400ml) coconut milk').name, 'Coconut milk');
});

test('cans with a size, "or jar", ears and cheese by the cup', () => {
  assert.deepStrictEqual(R.parseIngredient('1 12 ounce can or jar red enchilada sauce'), { name: 'Red enchilada sauce', qty: '12 ounce can' });
  assert.deepStrictEqual(R.parseIngredient('4 ears corn, charred kernels, cut from the cob'), { name: 'Corn', qty: '4 ears' });
  assert.strictEqual(R.convertQty('1 1/2 cups', 'metric', 'Mexican cheese'), '160 g');
  assert.strictEqual(R.convertQty('1/4 cup', 'metric', 'Parmesan'), '25 g');
});

test('"or" options: a list, a pair, and merged amounts that still convert', () => {
  assert.deepStrictEqual(R.parseIngredient('1 Tablespoon barley malt syrup, granulated sugar, or brown sugar*').or, ['Granulated sugar', 'Brown sugar']);
  assert.deepStrictEqual(R.parseIngredient('1 cup milk or water').or, ['Water']);
  assert.strictEqual(R.parseIngredient('1 cup flour, or more as needed').or, undefined);
  assert.strictEqual(R.parseIngredient('2 eggs or 1/4 cup applesauce').or, undefined);
  const two = R.cleanAll(['1 Tablespoon barley malt syrup, granulated sugar, or brown sugar', '1/4 cup (85g) barley malt syrup or honey']);
  assert.deepStrictEqual(two.map((x) => [x.name, x.qty, x.or]), [['Barley malt syrup', '1 tbsp', ['Granulated sugar', 'Brown sugar']], ['Barley malt syrup', '1/4 cup', ['Honey']]]);   // different options: two rows
  const m = R.cleanAll(['1 tbsp barley malt syrup or honey', '1/4 cup (85g) barley malt syrup or honey'])[0];
  assert.strictEqual(m.qty, '1 tbsp + 1/4 cup');
  assert.strictEqual(R.convertQty(m.qty, 'metric', m.name, m.alt), '105 g');
  assert.strictEqual(R.convertQty(m.qty, 'us', m.name, m.alt), '1 tbsp + 1/4 cup');
});

test('an egg wash line is the egg, not the water it is beaten with', () => {
  assert.deepStrictEqual(R.parseIngredient('egg wash: 1 egg white beaten with 1 Tablespoon water'), { name: 'Egg white', qty: '1' });
});

test('an amount made of two ("1 cup + 1 Tablespoon"), metric amounts after a semicolon, and the same ingredient on three lines', () => {
  assert.deepStrictEqual(R.parseIngredient('1 cup + 1 Tablespoon (133g) all-purpose flour (spooned & leveled)'), { name: 'All-purpose flour', qty: '1 cup & 1 tbsp', alt: '133 g' });
  assert.strictEqual(R.parseIngredient('1/4 cup (4 Tbsp; 56g) unsalted butter, cold and cubed').alt, '56 g');
  const f = R.cleanAll(['1/4 cup (31g) all-purpose flour', '1 cup + 1 Tablespoon (133g) all-purpose flour', '2 Tablespoons (16g) all-purpose flour'])[0];
  assert.strictEqual(f.qty, '1 1/4 cups + 3 tbsp');
  assert.strictEqual(R.convertQty(f.qty, 'metric', f.name, f.alt), '180 g');
  assert.strictEqual(R.convertQty(f.qty, 'us', f.name, f.alt), '1 1/4 cups + 3 tbsp');
  assert.strictEqual(R.cleanAll(['2 eggs', '3 eggs'])[0].qty, '5');
  assert.strictEqual(R.convertQty('1 cup & 1 tbsp', 'metric', 'Flour', '133 g'), '133 g');
});

test('dry things are grams, not ml, and dry things with a liquid word stay as written', () => {
  const m = (l) => { const x = R.parseIngredient(l); return R.convertQty(x.qty, 'metric', x.name, x.alt); };
  const c = { '1 tsp baking soda': '5 g', '1/2 tsp baking powder': '2 g', '1 tsp cream of tartar': '3 g', '2 tbsp cornstarch': '15 g', '1 cup breadcrumbs': '110 g', '1 cup chocolate chips': '170 g',
    '1 cup chopped walnuts': '130 g', '1 tbsp coffee beans': '1 tbsp', '1 tbsp instant coffee granules': '1 tbsp', '1 tbsp bouillon powder': '1 tbsp', '1 cup mushroom, chopped': '1 cup',
    '1 cup watermelon cubes': '1 cup', '1 tbsp mustard seeds': '1 tbsp', '1 cup dry white wine': '240 ml', '2 tbsp soy sauce': '30 ml', '1 cup heavy cream': '240 ml', '1 cup cream cheese': '230 g' };
  for (const k of Object.keys(c)) assert.strictEqual(m(k), c[k], k);
});

test('amounts after a price, a zest line and "freshly squeezed" are read properly', () => {
  assert.strictEqual(R.parseIngredient('2 tsp dry yeast (11.8g, $0.33*)').alt, '11.8 g');
  assert.strictEqual(R.parseIngredient('2 Tbsp salted butter (25g, room temperature, $0.24)').alt, '25 g');
  assert.strictEqual(R.parseIngredient('2\u00bd cups all purpose flour (300g, (more or less as needed) $0.30)').alt, '300 g');
  assert.deepStrictEqual(R.parseIngredient('zest from a second orange ($0.38**)'), { name: 'Orange', qty: '' });
  assert.strictEqual(R.parseIngredient('3 Tbsp freshly squeezed orange juice').name, 'Orange juice');
});

test('an amount given twice, in both systems ("300g/10oz")', () => {
  assert.deepStrictEqual(R.parseIngredient('300g/10½oz plain flour'), { name: 'Plain flour', qty: '300 g' });
  assert.deepStrictEqual(R.parseIngredient('200g/7oz unsalted butter at room temperature, cubed, plus a little for greasing'), { name: 'Unsalted butter', qty: '200 g' });
  assert.deepStrictEqual(R.parseIngredient('450g/1lb apples, peeled, cored and cut into 1cm/½in pieces (see recipe tip)'), { name: 'Apples', qty: '450 g' });
  assert.deepStrictEqual(R.parseIngredient('1lb/450g apples'), { name: 'Apples', qty: '1 lb', alt: '450 g' });
  assert.deepStrictEqual(R.parseIngredient('2 tbsp/30ml oil'), { name: 'Oil', qty: '2 tbsp', alt: '30 ml' });
  assert.strictEqual(R.parseIngredient('250ml/9fl oz milk').name, 'Milk');
  assert.strictEqual(R.convertQty('300 g', 'us', 'Plain flour'), '10½ oz');
});

test('a comma between digits is a decimal, and "à" makes a range', () => {
  assert.deepStrictEqual(R.parseIngredient('1,5 l melk'), { name: 'Melk', qty: '1,5 l' });
  assert.deepStrictEqual(R.parseIngredient('0,5 kg gehakt'), { name: 'Gehakt', qty: '0,5 kg' });
  assert.deepStrictEqual(R.parseIngredient('2,5 dl slagroom'), { name: 'Slagroom', qty: '2,5 dl' });
  assert.deepStrictEqual(R.parseIngredient('2 à 3 tomaten'), { name: 'Tomaten', qty: '2 à 3' });
  assert.deepStrictEqual(R.parseIngredient('2 tot 3 tomaten'), { name: 'Tomaten', qty: '2 tot 3' });
  assert.deepStrictEqual(R.parseIngredient('2 eggs, beaten'), { name: 'Eggs', qty: '2' });
});
