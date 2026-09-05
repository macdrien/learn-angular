import { Component, computed, signal } from '@angular/core';
import { RecipeModel } from '../models';
import { MOCK_RECIPES } from '../mock-recipes';

@Component({
  imports: [],
  selector: 'app-recipe-list',
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {
    protected readonly appTitle = signal<string>('My Recipe Box');

  protected readonly servings = signal<number>(1);
  protected readonly recipes = signal<RecipeModel[]>(MOCK_RECIPES);
  protected readonly recipe = signal<RecipeModel>(this.recipes()[0]);

  protected previousRecipe(): void {
    this.changeRecipe(-1);
  }
  
  protected nextRecipe(): void {
    this.changeRecipe(1);
  }

  private changeRecipe(indexUpdate: number): void {
    const currentRecipeId = this.recipe().id;
    const recipesLength = this.recipes().length;

    const currentIndex = this.recipes().findIndex(elt => elt.id === currentRecipeId);

    const newIndex = (currentIndex + recipesLength + indexUpdate) % recipesLength;
    console.log(newIndex);
    this.recipe.set(this.recipes()[newIndex]);
  }

  protected updateServing(quantityUpdate: number): void {
    this.servings.update((currentServings) =>
      currentServings === 0 && quantityUpdate < 0 ?
        0 :
        currentServings + quantityUpdate);
  }

  protected adjustedIngredients = computed(() => {
    const ingredients = new Array();
    for (const ingredient of this.recipe().ingredients) {
      ingredients.push(ingredient.quantity * this.servings());
    }
    return ingredients;
  })

}
