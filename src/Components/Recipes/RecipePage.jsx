import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useLocation } from 'react-router-dom';

export default function RecipePage() {
    const [recipe, setRecipe] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const location = useLocation();
    const mealId = location.state?.mealId;

    useEffect(() => {
        if (mealId) {
            async function getRecipes() {
                setIsLoading(true);
                try {
                    let { data } = await axios(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
                    setRecipe(data.meals[0]);
                } catch (e) {
                    console.log(e);
                } finally {
                    setIsLoading(false);
                }
            }
            getRecipes();
        }
    }, [mealId]);

    const getIngredients = () => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];
            if (ingredient && ingredient.trim()) {
                ingredients.push({ ingredient, measure })
            }
        }
        return ingredients;
    }

    return (
        <>
            {isLoading ? <div className="flex justify-center mt-20 text-4xl text-green-600">
                <i className="fa-solid fa-spinner fa-spin"></i>
            </div> :
                (recipe ? <div>
                    <h1 className='font-pacifico text-4xl font-extrabold ps-5 pt-5'>{recipe.strMeal}</h1>
                    <div className="flex items-start sm:flex-col lg:flex-row px-5 font-[cursive] gap-4">
                        <div className="flex-1">
                            <img src={recipe.strMealThumb} className='rounded-xl my-5' alt="" />
                            <div className="flex gap-4 justify-center">
                                <a href={recipe.strYoutube} target="_blank" className='bg-red-600 text-white py-2 px-3 rounded-md cursor-pointer'><i target="_blanck" className="fa-brands fa-youtube"></i> youtube</a>
                                <a href={recipe.strSource} target="_blank" className='bg-green-600 text-white py-2 px-3 rounded-md cursor-pointer'> <i className="fa-solid fa-earth-africa"></i> source</a>
                            </div>
                        </div>
                        <div className="flex-1 py-5">
                            <p>{recipe.strInstructions}</p>
                        </div>
                        <div className="flex-1 bg-white p-4 w-full rounded-2xl">
                            <h3 className='py-2'>Ingredients</h3>
                            <div className='w-full h-[4px] bg-gray-300 mb-2'></div>
                            {getIngredients().map((item, index) => (
                                <>
                                    <div className='flex justify-between py-2' key={index}>
                                        <p>{item.ingredient}:</p>
                                        <p>{item.measure}</p>
                                    </div>
                                    {index < getIngredients().length - 1 && <div className='w-full h-[1px] bg-gray-300'></div>}
                                </>))}
                        </div> </div>
                </div> : <div className="text-center mt-20">Please select a recipe</div>)
            }
        </>
    )
}
