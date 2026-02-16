import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Recipes() {
    const [activeButton, setActiveButton] = useState("All");
    const [meals, setMeals] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const categories = ["All", "Beef", "Breakfast", "Chicken", "Dessert",
        "Goat", "Lamb", "Miscellaneous", "Pasta", "Pork",
        "Seafood", "Side", "Starter", "Vegan", "Vegetarian"];

    useEffect(() => {
        if (activeButton === "All") {
            async function getMeals() {
                setIsLoading(true);
                try {
                    let { data } = await axios("https://www.themealdb.com/api/json/v1/1/search.php?s=");
                    // console.log(data);
                    setMeals(data.meals);
                } catch (e) {
                    console.log(e);
                } finally {
                    setIsLoading(false);
                }
            }
            getMeals();
        } else {
            async function getMealsByCategory() {
                setIsLoading(true);
                try {
                    let { data } = await axios(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${activeButton}`);
                    // console.log(data);
                    setMeals(data.meals);
                } catch (e) {
                    console.log(e);
                } finally {
                    setIsLoading(false);
                }
            }
            getMealsByCategory();
        }
    }, [activeButton]);

    return (
        <>
            <div className='font-[cursive] p-8'>
                <h1 className='text-4xl font-bold font-pacifico py-8 bg-gradient-to-r from-[#F09127] via-[#CE2132] to-[#F09127] bg-clip-text text-transparent'>Learn, Cook, Eat Your Food</h1>
                <div className='flex flex-wrap gap-5'>
                    {categories.map((category) => (
                        <button onClick={() => setActiveButton(category)} key={category} className={activeButton == category ? "categoryBtn2" : "categoryBtn1"}>{category}</button>
                    ))}
                </div>
                {isLoading ? <div className="flex justify-center mt-20 text-4xl text-green-600">
                    <i className="fa-solid fa-spinner fa-spin"></i>
                </div> : <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-20 my-8 mt-20">
                    {meals.map((meal) => (
                        <div key={meal.idMeal} className="bg-white rounded-4xl text-center p-6 pb-4 hover:scale-105 hover:shadow-xl transition duration-200 group">
                            <img src={meal.strMealThumb} className='rounded-[100%] w-3/4 m-auto -mt-16 shadow-2xl group-hover:rotate-[360deg] transition duration-800' alt="" />
                            <h3 className='font-bold text-xl pt-5'>{meal.strMeal}</h3>
                            {activeButton === "All" ? <p className='text-[#059669]'><i className="fa-solid fa-earth-africa"></i> {meal.strArea}</p> : ""}
                            <div className="py-3">
                                <Link to="/recipe-page" state={{mealId: meal.idMeal}} className='cursor-pointer my-4 rounded-full font-bold bg-[#21BA75] text-white px-6 py-2 hover:bg-[#059669] hover:scale-105 transition duration-200'>View Recipe</Link>
                            </div>
                        </div>
                    ))}
                </div>}
            </div>
        </>
    )
}
