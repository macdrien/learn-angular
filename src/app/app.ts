import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MOCK_RECIPES } from './mock-recipes';
import { RecipeModel } from './models';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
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
}
