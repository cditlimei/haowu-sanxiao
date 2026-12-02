export const toastRecipes = [
  {key:'tomato', name:'番茄蛋吐司', types:[37,36,39]},
  {key:'avocado', name:'牛油果蛋吐司', types:[37,36,38]},
];

export function toastIngredient(type) {
  return toastRecipes.some(recipe => recipe.types.includes(type));
}

export function toastServings(recipe, collected) {
  return collected[recipe.types.at(-1)] ?? 0;
}

export function findToastOrder(items, collected, preferred, typeOf, priorityItems=items) {
  const eligible = toastRecipes.filter(recipe => toastServings(recipe,collected) < 2 &&
    recipe.types.includes(typeOf(preferred)));
  eligible.sort((a,b) => priority(b) - priority(a));
  function priority(recipe) {
    return recipe.types.filter(type => priorityItems.some(item => typeOf(item) === type)).length;
  }
  for (const recipe of eligible) {
    const members = recipe.types.map(type => type === typeOf(preferred) ? preferred :
      items.find(item => typeOf(item) === type));
    if (members.every(item => item !== undefined)) return {recipe,members};
  }
  return null;
}
