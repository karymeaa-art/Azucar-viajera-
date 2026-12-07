export const RECIPES = Object.freeze([
  {
    id: 'strawberry-pancakes',
    name: 'Panqueques con fresas',
    art: 'pancakes',
    price: 28,
    initiallyUnlocked: true,
    ingredients: [
      { id: 'flour', quantity: 2 },
      { id: 'milk', quantity: 1 },
      { id: 'eggs', quantity: 1 },
      { id: 'strawberries', quantity: 2 },
      { id: 'sugar', quantity: 1 },
    ],
    preparationSteps: [
      { ingredientId: 'flour', instruction: 'Tamiza la harina en el bol.' },
      { ingredientId: 'milk', instruction: 'Vierte la leche y mezcla despacio.' },
      { ingredientId: 'eggs', instruction: 'Añade el huevo para unir la masa.' },
      { ingredientId: 'sugar', instruction: 'Incorpora una pizca de azúcar.' },
      { ingredientId: 'strawberries', instruction: 'Termina con fresas recién cortadas.' },
    ],
    activities: [
      { type: 'mix', title: 'Mezclar la masa', instruction: 'Sigue el aro con la cuchara para unir la harina y la leche.' },
      { type: 'whisk', title: 'Batir', instruction: 'Bate con movimientos tranquilos hasta que la mezcla quede ligera.' },
      { type: 'cook', title: 'Cocinar los panqueques', instruction: 'Retira el panqueque cuando el indicador llegue a la zona dorada.', tool: 'pan' },
      { type: 'decorate', title: 'Decorar con fresas', instruction: 'Elige dos detalles para terminar la torre.', toppings: ['strawberries', 'sugar', 'butter'] },
    ],
    instructions: 'Mezcla la masa hasta que quede suave. Cocina cada lado hasta dorar y sirve con fresas.',
  },
  {
    id: 'butter-cookies',
    name: 'Galletas de mantequilla',
    art: 'cookies',
    price: 22,
    initiallyUnlocked: true,
    ingredients: [
      { id: 'flour', quantity: 2 },
      { id: 'butter', quantity: 1 },
      { id: 'sugar', quantity: 1 },
      { id: 'eggs', quantity: 1 },
    ],
    preparationSteps: [
      { ingredientId: 'butter', instruction: 'Ablanda la mantequilla en el bol.' },
      { ingredientId: 'sugar', instruction: 'Agrega el azúcar y bate con calma.' },
      { ingredientId: 'eggs', instruction: 'Añade el huevo a la mezcla.' },
      { ingredientId: 'flour', instruction: 'Incorpora la harina y forma las galletas.' },
    ],
    activities: [
      { type: 'mix', title: 'Mezclar la masa', instruction: 'Gira la cuchara alrededor del bol para unir mantequilla y azúcar.' },
      { type: 'knead', title: 'Amasar', instruction: 'Presiona la masa con las manos hasta que se sienta suave.' },
      { type: 'shape', title: 'Dar forma', instruction: 'Presiona los moldes sobre las tres porciones de masa.' },
      { type: 'cook', title: 'Hornear', instruction: 'Saca las galletas cuando el indicador alcance el punto dorado.', tool: 'oven' },
    ],
    instructions: 'Bate mantequilla y azúcar, añade el huevo y la harina. Forma pequeñas galletas y hornéalas hasta dorar.',
  },
  {
    id: 'lemonade',
    name: 'Limonada natural',
    art: 'lemonade',
    price: 16,
    initiallyUnlocked: true,
    ingredients: [
      { id: 'lemons', quantity: 2 },
      { id: 'sugar', quantity: 1 },
    ],
    preparationSteps: [
      { ingredientId: 'lemons', instruction: 'Exprime los limones en la jarra.' },
      { ingredientId: 'sugar', instruction: 'Disuelve el azúcar y remueve.' },
    ],
    activities: [
      { type: 'cut', title: 'Cortar los limones', instruction: 'Corta cada limón por la marca para preparar la fruta.', ingredientId: 'lemons' },
      { type: 'squeeze', title: 'Exprimir', instruction: 'Presiona los limones para llenar la jarra de jugo.' },
      { type: 'mix', title: 'Mezclar la limonada', instruction: 'Da una vuelta con la cuchara para disolver el azúcar.' },
      { type: 'serve', title: 'Servir', instruction: 'Coloca el vaso en la bandeja para terminar la bebida.' },
    ],
    instructions: 'Exprime los limones, mezcla con agua fresca y disuelve el azúcar antes de servir.',
  },
  {
    id: 'apple-pie',
    name: 'Pastel de manzana',
    art: 'apple-pie',
    price: 36,
    initiallyUnlocked: false,
    ingredients: [
      { id: 'apples', quantity: 2 },
      { id: 'flour', quantity: 2 },
      { id: 'butter', quantity: 1 },
      { id: 'sugar', quantity: 1 },
      { id: 'eggs', quantity: 1 },
    ],
    preparationSteps: [
      { ingredientId: 'flour', instruction: 'Prepara la masa con harina.' },
      { ingredientId: 'butter', instruction: 'Añade mantequilla fría a la masa.' },
      { ingredientId: 'apples', instruction: 'Corta las manzanas para el relleno.' },
      { ingredientId: 'sugar', instruction: 'Endulza el relleno con azúcar.' },
      { ingredientId: 'eggs', instruction: 'Pincela la cubierta con huevo.' },
    ],
    activities: [
      { type: 'cut', title: 'Cortar las manzanas', instruction: 'Corta las manzanas siguiendo las marcas de la tabla.', ingredientId: 'apples' },
      { type: 'knead', title: 'Preparar la masa', instruction: 'Amasa la harina y la mantequilla hasta formar una base.' },
      { type: 'mix', title: 'Mezclar el relleno', instruction: 'Gira el utensilio para unir la manzana con el azúcar.' },
      { type: 'cook', title: 'Hornear el pastel', instruction: 'Retira el pastel cuando la corteza alcance el punto dorado.', tool: 'oven' },
      { type: 'decorate', title: 'Decorar el pastel', instruction: 'Elige dos detalles para la cubierta.', toppings: ['apples', 'sugar', 'butter'] },
    ],
    instructions: 'Prepara una masa ligera, rellénala con manzanas y azúcar, y hornea hasta que la cubierta esté dorada.',
  },
  {
    id: 'veggie-sandwich',
    name: 'Sándwich de verduras',
    art: 'veggie-sandwich',
    price: 20,
    initiallyUnlocked: false,
    ingredients: [
      { id: 'bread', quantity: 2 },
      { id: 'lettuce', quantity: 1 },
      { id: 'tomatoes', quantity: 1 },
    ],
    preparationSteps: [
      { ingredientId: 'bread', instruction: 'Coloca las dos rebanadas de pan.' },
      { ingredientId: 'lettuce', instruction: 'Añade una hoja fresca de lechuga.' },
      { ingredientId: 'tomatoes', instruction: 'Termina con rodajas de tomate.' },
    ],
    activities: [
      { type: 'cut', title: 'Cortar las verduras', instruction: 'Corta el tomate en tres rodajas siguiendo las marcas.', ingredientId: 'tomatoes' },
      { type: 'assemble', title: 'Armar el sándwich', instruction: 'Coloca pan, lechuga y tomate sobre la base en ese orden.', items: ['bread', 'lettuce', 'tomatoes'] },
      { type: 'serve', title: 'Servir', instruction: 'Acomoda el sándwich en el plato para presentarlo.' },
    ],
    instructions: 'Tuesta el pan ligeramente y acomoda las verduras frescas antes de cerrar el sándwich.',
  },
])

export const DEFAULT_UNLOCKED_RECIPE_IDS = Object.freeze(
  RECIPES.filter((recipe) => recipe.initiallyUnlocked).map((recipe) => recipe.id),
)

export function getRecipe(recipeId) {
  return RECIPES.find((recipe) => recipe.id === recipeId) ?? null
}
