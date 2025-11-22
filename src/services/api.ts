/**
 * API service for Recipe App
 */

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  imageUrl?: string;
}

export class RecipeService {
  private static instance: RecipeService;
  
  private constructor() {}
  
  public static getInstance(): RecipeService {
    if (!RecipeService.instance) {
      RecipeService.instance = new RecipeService();
    }
    return RecipeService.instance;
  }
  
  async getRecipes(): Promise<Recipe[]> {
    // TODO: Implement actual API call
    return [];
  }
  
  async getRecipeById(id: string): Promise<Recipe | null> {
    // TODO: Implement actual API call
    return null;
  }
}

export const recipeService = RecipeService.getInstance(); 